+++
sort_by = "title"
title = "TMDS Channel Align"
+++

```lucid,short=true
module tmds_channel_align (
    input clk,
    input data_in[10],
    input data_valid,
    input others_ready,
    output ready,
    output data_out[10]
) {

    .clk(clk), .rst(!data_valid) {
        dff ctrl_rx[2]
        dff skip
        dff am_ready
        dff read_en
        dff valid_rise[2]
    }

    fifo fifo (#WIDTH(10), #ENTRIES(16), .clk(clk))

    always {
        fifo.rst = !data_valid
        fifo.din = data_in
        fifo.wput = data_valid
        fifo.rget = read_en.q
        data_out = fifo.dout
        ready = am_ready.q

        valid_rise.d = c{valid_rise.q[0], data_valid}

        ctrl_rx.d[0] = (fifo.dout == Dvi.CTRLTOKEN0) || (fifo.dout == Dvi.CTRLTOKEN1) || (fifo.dout == Dvi.CTRLTOKEN2) || (fifo.dout == Dvi.CTRLTOKEN3)
        ctrl_rx.d[1] = ctrl_rx.q[0]

        if (ctrl_rx.q == 2b01) {
            skip.d = 1
            if (skip.q)
                am_ready.d = 1
        }

        if (valid_rise.q == 2b01 || (others_ready && am_ready.q))
            read_en.d = 1
        else if (ctrl_rx.q == 2b01 && skip.q && !(others_ready && am_ready.q))
            read_en.d = 0
    }
}
```

This aligns multiple channels by delaying the fast ones through a FIFO.
