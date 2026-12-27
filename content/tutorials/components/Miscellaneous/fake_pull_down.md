+++
sort_by = "title"
title = "Fake Pull Down"
+++

```lucid,short=true
module fake_pull_down #(
    SIZE = 1 : SIZE > 0
)(
    input clk,  // clock
    inout in[SIZE],
    output out[SIZE]
) {

    .clk(clk) {
        dff flip[4]
        dff saved[SIZE]
    }

    always {
        flip.d = flip.q + 1
        in = flip.q ? SIZEx{bz} : SIZEx{b0}
        if (flip.q > 2)
            saved.d = in
        out = saved.q
    }
}
```

Pull Down: This module can be used to fake a pull-down resistor
by setting the pin to an output and pulling it low for a
brief period of time. It then releases it and takes a reading
of the value. This is repeated over an over so that the output
of this module looks as if it was simply an input with a
pull-down.
