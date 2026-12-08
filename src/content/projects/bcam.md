---
title: "Binary CAM Accelerator"
description: "An 8-entry × 16-bit content-addressable memory for parallel search, developed as part of an EECS 427 team project."
tags: ["VLSI", "Memory design", "Team project"]
---

**In development · EECS 427: VLSI Design I · September 2026 – present**

## Design problem

Sequential search compares a query against entries one at a time. A binary content-addressable memory (BCAM) compares a query with all stored entries in parallel and produces a match vector.

Our project explores an **8-entry × 16-bit BCAM** for a custom 16-bit processor using a full-custom VLSI design flow, including schematic design, layout, and verification with Cadence tools.

## Processor interface

The planned interface supports two operations:

- **Write:** store a 16-bit value in one selected entry.
- **Search:** compare a 16-bit query against all eight entries and return an 8-bit match vector.

## Evaluation plan

The planned comparison with a sequential-search baseline uses search delay, energy per search, and physical layout area. Parallel search is expected to trade additional hardware for lower search latency; measured results are not presented here.

## Scope

This is a team project in progress. The design is a small proof of concept intended to explore the search mechanism and its implementation tradeoffs.
