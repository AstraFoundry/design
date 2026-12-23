// Package icons provides Sunbeam drawings and motion for MyGo. Only
// referenced glyphs are linked. Frame data is inflated on first use.
package icons

import (
	"compress/zlib"
	"encoding/base64"
	"io"
	"math"
	"regexp"
	"strconv"
	"strings"
	"sync"
	"time"

	"github.com/egoist/mygo/ui"
)

type Glyph struct {
	name       string
	ms         int
	thin, bold float64
	packed     string
}

type frame struct {
	source string
	mu     sync.Mutex
	weight float64
	image  *ui.SVG
}

var cache sync.Map

func (g Glyph) frames() []frame {
	if v, ok := cache.Load(g.name); ok {
		return v.([]frame)
	}
	r, err := zlib.NewReader(base64.NewDecoder(base64.StdEncoding, strings.NewReader(g.packed)))
	if err != nil {
		panic(err)
	}
	defer r.Close()
	data, err := io.ReadAll(r)
	if err != nil {
		panic(err)
	}
	lines := strings.Split(string(data), "\n")
	frames := make([]frame, len(lines))
	for i, line := range lines {
		frames[i].source = line
	}
	v, _ := cache.LoadOrStore(g.name, frames)
	return v.([]frame)
}

// SVG returns the resting drawing. The optional nominal stroke is clamped
// to 0.85–1.5 with the same optical corrections as the web component.
func (g Glyph) SVG(weight ...float64) *ui.SVG { return g.render(0, weight) }

// Frame samples a single cycle. A folder holds its open pose at 1.
func (g Glyph) Frame(progress float32, weight ...float64) *ui.SVG {
	n := len(g.frames()) - 1
	if n == 0 || progress < 0 || progress >= 1 || math.IsNaN(float64(progress)) {
		if g.name == "folder" && progress >= 1 {
			return g.render(n, weight)
		}
		return g.SVG(weight...)
	}
	return g.render(min(n, 1+int(progress*float32(n))), weight)
}

// Animated follows a stable element's hover or application state. The
// native animation clock honors reduced motion. Use Frame for scrubbing.
func (g Glyph) Animated(host ui.Element, active bool, weight ...float64) *ui.SVG {
	if g.ms == 0 {
		return g.SVG(weight...)
	}
	var target float32
	if active {
		target = 1
	}
	progress := host.AnimateTo("sunbeam.icon."+g.name, target, ui.Animation{Duration: time.Duration(g.ms) * time.Millisecond, Ease: ui.Linear})
	if !active && g.name != "folder" {
		return g.SVG(weight...)
	}
	if progress == 0 && !active {
		return g.SVG(weight...)
	}
	return g.Frame(progress, weight...)
}

func (g Glyph) render(index int, weight []float64) *ui.SVG {
	w := 1.25
	if len(weight) > 0 && !math.IsNaN(weight[0]) {
		w = max(.85, min(1.5, weight[0]))
	}
	f := &g.frames()[index]
	f.mu.Lock()
	defer f.mu.Unlock()
	// Bound the cache even when scrubbing a continuous slider.
	if f.image == nil || f.weight != w {
		f.image = ui.MustParseSVG([]byte(g.appearance(f.source, w)))
		f.weight = w
	}
	return f.image
}

var (
	widths = regexp.MustCompile(`<mask\b|</mask>|stroke-width="[\d.]+"`)
	dots   = regexp.MustCompile(`^(dial-pad|grip(-horizontal|-vertical)?|more(-horizontal|-vertical)?|signal(-zero|-low|-medium|-high)?)$`)
	marks  = regexp.MustCompile(`<path d="M([\d.]+) ([\d.]+)([AC])([\d.]+)[^>]*></path>`)
	room   = map[string]float64{"building-eiffel-tower": .08, "file-zip": .06, "fish-bone": .05, "home-link": .04, "island": .02, "square-half": .06}
)

func num(f float64) string  { return strconv.FormatFloat(f, 'f', 5, 64) }
func read(s string) float64 { v, _ := strconv.ParseFloat(s, 64); return v }
func scale(s string, x, y, sx, sy float64) string {
	return `<g transform="matrix(` + num(sx) + " 0 0 " + num(sy) + " " + num(x*(1-sx)) + " " + num(y*(1-sy)) + `)">` + s + "</g>"
}

// Match scripts/lib/appearance.mjs, including the fixed air gap in masks.
func (g Glyph) appearance(svg string, w float64) string {
	if w == 1.25 {
		return svg
	}
	ratio := 1 + (w-1.25)/.25*(g.bold-1)
	if w < 1.25 {
		ratio = 1 + (1.25-w)/.4*(g.thin-1)
	}
	mask := false
	svg = widths.ReplaceAllStringFunc(svg, func(token string) string {
		if token[0] == '<' {
			mask = token == "<mask"
			return token
		}
		v := read(strings.Split(token, `"`)[1])
		width := v * ratio
		if mask && v > 3 {
			width = v + 2*(ratio-1)
			if v == 3.82 {
				width = v + 1.25*(ratio-1)
			}
		}
		return `stroke-width="` + num(width) + `"`
	})
	if r := room[g.name]; r > 0 && w > 1.25 {
		z := 1 + r*(w-1.25)/.25
		start := strings.IndexByte(svg, '>') + 1
		svg = svg[:start] + scale(svg[start:len(svg)-6], 8, 8, z, z) + "</svg>"
	}
	if dots.MatchString(g.name) {
		svg = marks.ReplaceAllStringFunc(svg, func(path string) string {
			m := marks.FindStringSubmatch(path)
			x, y := read(m[1]), read(m[2])
			sx := math.Sqrt(ratio)
			sy := sx
			if m[3] == "A" {
				x += read(m[4])
			} else {
				x += 1.5
				if y != 20.5 {
					sy = 1
				}
			}
			return scale(path, x, y, sx, sy)
		})
	}
	return svg
}
