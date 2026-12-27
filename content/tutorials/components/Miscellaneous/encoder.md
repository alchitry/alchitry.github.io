+++
sort_by = "title"
title = "Encoder"
+++

```lucid,short=true
module encoder #(
    WIDTH ~ 8 : WIDTH > 1 // width of the input
)(
    input in[WIDTH],
    output out[$clog2(WIDTH)] // ceiling log base 2
) {
    always {
        out = bx // default to junk

        // for each bit
        repeat(i, WIDTH) {
            if (in[i])  // if the bit is set
                out = i // the output is the index of that bit
        }
    }
}
```

An encoder is the opposite of a decoder.
It takes a ones-hot representation of a value
and outputs the binary version of that value.
The input must be one-hot, meaning exactly one
bit is high at all times. If it isn't one hot
the output is undefined.
