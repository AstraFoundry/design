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
