export {
  supportsWebGL2,
  supportsWebGPU,
  probeWebGPUAdapter,
} from './capabilities';
export { SpatialLabels, type SpatialLabelData } from './spatial-labels';
export {
  SpatialViewport,
  type SpatialViewportProps,
} from './spatial-viewport';
export {
  SurfacePlot3D,
  buildSurfaceGeometryData,
  type SurfacePlot3DProps,
  type SurfacePlotDataOptions,
  type SurfaceGeometryData,
} from './surface-plot';
export {
  VectorField3D,
  writeVectorFieldMatrices,
  type VectorField3DProps,
  type VectorFieldSample,
  type VectorFieldMatrixOptions,
} from './vector-field';
export {
  SlicePlane,
  buildSlicePlaneData,
  type SlicePlaneProps,
  type SlicePlaneDataOptions,
  type SlicePlaneGeometryData,
  type SliceAxis,
} from './slice-plane';
export { sampleRgbRamp, type ColorRampName } from './color-scale';
