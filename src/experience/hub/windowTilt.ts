// The Hermes card is one flat image. These bounds mark its black app window
// (in the 1280x720 artwork, y down) so only that part tilts toward the mouse.
export const WINDOW = { width: 1280, height: 720, left: 431, top: 162, right: 1223, bottom: 558 }
export const WINDOW_TILT = 0.26 // radians at the window edge

const glsl = (value: number) => value.toFixed(1)

export const windowTiltGLSL = `
uniform vec2 uTilt;
vec3 tiltWindow(vec2 uv,vec3 flatColor){
  if(dot(uTilt,uTilt)<1e-7)return flatColor;
  const vec2 art=vec2(${glsl(WINDOW.width)},${glsl(WINDOW.height)});
  const vec2 lo=vec2(${glsl(WINDOW.left)},${glsl(WINDOW.top)}),hi=vec2(${glsl(WINDOW.right)},${glsl(WINDOW.bottom)});
  const float F=1400.,R=15.;
  vec2 c=(lo+hi)*.5,h=(hi-lo)*.5;
  vec2 s=vec2(uv.x,1.-uv.y)*art-c;
  if(any(greaterThan(abs(s),h+25.)))return flatColor;
  float ca=cos(uTilt.y),sa=sin(uTilt.y),cb=cos(uTilt.x),sb=sin(uTilt.x);
  vec3 U=vec3(cb,0.,sb),V=vec3(sa*sb,ca,-sa*cb);
  // Inverse perspective: which window point lands on this screen point.
  float a=F*U.x-s.x*U.z,b=F*V.x-s.x*V.z,d=F*U.y-s.y*U.z,e=F*V.y-s.y*V.z;
  vec2 p=F*vec2(s.x*e-b*s.y,a*s.y-d*s.x)/(a*e-b*d);
  vec2 q=abs(p)-(h-R);
  float edge=length(max(q,0.))+min(max(q.x,q.y),0.)-R;
  vec2 at=(p+c)/art;
  vec3 front=texture2D(uImage,vec2(at.x,1.-at.y)).rgb;
  vec3 back=texture2D(uImage,vec2(.02,.5)).rgb;
  float w=max(fwidth(edge),.75);
  return mix(front,back,smoothstep(-w,w,edge));
}
`
