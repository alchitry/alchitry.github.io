+++
sort_by = "title"
title = "Pipeline"
+++

```lucid,short=true
module pipeline #(
    DEPTH ~ 3 : DEPTH > 0 // number of stages
)(
    input clk,  // clock
    input in,   // input
    output out  // output
) {

    dff pipe[DEPTH] (.clk(clk))

    always {
        // in goes into the start of the pipe
        pipe.d[0] = in

        // out is the end of the pipe
        out = pipe.q[-1]

        // for each intermediate state
        repeat (i, DEPTH-1) {
            pipe.d[i+1] = pipe.q[i] // copy from previous
        }
    }
}
```

This is a generic pipeline. It
will delay 'in' by 'DEPTH' clock cycles.
This is helpful when trying to sync data
with some other pipelined stage. It is
also helpful to synchronize external
inputs.

If you need it to be wider than one bit,
simply instantiate an array of them.

pipeline my_pipe[10] (#DEPTH(3), .clk(clk));
