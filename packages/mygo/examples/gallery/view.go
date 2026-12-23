package main

import (
	"github.com/AstraFoundry/design/packages/mygo/icons"
	"github.com/AstraFoundry/design/packages/mygo/sunbeam"
	"github.com/egoist/mygo/ui"
)

// gallery is the app's state.
type gallery struct {
	period     int // the flat segmented control's choice
	background int // the panels' segmented control's choice
	captures   int
}

func (app *gallery) view(c *ui.Context) {
	sunbeam.Use(c)
	p := sunbeam.Colors(c)
	ui.Column(c).Fill().Padding(24).Gap(24).Children(func() {
		// The window's chrome is flat: fills, no edges, no shadows.
		ui.Row(c).Gap(8).AlignItems(ui.Center).Children(func() {
			ui.Text(c, "Flat: the window's chrome").TextColor(p.MutedForeground).Grow(1)
			sunbeam.GhostButton(c, "Ghost")
			sunbeam.GlyphButton(c, icons.Maximize, "Expand")
			sunbeam.Button(c, "Chat")
			sunbeam.PrimaryButton(c, "Share")
			sunbeam.Segmented(c, &app.period, "Day", "Week").Label("Period")
		})
		// Panels float, raised, with every control in them.
		ui.Row(c).Gap(24).AlignItems(ui.Start).Children(func() {
			app.panel(c)
			sunbeam.Scheme(c, true, func() { app.panel(c) })
		})
	})
}

func (app *gallery) panel(c *ui.Context) {
	sunbeam.Panel(c, func() {
		ui.Row(c).Gap(8).Children(func() {
			sunbeam.GlyphButton(c, icons.Maximize, "Full screen")
			if sunbeam.Button(c, "Capture in portrait mode").Grow(1).Clicked() {
				app.captures++
			}
			sunbeam.GlyphButton(c, icons.Download, "Download")
		})
		ui.Box(c).Height(160).Radius(sunbeam.RadiusTile-sunbeam.SpaceTileInset).
			Gradient(ui.Hex("#c9d48a"), ui.Hex("#8fb08a"), 135)
		ui.Row(c).Gap(8).AlignItems(ui.Center).Children(func() {
			sunbeam.SegmentedIcons(c, &app.background, []*ui.SVG{icons.Contrast.SVG(), icons.Image.SVG()}, []string{"Theme", "Image"}).Label("Background")
			ui.Box(c).Grow(1)
			sunbeam.PrimaryButton(c, "Save")
		})
	}).Width(380)
}
