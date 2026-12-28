package sunbeam

import (
	"math"

	"github.com/egoist/mygo/ui"
)

// ProgressRing shows a task's completion from 0 to 1. Caption is the
// localized text in the center, or empty. Use Label to name the task.
func ProgressRing(c *ui.Context, value float64, caption string) ui.Element {
	return indicatorRing(c, ui.RoleProgress, value, 0, 1, caption)
}

// MeterRing shows a measurement from lo to hi. Pass an empty caption for
// an unlabelled center. As with Meter, name the measurement with Label.
func MeterRing(c *ui.Context, value, lo, hi float64, caption string) ui.Element {
	return indicatorRing(c, ui.RoleMeter, value, lo, hi, caption)
}

func indicatorRing(c *ui.Context, role ui.Role, value, lo, hi float64, caption string) ui.Element {
	p := Colors(c)
	value = max(lo, min(value, hi))
	fraction := float32(0)
	if hi > lo {
		fraction = float32((value - lo) / (hi - lo))
	}
	e := ui.Box(c).Role(role).Range(lo, hi, value).Size(80, 80).Radius(RadiusFull).Center()
	Well(c, e)
	fraction = e.AnimateTo("value", fraction, ui.Animation{Duration: DurationIndicator})
	e.Draw(func(pt *ui.Painter, r ui.Rect) {
		size := min(r.W, r.H)
		cx, cy := r.X+r.W/2, r.Y+r.H/2
		radius, width := size*16/40, size*3/40
		var path ui.Path
		pt.StrokePath(path.Circle(cx, cy, radius), width, p.FlatFace)
		if fraction <= 0 {
			return
		}
		// Match the web ring's twelve-o'clock origin and round end caps.
		var points [97][2]float32
		steps := int(math.Ceil(float64(fraction) * float64(len(points)-1)))
		for i := 0; i <= steps; i++ {
			sine, cosine := math.Sincos(2 * math.Pi * float64(fraction) * float64(i) / float64(steps))
			points[i] = [2]float32{cx + radius*float32(sine), cy - radius*float32(cosine)}
		}
		pt.StrokePolyline(points[:steps+1], width, checkedFill(p))
	})
	return e.Children(func() {
		// Leave the same annulus around the face as the web ring, at any size.
		face := ui.Box(c).WidthPercent(60).HeightPercent(60).Radius(RadiusFull).Center().PassThrough()
		Thumb(c, face)
		if caption != "" {
			face.Children(func() {
				ui.Text(c, caption).SingleLine().TextColor(p.Foreground).
					FontSize(TypeLabelMD.Size).FontWeight(TypeLabelMD.Weight).AccessHidden(true)
			})
		}
	})
}

// AvatarWithStatus marks an avatar with a dot and includes its localized
// status in the accessible name. Tones follow Toast: success, danger or info.
func AvatarWithStatus(c *ui.Context, name, status, tone string) ui.Element {
	e := Avatar(c, name)
	if status == "" {
		return e
	}
	p := Colors(c)
	color := p.Faint
	if dot := statusColor(p, tone); dot != nil {
		color = *dot
	}
	return e.Label(name + ", " + status).DrawOver(func(pt *ui.Painter, r ui.Rect) {
		x, y := r.X+r.W-5, r.Y+r.H-5
		pt.Fill(ui.Rect{X: x - 6, Y: y - 6, W: 12, H: 12}, p.Card, 6)
		pt.Fill(ui.Rect{X: x - 4, Y: y - 4, W: 8, H: 8}, color, 4)
	})
}
