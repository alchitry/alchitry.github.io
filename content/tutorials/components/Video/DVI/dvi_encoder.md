+++
sort_by = "title"
title = "DVI Encoder"
+++

```lucid,short=true
module dvi_encoder (
    input pclk, // must be <= 125MHz
    input pclkx5, // x5 the frequency of pclk, should be phase aligned
    input rst,
    input red[8],
    input green[8],
    input blue[8],
    input hsync, // horizontal sync flag, 1 = active
    input vsync, // vertical sync flag, 1 = active
    input de, // data enabled, 1 = red, green, and blue are valid
    output clock_p,
    output clock_n,
    output data_p[3],
    output data_n[3]
) {
    .clk(pclk), .rst(rst) {
        tmds_encoder enc_blue
        tmds_encoder enc_green
        tmds_encoder enc_red

        .ioclk(pclkx5) {
            serdes_ddr_10_to_1 clkser
            serdes_ddr_10_to_1 redser
            serdes_ddr_10_to_1 greenser
            serdes_ddr_10_to_1 blueser
        }
    }

    obufds clkbuf (.i(clkser.iob_out))
    obufds redbuf (.i(redser.iob_out))
    obufds greenbuf (.i(greenser.iob_out))
    obufds bluebuf (.i(blueser.iob_out))

    always {
        clkser.data = 10b0000011111
        clock_p = clkbuf.o
        clock_n = clkbuf.ob

        enc_red.data_in = red
        enc_green.data_in = green
        enc_blue.data_in = blue

        enc_red.c0 = hsync
        enc_red.c1 = vsync
        enc_red.de = de

        enc_green.c0 = hsync
        enc_green.c1 = vsync
        enc_green.de = de

        enc_blue.c0 = hsync
        enc_blue.c1 = vsync
        enc_blue.de = de

        redser.data = enc_red.data_out
        greenser.data = enc_green.data_out
        blueser.data = enc_blue.data_out

        data_p[0] = bluebuf.o
        data_n[0] = bluebuf.ob
        data_p[1] = greenbuf.o
        data_n[1] = greenbuf.ob
        data_p[2] = redbuf.o
        data_n[2] = redbuf.ob
    }
}
```

Encodes video data into a DVI stream. Typically used by the HDMI Encoder module and not directly.
