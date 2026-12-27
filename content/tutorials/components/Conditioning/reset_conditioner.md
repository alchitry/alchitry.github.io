+++
sort_by = "title"
title = "Reset Conditioner"
+++

```lucid,short=true
module reset_conditioner #(
    STAGES = 4 : STAGES > 1 // number of stages
)(
    input clk,  // clock
    input in,   // async reset
    output out  // sync reset
) {

    dff stage[STAGES] (.clk(clk), .arst(in), #INIT(STAGESx{1}))

    always {
        stage.d = c{stage.q[STAGES-2:0],0}
        out = stage.q[STAGES-1]
    }
}
```

This module takes an active high asynchronous reset input
and synchronizes the falling edge so that the entire FPGA will come out of
reset at the same time. Failure to condition an asynchronous reset can cause
your design to not work after a reset.

This module works by using a chain of flip flops with the first connected to
0. The reset input is fed to each of the flip-flops and when active forces
them to be high. Once the reset input falls, the 0 value will move through
the chain. After STAGES clock cycles have passed, the output will be low.
STAGES will determine the minimum reset pulse width. The default is sufficient
for most applications.
