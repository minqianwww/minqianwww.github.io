---
title: "Five-stage RISC-V CPU"
description: "An RV32I processor in SystemVerilog, developed incrementally from verified components toward an integrated five-stage pipeline."
tags: ["SystemVerilog", "RISC-V", "CPU architecture"]
---

**In development · Personal project · November 2026 – present**

## Goal

I'm developing an in-order RV32I processor with an IF / ID / EX / MEM / WB pipeline. The approach is incremental: build and verify individual blocks before integrating the full pipeline.

## Current progress

- A Verilator simulation flow with waveform inspection in Surfer.
- An ALU supporting ADD, SUB, AND, OR, and XOR, with directed and randomized tests.
- A program counter, register file with same-cycle write bypass, and a generic pipeline register with a valid bit.

## Next milestones

The next work includes instruction decoding and immediate generation, followed by pipeline integration with forwarding, load-use stalls, and branch flushing. These are development goals, not completed features.

## Project materials

The source repository is currently private. This page describes the project scope and current progress; it does not claim a completed processor or publish private source code.
