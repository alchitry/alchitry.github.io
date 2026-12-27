+++
sort_by = "title"
title = "Wave"
+++

```lucid,short=true
module wave #(
    RES = $is_sim() ? 3 : 8 : RES > 1,
    CTR_LEN = $is_sim() ? 9 : 25 : CTR_LEN >= RES+1,
    OUT_SIZE = 8 : OUT_SIZE > 0
)(
    input clk,     // clock
    input rst,     // reset
    output out[OUT_SIZE]  // LED output
) {

    // counter
    dff ctr[CTR_LEN](.clk(clk),.rst(rst));

    always {
        // increment the counter
        ctr.d = ctr.q + 1
        out = 0

        // for each output
        repeat (i, 8) {
            // take the top bits of the counter and
            // offset differently them for each output
            sig result[RES+1] = ctr.q[-1-:RES+1] + (i << (RES - 2))

            // invert the result to count down
            sig acmp[RES] = result[-1] ? ~result[-2:0] : result[-2:0]

            // PWM output
            out[i] = acmp > ctr.q[RES-1:0]
        }
    }
}
```

This module generates the fancy wave
pattern for the default program loaded on
the Mojo. Changing CTR_LEN will change how
fast it goes.
