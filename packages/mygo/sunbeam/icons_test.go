package sunbeam

import "testing"

// Every icon draws inside its grid, and an object's two tones both show:
// pixels at the low tone's opacity and pixels fully opaque.
func TestIconsDrawBothTones(t *testing.T) {
	if len(IconsByName) == 0 {
		t.Fatal("no icons")
	}
	lowOnly := map[string]bool{}
	for name, icon := range IconsByName {
		img := icon.Image(48, 48, nil)
		var low, high int
		for i := 3; i < len(img.Pix); i += 4 {
			switch a := img.Pix[i]; {
			case a >= 250:
				high++
			case a >= 80 && a <= 105: // 0.36 of 255 is 92
				low++
			}
		}
		if high == 0 {
			t.Errorf("%s: no pixel in the high tone", name)
		}
		lowOnly[name] = low > 0
		for x := 0; x < 48; x++ {
			for _, y := range []int{0, 47} {
				if img.Pix[(y*48+x)*4+3] != 0 || img.Pix[(x*48+y)*4+3] != 0 {
					t.Errorf("%s: draws on the edge of its grid", name)
				}
			}
		}
	}
	for _, name := range []string{"folder", "lock", "search", "calendar"} {
		if !lowOnly[name] {
			t.Errorf("%s: no pixel in the low tone", name)
		}
	}
}
