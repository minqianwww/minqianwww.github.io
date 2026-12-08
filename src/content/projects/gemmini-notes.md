---
title: "Chipyard & Gemmini Exploration"
description: "Notes on running Gemmini in Chipyard under Verilator and tracing a C test through to the systolic mesh."
tags: ["Chipyard", "Gemmini", "Architecture exploration"]
external_url: "https://github.com/minqianwww/chipyard-gemmini-notes"
---

**Documented exploration · Personal learning project**

I documented bringing up Gemmini in Chipyard on WSL2, running bare-metal tests under Verilator, and tracing a C program down to the systolic mesh.

This complements my small Chisel systolic-array implementation by exploring how a compute array fits within a larger accelerator system.

The [companion repository](https://github.com/minqianwww/chipyard-gemmini-notes) contains the notes. This project studies and documents an existing open-source accelerator; it does not present Gemmini itself as my design.
