+++
sort_by = "title"
title = "BSCANE2"
+++

This module wraps the Xilinx BSCANE2 primitive to expose it to Lucid.

See: https://docs.amd.com/r/en-US/ug953-vivado-7series-libraries/BSCANE2

```verilog
module bscane2 #(
    parameter JTAG_CHAIN = 1 // Value for USER command. Accepts 1-4
)(
    output capture, // CAPTURE output from TAP controller.
    output drck,    // Gated TCK output. When SEL is asserted, DRCK toggles when CAPTURE or SHIFT are asserted.
    output reset,   // Reset output for TAP controller.
    output runtest, // Output asserted when TAP controller is in Run Test/Idle state.
    output sel,     // USER instruction active output.
    output shift,   // SHIFT output from TAP controller.
    output tck,     // Test Clock output. Fabric connection to TAP Clock pin.
    output tdi,     // Test Data Input (TDI) output from TAP controller.
    input tdo,      // Test Mode Select output. Fabric connection to TAP.
    output tms,     // UPDATE output from TAP controller
    output update   // Test Data Output (TDO) input for USER function.
);

    BSCANE2 #(.JTAG_CHAIN(JTAG_CHAIN)) bscane2_primitive (
       .CAPTURE(capture),
       .DRCK(drck),
       .RESET(reset),
       .RUNTEST(runtest),
       .SEL(sel),
       .SHIFT(shift),
       .TCK(tck),
       .TDI(tdi),
       .TMS(tms),
       .UPDATE(update),
       .TDO(tdo)
    );

endmodule
```
