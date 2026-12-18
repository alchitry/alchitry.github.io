+++
sort_by = "title"
title = "IDELAYCTRL"
+++

This module wraps the Xilinx IDELAYCTRL primitive to expose it to Lucid.

At least one is required when any IDELAYE2 or ODELAYE2 are used.

See: https://docs.amd.com/r/en-US/ug953-vivado-7series-libraries/IDELAYCTRL

```verilog
module idelayctrl (
    input refclk, // 200MHz clock
    input rst,    // reset
    output rdy    // delay locked
);
    IDELAYCTRL delayctrl (
        .RDY(rdy),
        .REFCLK(refclk),
        .RST(rst)
    );
endmodule
```
