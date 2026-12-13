package sunbeam

import "github.com/egoist/mygo/ui"

// IconLo is the opacity of an icon's low tone; its high tone is opaque.
const IconLo = 0.36

// newIcon makes a Sunbeam icon from its two compiled outlines, lo and hi,
// which overlap nowhere. ui.Icon draws it in the color of the text, the low
// tone at IconLo of it:
//
//	ui.Icon(c, sunbeam.IconFolder).Size(18, 18)
//
// The icons are generated from packages/web/icons/src into icons_gen.go.
func newIcon(lo, hi string) *ui.SVG {
	svg := `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">`
	if lo != "" {
		svg += `<path fill="black" fill-opacity="0.36" d="` + lo + `"/>`
	}
	if hi != "" {
		svg += `<path fill="black" d="` + hi + `"/>`
	}
	return ui.MustParseSVG([]byte(svg + `</svg>`))
}
