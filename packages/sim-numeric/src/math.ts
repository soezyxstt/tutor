/**
 * Thin isolation wrapper around `pmndrs/math` (`math@0.1.0`).
 * Course apps and `@tutor/sim-*` packages should import vector, matrix,
 * quaternion, IK, and shape utilities from `@tutor/sim-numeric/math` so any
 * upstream breaking changes are absorbed in one place.
 */
export * from 'math';
export * as ik from 'math/ik';
export * as shapes from 'math/shapes';
export * as geometry from 'math/geometry';
export * as noise from 'math/noise';
