---
title: "4 × 4 INT8 Systolic Array"
description: "A weight-stationary compute array in Chisel, with INT32 accumulation and verification against a NumPy reference model."
tags: ["Chisel", "AI accelerators", "Verification"]
external_url: "https://github.com/minqianwww/systolic-int8"
---

**Core implementation complete · Personal project · August 2026**

## Overview

I built a 4 × 4 weight-stationary systolic array for INT8 matrix multiplication in Chisel. The project focuses on the compute array's dataflow and verification, rather than implementing a complete accelerator system.

## Design

Sixteen processing elements perform INT8 multiplication with INT32 accumulation. Each PE holds a weight; activations travel left to right, partial sums travel down each column, and results leave at the bottom. Registered PE connections make the array a pipeline.

The implementation includes a weight preload chain, skewed activation inputs supplied by the testbench, and timed collection of the column outputs.

## Verification

The repository documents five chiseltest cases across the PE and array test suites, including weight latch and hold behavior, MAC latency, weight forwarding, an identity-matrix case, and randomized array checks. A NumPy model provides a reference for the INT8-to-INT32 computation.

See the [repository README](https://github.com/minqianwww/systolic-int8) for the architecture, timing schedule, and commands to reproduce the tests.

## Scope and next steps

This is a learning implementation of the compute array. It does not include scratchpad memory, DMA, or a full accelerator control path. Planned extensions include moving input skew into hardware registers, parameterizing the array size, and adding broader INT8 stress tests.
