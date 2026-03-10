import { UV_SCALE, MAX_UV } from './uvScale';

export const GCX = 150;  
export const GCY = 158; 
export const GR  = 112;  
export const GSW = 22;  
export const SEG_BREAKS = [...UV_SCALE.map(s => s.from), MAX_UV];
