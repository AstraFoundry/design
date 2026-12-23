package sunbeam

import (
	"strings"

	"github.com/AstraFoundry/design/packages/mygo/icons"
	"github.com/egoist/mygo/ui"
)

// Badge is a short label in a quiet pill: a state, a count, a category.
// Never yellow, which is kept for the one primary action.
func Badge(c *ui.Context, text string) ui.Element {
	p := Colors(c)
	e := ui.Row(c).Height(20).PaddingX(8).Radius(10).Center().
		Background(p.Secondary).TextColor(p.SecondaryForeground)
	return e.Children(func() {
		ui.Text(c, text).SingleLine().FontSize(TypeCaption.Size - 1).FontWeight(500)
	})
}

// Progress is a bar filled with ink to value, between 0 and 1, in a
// recessed track. Name it with Label.
func Progress(c *ui.Context, value float64) ui.Element {
	p := Colors(c)
	raised := Current() == Raised
	e := ui.Box(c).Role(ui.RoleProgress).Range(0, 1, value).Height(6).FillWidth().MinWidth(80)
	frac := e.AnimateTo("value", float32(min(max(value, 0), 1)), ui.Animation{Duration: DurationIndicator})
	return e.Draw(func(pt *ui.Painter, r ui.Rect) {
		well := p.FlatFace
		if raised {
			well = p.WellFace
		}
		pt.Fill(r, well, r.H/2)
		pt.Fill(ui.Rect{X: r.X, Y: r.Y, W: r.W * frac, H: r.H}, checkedFill(p), r.H/2)
	})
}

// Divider is a 1-DIP hairline across its row or column.
func Divider(c *ui.Context) ui.Element {
	return ui.Box(c).Height(1).FillWidth().Background(Colors(c).Border)
}

// Emphasis is how much a card in a set asks to be looked at.
type Emphasis int

const (
	// Plain is solid content with a hairline.
	Plain Emphasis = iota
	// Focus is the card that waits on the reader: the raised texture (face
	// gradient, translucent edge, highlight inside the top edge) on shadow
	// level 3, the one surface that came forward. Its status still shows
	// only as a dot or icon.
	Focus
	// Quiet is a card that sits back, settled or not yet started: the flat
	// face with no hairline.
	Quiet
)

func (e Emphasis) String() string {
	switch e {
	case Focus:
		return "focus"
	case Quiet:
		return "quiet"
	}
	return "plain"
}

// Card builds its children on solid content with a hairline: a card on the
// window. Cards are content, so they never take the raised material.
func Card(c *ui.Context, build func()) ui.Element {
	e := ui.Column(c).Padding(24).Gap(8).Radius(Radius3XL)
	return CardSurface(c, e, Plain).Children(build)
}

// CardSurface gives e the surface of a card of emphasis em, for a card of
// your own layout: in a set of cards it brings the one that waits on the
// reader forward and lets the settled ones sit back, without a colored
// edge, wash or glow. Every surface has a 1-DIP border, transparent when
// quiet, so a card keeps its size as its emphasis changes.
func CardSurface(c *ui.Context, e ui.Element, em Emphasis) ui.Element {
	p := Colors(c)
	e.TextColor(p.CardForeground)
	switch em {
	case Focus:
		e.Border(1, p.RaisedEdge).Gradient(p.RaisedFaceFrom, p.RaisedFaceTo, 180).InsetShadow(0, 1, 0, 0, p.RaisedHighlight)
		return apply(e, p.Shadow3)
	case Quiet:
		return e.Background(p.FlatFace).Border(1, ui.Transparent)
	}
	return e.Background(p.Card).Border(1, p.Border)
}

// Avatar is a round picture of a person named name: their initials on a
// flat fill. Avatars are content, so they take no material and draw no
// line around them.
func Avatar(c *ui.Context, name string) ui.Element {
	p := Colors(c)
	e := ui.Box(c).Size(32, 32).Radius(16).Center().Background(p.FlatFace).
		TextColor(p.MutedForeground).Role(ui.RoleImage).Label(name)
	return e.Children(func() {
		ui.Text(c, initials(name)).FontSize(12).FontWeight(500).AccessHidden(true)
	})
}

// initials are the first letters of the first and last words of name.
func initials(name string) string {
	words := strings.Fields(name)
	switch len(words) {
	case 0:
		return ""
	case 1:
		r := []rune(words[0])
		return strings.ToUpper(string(r[:min(2, len(r))]))
	}
	first, last := []rune(words[0]), []rune(words[len(words)-1])
	return strings.ToUpper(string(first[0]) + string(last[0]))
}

// Meter is a measurement of value between lo and hi, as storage used: a
// recessed track filled with ink. Name it with Label.
func Meter(c *ui.Context, value, lo, hi float64) ui.Element {
	p := Colors(c)
	raised := Current() == Raised
	e := ui.Box(c).Role(ui.RoleMeter).Range(lo, hi, value).Height(6).FillWidth().MinWidth(80)
	frac := float32(0)
	if hi > lo {
		frac = float32(min(max((value-lo)/(hi-lo), 0), 1))
	}
	frac = e.AnimateTo("value", frac, ui.Animation{Duration: DurationIndicator})
	return e.Draw(func(pt *ui.Painter, r ui.Rect) {
		well := p.FlatFace
		if raised {
			well = p.WellFace
		}
		pt.Fill(r, well, r.H/2)
		pt.Fill(ui.Rect{X: r.X, Y: r.Y, W: r.W * frac, H: r.H}, checkedFill(p), r.H/2)
	})
}

// Spinner turns while something real is in progress, in muted ink: the one
// loop Sunbeam allows. Name it with Label.
func Spinner(c *ui.Context) ui.Element {
	return ui.Spinner(c).TextColor(Colors(c).MutedForeground)
}

// Accordion is a section titled title that opens below it to show build's
// content, its chevron turning as it opens. *open is whether it shows.
func Accordion(c *ui.Context, open *bool, title string, build func()) ui.Element {
	p := Colors(c)
	acc := ui.AccordionBase(c)
	acc.Root.FillWidth()
	acc.Root.Children(func() {
		item := acc.Item(open)
		item.Trigger.Row().Gap(12).Padding(14, 0).AlignItems(ui.Center).Cursor(ui.CursorPointer).
			FocusRingColor(p.Ring).TextColor(p.Foreground)
		item.Trigger.Children(func() {
			ui.Text(c, title).FontSize(TypeBodyMD.Size - 1).FontWeight(500).Grow(1).Shrink(1).MinWidth(0)
			ui.Icon(c, icons.ChevronDown.SVG()).Size(16, 16).TextColor(p.MutedForeground).Rotate(180 * item.Progress())
		})
		item.Panel(func() {
			ui.Column(c).Padding(0, 0, 14, 0).TextColor(p.MutedForeground).Children(build)
		})
		Divider(c)
	})
	return acc.Root
}

// Kbd is one key as it is printed on the keyboard ("⌘", "K", "↵"): a small
// flat keycap with a hairline under it. Write a shortcut as one Kbd per
// key, or with Keys.
func Kbd(c *ui.Context, key string) ui.Element {
	p := Colors(c)
	e := ui.Row(c).Height(20).MinWidth(20).PaddingX(4).Radius(5).Center().
		Background(p.FlatFace).InsetShadow(0, -1, 0, 0, p.Border).TextColor(p.MutedForeground).
		AccessHidden(true)
	return e.Children(func() {
		ui.Text(c, key).SingleLine().FontSize(11).FontWeight(500)
	})
}

// Keys is a shortcut, one Kbd per key with a hairline gap between them.
// Name it with Label where it stands alone; beside a control the control's
// own name says what it does.
func Keys(c *ui.Context, keys ...string) ui.Element {
	return ui.Row(c).Gap(3).AlignItems(ui.Center).Children(func() {
		for _, k := range keys {
			Kbd(c.Key(k), k)
		}
	})
}
