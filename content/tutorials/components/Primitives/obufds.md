+++
sort_by = "title"
title = "OBUFDS"
+++

This module wraps the Xilinx OBUFDS primitive to expose it to Lucid.

See: https://docs.amd.com/r/en-US/ug953-vivado-7series-libraries/OBUFDS

```verilog
module obufds (
    input i,
    output o,
    output ob
);

    OBUFDS obuf_primitive (.I(i), .O(o), .OB(ob));

endmodule
```
