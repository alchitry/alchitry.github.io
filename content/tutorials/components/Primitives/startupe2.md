+++
sort_by = "title"
title = "STARTUPE2"
+++

This module wraps the Xilinx STARTUPE2 primitive to expose it to Lucid.

See: https://docs.amd.com/r/en-US/ug953-vivado-7series-libraries/STARTUPE2

```verilog
module startupe2 #(
    parameter PROG_USR = "FALSE" // Activate program event security feature. Requires encrypted bitstreams.
)(
    output cfgclk,     // Configuration main clock output
    output cfgmclk,    // Configuration internal oscillator clock output
    output eos,        // Active high output signal indicating the End Of Startup.
    output preq,       // PROGRAM request to fabric output
    input clk,         // User start-up clock input
    input gsr,         // Global Set/Reset input
    input gts,         // Global 3-state input
    input keyclearb,   // Clear AES Decrypter Key input from Battery-Backed RAM (BBRAM)
    input pack,        // PROGRAM acknowledge input
    input usrcclko,    // User CCLK input
    input usrcclkts,   // User CCLK 3-state enable input
    input usrdoneo,    // User DONE pin output control
    input usrdonets    // User DONE 3-state enable output
);

    STARTUPE2 #(
        .PROG_USR(PROG_USR)
    ) startupe2_primitive (
        .CFGCLK(cfgclk),
        .CFGMCLK(cfgmclk),
        .EOS(eos),
        .PREQ(preq),
        .CLK(clk),
        .GSR(gsr),
        .GTS(gts),
        .KEYCLEARB(keyclearb),
        .PACK(pack),
        .USRCCLKO(usrcclko),
        .USRCCLKTS(usrcclkts),
        .USRDONEO(usrdoneo),
        .USRDONETS(usrdonets)
    );

endmodule
```
