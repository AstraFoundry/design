package sunbeam

import (
	"testing"

	"github.com/egoist/mygo/ui"
)

func TestRingRolesAndStatus(t *testing.T) {
	tt := ui.NewTester(func(c *ui.Context) {
		Use(c)
		ui.Row(c).Gap(8).Children(func() {
			MeterRing(c, 136, 0, 200, "68%").Label("Storage")
			ProgressRing(c, 0.3, "30%").Label("Upload")
			AvatarWithStatus(c, "Ada", "Available", "success")
		})
	}, 400, 120)
	for name, role := range map[string]ui.Role{"Storage": ui.RoleMeter, "Upload": ui.RoleProgress, "Ada, Available": ui.RoleImage} {
		if _, ok := tt.AccessByRole(role, name); !ok {
			t.Errorf("missing %q with role %v", name, role)
		}
	}
	if !tt.HasText("68%") || !tt.HasText("30%") {
		t.Error("ring captions missing")
	}
}

func TestSliderIncreasesUpwards(t *testing.T) {
	value := 50.0
	tt := ui.NewTester(func(c *ui.Context) {
		Use(c)
		VerticalSlider(c, &value, 0, 100).Label("Volume").Height(140)
	}, 80, 180)
	info, ok := tt.AccessByRole(ui.RoleSlider, "Volume")
	if !ok || !info.Vertical {
		t.Fatal("missing vertical slider")
	}
	b := info.Bounds
	tt.ClickAt(b.X+b.W/2, b.Y+2)
	if value < 90 {
		t.Errorf("near top got %v", value)
	}
	tt.ClickAt(b.X+b.W/2, b.Y+b.H-2)
	if value > 10 {
		t.Errorf("near bottom got %v", value)
	}
}

// Both controls use the layer's thumb material. Its face is a solid fill
// when flat and lit from above when raised, in either color scheme.
func TestIndicatorMaterials(t *testing.T) {
	for _, dark := range []bool{false, true} {
		for _, material := range []Material{Flat, Raised} {
			value := 50.0
			img := ui.Render(func(c *ui.Context) {
				Use(c)
				Scheme(c, dark, func() {
					ui.Row(c).AlignItems(ui.Center).Background(Colors(c).Background).Children(func() {
						Layer(material, func() {
							MeterRing(c, value, 0, 100, "")
							VerticalSlider(c, &value, 0, 100).Height(120)
						})
					})
				})
			}, 104, 120, 1)
			// The 80-DIP ring and 24-DIP slider share a center line at y=60.
			for _, x := range []int{40, 92} {
				top, bottom := img.RGBAAt(x, 54), img.RGBAAt(x, 66)
				if (material == Flat && top != bottom) || (material == Raised && top.G <= bottom.G) {
					t.Errorf("%s dark=%v at x=%d: top %v, bottom %v", material, dark, x, top, bottom)
				}
			}
			p := Light()
			if dark {
				p = Dark()
			}
			for _, px := range []struct{ x, y int }{{72, 60}, {92, 90}} {
				got := img.RGBAAt(px.x, px.y)
				if ink := p.Foreground; got.R != ink.R || got.G != ink.G || got.B != ink.B {
					t.Errorf("%s dark=%v at %v: got %v, want ink %v", material, dark, px, got, ink)
				}
			}
		}
	}
}
