// src/data/months/index.ts
// ---------------------------------------------------------------------------
// COMPATIBILITY SHIM.
//
// The registry that used to live here now lives in ../content.ts, which lists
// every content type for a month in one block instead of spreading them across
// seven separate index files.
//
// This file stays so that existing importers (Hub, CaseMatch, PathologySorter,
// useDaily, and the tests that mock '../data/months') keep working unchanged.
// New code should import from '../content' directly.
// ---------------------------------------------------------------------------

export {
  loadMonth,
  hasMonth,
  authoredMonths as availableMonths,
} from "../content";
