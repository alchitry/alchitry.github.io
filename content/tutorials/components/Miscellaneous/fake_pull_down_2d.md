+++
sort_by = "title"
title = "Fake Pull-Down 2D"
+++

```lucid,short=true
module fake_pull_down_2d #(
    DIM_1 = 1 : DIM_1 > 0,
    DIM_2 = 1 : DIM_2 > 0
)(
    input clk,  // clock
    inout in[DIM_2][DIM_1],
    output out[DIM_2][DIM_1]
) {

    .clk(clk) {
        dff flip[4]
        dff saved[DIM_2][DIM_1]
    }

    always {
        flip.d = flip.q + 1
        in = flip.q ? DIM_2x{% raw %}{{{% endraw %}DIM_1x{bz}}} : DIM_2x{% raw %}{{{% endraw %}DIM_1x{b0}}}
        if (flip.q > 2)
            saved.d = in
        out = saved.q
    }
}
```

Pull Down 2D: This module can be used to fake a pull-down resistor
by setting the pin to an output and pulling it low for a
brief period of time. It then releases it and takes a reading
of the value. This is repeated over an over so that the output
of this module looks as if it was simply an input with a
pull-down.

This version of the module can be used on 2D arrays.
