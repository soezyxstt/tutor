export type Point=[number,number];
export function windowPose(rawAngle:number):{angle:number;P1:Point;P2:Point;P3:Point;P4:Point;P5:Point};
export const illustrativeRate: number;
export function windowMotion(rawAngle:number, rate?:number):{
  angle:number; rate:number; velocity:Record<'P1'|'P2'|'P3'|'P4'|'P5',Point>;
  acceleration:Record<'P1'|'P2'|'P3'|'P4'|'P5',Point>;
};
