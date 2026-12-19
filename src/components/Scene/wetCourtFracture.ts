/** Small, world-anchored variations in the roughness of the rain-soaked apron. */
export const WET_SURFACE_GLSL=/* glsl */`
  float crestHash(vec2 cell){
    vec3 n=fract(vec3(cell.xyx)*vec3(.1031,.11369,.13787));
    n+=dot(n,n.yzx+19.19); return fract((n.x+n.y)*n.z);
  }
  float wetSurfaceGrain(vec2 world){
    vec2 p=world*.87, cell=floor(p), t=fract(p);
    t=t*t*(3.-2.*t);
    return mix(mix(crestHash(cell),crestHash(cell+vec2(1.,0.)),t.x),
               mix(crestHash(cell+vec2(0.,1.)),crestHash(cell+vec2(1.)),t.x),t.y);
  }
`;
