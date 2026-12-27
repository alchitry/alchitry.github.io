+++
sort_by = "title"
title = "HDMI Decoder"
+++

```lucid,short=true
module hdmi_decoder #(
    MAX_CLK_FREQ ~ 125_000_000 : MAX_CLK_FREQ > 14_000_000 && MAX_CLK_FREQ <= 125_000_000,
    MIN_CLK_FREQ ~ 80_000_000 : MIN_CLK_FREQ > 14_000_000 && MIN_CLK_FREQ <= MAX_CLK_FREQ &&
    ((160000000 - 1) / MAX_CLK_FREQ + 1) * 5 * MIN_CLK_FREQ >= 800_000_000,
    Y_FRAME = 1125 : Y_FRAME > 15, // Max Y dimension including blanks
    X_FRAME = 2200 : X_FRAME > 30  // Max X dimension including blanks
)(
    input rst,
    output pclk, // pixel clock, between MIN_CLK_FREQ and MAX_CLK_FREQ
    output pclkx5, // 5x the pixel clock, can be used to drive an encoder
    output locked, // 1 = clocks are valid
    input clock_p, // HDMI clock input
    input clock_n,
    input data_p[3], // HDMI data input
    input data_n[3],
    output active, // 1 = x, y, red, green, and blue are valid
    output x[$clog2(X_FRAME)], // x coordinate of the image
    output y[$clog2(Y_FRAME)], // y coordinate of the image
    output red[8],   // red pixel data
    output green[8], // green pixel data
    output blue[8],  // blue pixel data
    output hsync, // single clock pulse on hsync rising edge
    output vsync  // single clock pulse on vsync rising edge
) {

    dvi_decoder decoder (#MAX_CLK_FREQ(MAX_CLK_FREQ), #MIN_CLK_FREQ(MIN_CLK_FREQ), .rst(rst))

    .clk(decoder.pclk) {
        dff x_ctr[$clog2(X_FRAME)]
        dff y_ctr[$clog2(Y_FRAME)]
        edge_detector hedge (#RISE(1), #FALL(0))
        edge_detector vedge (#RISE(1), #FALL(0))
    }

    always {
        decoder.clock_p = clock_p
        decoder.clock_n = clock_n
        decoder.data_p = data_p
        decoder.data_n = data_n

        pclk = decoder.pclk
        pclkx5 = decoder.pclkx5
        locked = decoder.pll_locked
        active = decoder.de
        x = x_ctr.q
        y = y_ctr.q
        red = decoder.red
        green = decoder.green
        blue = decoder.blue

        vedge.in = decoder.vsync
        hedge.in = decoder.hsync

        vsync = vedge.out
        hsync = hedge.out

        if (decoder.de) {
            x_ctr.d = x_ctr.q + 1
        }

        if (hedge.out) {
            x_ctr.d = 0
            y_ctr.d = y_ctr.q + 1
        }

        if (decoder.vsync) {
            x_ctr.d = 0
            y_ctr.d = 0
        }
    }
}
```

The MAX_CLK_FREQ and MIN_CLK_FREQ paramters are used to specify the expected
minimum and maximum pixel clocks. Timing is performed based on MAX_CLK_FREQ
and the MIN_CLK_FREQ is used to check if the minimum frequency will be
supported by the PLL used to create the x5 data clock.

These will usually be the max range of 80-125MHz.

Y_FRAME and X_FRAME are used to specify the maximum expected frame size.
The frame size is not just the resolution of the image but also the blank
portions around it. These are used to define counter sizes.
