+++
sort_by = "title"
title = "Pulse Extender"
+++

```lucid,short=true
module pulse_extender #(
    CLK_FREQ ~ 100000000     : CLK_FREQ > 0,
    MIN_PULSE_TIME_NS ~ 2000 : MIN_PULSE_TIME_NS > 0
                               && CLK_FREQ * MIN_PULSE_TIME_NS / 1000000000 > 0
)(
    input clk,  // clock
    input in,   // 1 clock cycle pulse
    output out  // extended pulse
) {
    const MIN_PULSE_CYCLES = CLK_FREQ * MIN_PULSE_TIME_NS / 1000000000

    .clk(clk) {
        dff ct[$clog2(MIN_PULSE_CYCLES)]
    }

    always {
        out = in || ct.q != 0 // output 1 if 'in' or we are waiting the min time

        if (ct.q == 0) {
            if (in)
                ct.d = MIN_PULSE_CYCLES-1 // reset the counter to the max
        } else {
            ct.d = ct.q - 1
        }
    }
}
```

This module takes a single cycle pulse and extends it to be MIN_PULSE_TIME
nanoseconds long.

Pulses that are sent during the MIN_PULSE_TIME are ignored.

This module fails if the pulse length of in is longer than MIN_PULSE_CYCLES.
It is intended to be used with a single clock cycle pulse.
