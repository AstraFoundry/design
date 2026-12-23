package icons

import (
	"strings"
	"testing"
)

func TestCatalog(t *testing.T) {
	if len(catalog) != 5964 {
		t.Fatalf("unexpected catalog size %d", len(catalog))
	}
	for _, g := range catalog {
		if g.SVG() == nil || g.Frame(.5, 1.5) == nil || g.SVG(.85) == nil {
			t.Fatal(g.name)
		}
		if g.ms > 0 && len(g.frames()) < 2 {
			t.Fatal("missing motion", g.name)
		}
		cache.Delete(g.name)
	}
}

func TestMotion(t *testing.T) {
	for _, g := range []Glyph{Check, X, CircleCheck, CircleX, Globe, Search, Messages, Link, Folder} {
		frames := g.frames()
		if g.ms == 0 || frames[0].source == frames[len(frames)/2].source {
			t.Fatalf("no motion for %s", g.name)
		}
		if (g.Frame(1) == g.SVG()) == (g.name == "folder") {
			t.Fatal("wrong final pose", g.name)
		}
	}
	if !strings.Contains(Check.frames()[1].source, "stroke-dashoffset") {
		t.Fatal("check must trace its stroke")
	}
}

func TestWeight(t *testing.T) {
	for _, g := range []Glyph{Grip, Globe, FileZip, Signal, Folder} {
		source := g.frames()[0].source
		if g.appearance(source, .85) == g.appearance(source, 1.5) {
			t.Fatal("unchanged weight", g.name)
		}
		if g.SVG(1.5) != g.SVG(2) {
			t.Fatal("weight clamp", g.name)
		}
	}
}
