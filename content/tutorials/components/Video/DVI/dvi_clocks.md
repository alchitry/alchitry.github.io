+++
sort_by = "title"
title = "DVI Clocks"
+++

```verilog
module dvi_clocks #(
    parameter CLK_FREQ = 75000000
)(
    input clk,
    input rst,
    output pclk,
    output pclkx5,
    output locked
);

    wire clkfbin;
    wire clkfbout;
    wire clk0, clk1, clk2;

    localparam CLK_MULT = (160000000 - 1) / CLK_FREQ + 1; // 800MHz <= 5 * CLK_MULT * CLK_FREQ <= 1600MHz

    PLLE2_BASE #(
        .CLKIN1_PERIOD(1000000000/CLK_FREQ), // nano seconds
        .CLKFBOUT_MULT(5 * CLK_MULT),
        .CLKOUT0_DIVIDE(1 * CLK_MULT),
        .CLKOUT1_DIVIDE(5 * CLK_MULT),
        // phase shift the clocks -45 degree with respect to CLKOUT0 to help with timing
        .CLKFBOUT_PHASE(45.0 / 5.0 * 5.0 * CLK_MULT) // must be multiple of (45 / CLKFBOUT_MULT)
    ) pll (
        .CLKFBIN(clkfbin),
        .CLKIN1(clk),
        .RST(rst),
        .PWRDWN(0),
        .CLKFBOUT(clkfbout),
        .CLKOUT0(clk0),
        .CLKOUT1(clk1),
        .LOCKED(locked)
    );

    BUFG clkfb_buf(.I(clkfbout), .O(clkfbin));
    BUFG pclk_buf(.I(clk1), .O(pclk));
    BUFG pclkx5_buf(.I(clk0), .O(pclkx5));

endmodule
```

Generates x1 and x5 clocks to be used with DVI modules.

See: https://docs.amd.com/r/en-US/ug953-vivado-7series-libraries/PLLE2_BASE
https://docs.amd.com/r/en-US/ug953-vivado-7series-libraries/BUFG
https://docs.amd.com/v/u/en-US/ds181_Artix_7_Data_Sheet
