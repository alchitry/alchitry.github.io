+++
sort_by = "title"
title = "Edge Detector"
+++

```lucid,short=true
module edge_detector #(
    RISE = 1 : RISE == 0 || RISE == 1,
    FALL = 1 : FALL == 0 || FALL == 1
)(
    input clk,  // clock
    input in,   // input signal
    output out  // edge detected
) {

    // need to save the previous state of 'in'
    dff last(.clk(clk))

    always {
        out = 0 // default to 0

        last.d = in // save the input

        // if looking for rising edges
        if (RISE)
        // if there is a rising edge
            if (in == 1 && last.q == 0)
                out = 1 // set output flag

        // if looking for falling edges
        if (FALL)
        // if there is a falling edge
            if (in == 0 && last.q == 1)
                out = 1 // set output flag
    }
}
```

This module will detect when there is an edge on 'in' and will
set 'out' high for that clock cycle. You can specify what type of edge you
want to look for by setting 'RISE' to 1 for rising edges and/or 'FALL' to 1
for falling edges.
