+++
sort_by = "title"
title = "IBUFDS"
+++

```verilog
module ibufds (
    input i,
    input ib,
    output o
);

    IBUFDS ibuf_primitive (.I(i), .IB(ib), .O(o));

endmodule
```

This module wraps the Xilinx IBUFDS primitive to expose it to Lucid.

See: https://docs.amd.com/r/en-US/ug953-vivado-7series-libraries/IBUFDS
