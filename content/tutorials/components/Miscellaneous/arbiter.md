+++
sort_by = "title"
title = "Arbiter"
+++

```lucid,short=true
module arbiter #(
    WIDTH ~ 8 : WIDTH > 0             // Width of the arbiter
)(
    input in[WIDTH],
    output out[WIDTH]
) {
    always {
        out = 0                      // default to 0

        // start from LSB so that higher bits will have priority
        repeat(i, WIDTH) {
            if (in[i])                   // if bit is 1
                out = 1 << i             // set output to 1 at that bit
        }
    }
}
```

An arbiter takes an input and sets it's output to be 1 where the
MSB of the input was 1. For example, 0110 would become 0100. If there are
no 1's in the input, the output is 0. These are helpful for settling disputes
over some resource as only one of the output bits will ever be high.
