+++
sort_by = "title"
title = "SerDes DDR 10 to 1"
+++

This module wraps the Xilinx primitives to expose it to Lucid.

See: https://docs.amd.com/r/en-US/ug953-vivado-7series-libraries/OSERDESE2

```verilog
module serdes_ddr_10_to_1 (
    input ioclk,
    input rst,
    input clk,
    input [9:0] data,
    output iob_out
);
    wire shift1, shift2;

    OSERDESE2 #(
        .DATA_WIDTH(10),
        .DATA_RATE_OQ("DDR"),
        .DATA_RATE_TQ("SDR"),
        .SERDES_MODE("MASTER"),
        .TRISTATE_WIDTH(1)
    ) serdes_master (
        .RST(rst),
        .CLK(ioclk),
        .CLKDIV(clk),
        .D1(data[0]),
        .D2(data[1]),
        .D3(data[2]),
        .D4(data[3]),
        .D5(data[4]),
        .D6(data[5]),
        .D7(data[6]),
        .D8(data[7]),
        .TCE(1),
        .OCE(1),
        .T1(0),
        .T2(0),
        .T3(0),
        .T4(0),
        .OQ(iob_out),
        .SHIFTIN1(shift1),
        .SHIFTIN2(shift2)
    );

    OSERDESE2 #(
        .DATA_WIDTH(10),
        .DATA_RATE_OQ("DDR"),
        .DATA_RATE_TQ("SDR"),
        .SERDES_MODE("SLAVE"),
        .TRISTATE_WIDTH(1)
    ) serdes_slave (
        .RST(rst),
        .CLK(ioclk),
        .CLKDIV(clk),
        .D1(0),
        .D2(0),
        .D3(data[8]),
        .D4(data[9]),
        .D5(0),
        .D6(0),
        .D7(0),
        .D8(0),
        .TCE(1),
        .OCE(1),
        .T1(0),
        .T2(0),
        .T3(0),
        .T4(0),
        .OQ(),
        .SHIFTIN1(0),
        .SHIFTIN2(0),
        .SHIFTOUT1(shift1),
        .SHIFTOUT2(shift2)
    );
endmodule
```
