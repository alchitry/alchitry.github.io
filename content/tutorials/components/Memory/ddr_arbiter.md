+++
sort_by = "title"
title = "DDR Arbiter"
+++

```lucid,short=true
module ddr_arbiter #(
    DEVICES ~ 2 : DEVICES > 1
)(
    input clk,  // clock
    input rst,  // reset
    // Master
    output master_in<Memory.in>,
    input master_out<Memory.out>,
    // Devices
    input device_in[DEVICES]<Memory.in>,
    output device_out[DEVICES]<Memory.out>
) {

    enum State {WAIT_CMD, WAIT_WRITE, WAIT_RDY}

    .clk(clk) {
        .rst(rst) {
            dff state[$width(State)]

            fifo fifo (#WIDTH($clog2(DEVICES)), #ENTRIES(256)) // ignore full flag as it can never fill anyways
            dff device[$clog2(DEVICES)]
        }
    }

    sig act

    always {
        fifo.din = bx
        fifo.wput = 0
        fifo.rget = 0

        master_in.enable = 0
        master_in.wr_data = bx
        master_in.cmd = 0
        master_in.wr_mask = 0
        master_in.addr = bx
        master_in.wr_enable = 0

        repeat(i, DEVICES) {
            device_out[i].rdy = 0
            device_out[i].wr_rdy = 0
        }

        act = 0
        case (state.q) {
            State.WAIT_CMD:
                repeat(i, DEVICES) {
                    if ((device_in[i].enable || device_in[i].wr_enable) && !act) {
                        act = 1
                        device.d = i[$width(device.q)-1:0]
                        master_in = device_in[i]
                        device_out[i] = master_out
                        if (device_in[i].enable && (device_in[i].cmd == 3b001)) { // read
                            fifo.wput = 1
                            fifo.din = i[$clog2(DEVICES)-1:0]
                            if (!master_out.rdy) {
                                state.d = State.WAIT_RDY
                            }
                        } else { // write
                            if (!master_out.wr_rdy) {
                                state.d = State.WAIT_WRITE
                            } else {
                                state.d = State.WAIT_RDY
                            }
                        }
                    }
                }

            State.WAIT_WRITE:
                master_in = device_in[device.q]
                device_out[device.q] = master_out
                if (master_out.wr_rdy) {
                    if (device_in[device.q].enable && master_out.rdy) {
                        state.d = State.WAIT_CMD
                    } else {
                        state.d = State.WAIT_RDY
                    }
                }

            State.WAIT_RDY:
                master_in = device_in[device.q]
                device_out[device.q] = master_out
                if (master_out.rdy) {
                    state.d = State.WAIT_CMD
                }
        }

        repeat(i, DEVICES) {
            device_out[i].rd_data = bx
            device_out[i].rd_valid = 0
        }

        if (master_out.rd_valid) {
            device_out[fifo.dout].rd_data = master_out.rd_data
            device_out[fifo.dout].rd_valid = 1
            fifo.rget = 1
        }
    }
}
```

This is an arbiter for the DDR3 memory on the Alchitry Au.

It takes the single memory interface to the MIG and creates DEVICES number
of identically behaving interfaces. The interface 0 has the highest priority
for any read or write commands. It is possible for a higher priority client to
starve a lower priority one.
