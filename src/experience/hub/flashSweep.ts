// The light sweep from the Codex × Hermes banner on the GitHub profile, painted
// over the dark ink of the website card (1280x720 artwork, y down).
// Same colours, angle and timing: 2.8s loop, sweeping for the first 45%.
export const FLASH_SECONDS = 2.8

export const flashSweepGLSL = `
uniform float uFlash;
vec3 flashSweep(vec2 uv,vec3 color){
  if(uFlash<0.)return color;
  vec2 card=vec2(uv.x,1.-uv.y)*vec2(1280.,720.);
  // Card pixels to the banner's 990-wide drawing units.
  vec2 at=vec2(127.,176.)+(card-vec2(147.,362.))*.6788;
  float shift=-320.+1380.*min(uFlash/.45,1.);
  float t=dot(at-vec2(shift,120.),vec2(260.,100.))/77600.;
  float band=clamp((t-.28)/.16,0.,1.)*clamp((.72-t)/.16,0.,1.);
  if(band<=0.)return color;
  const vec3 luma=vec3(.2126,.7152,.0722);
  vec3 back=texture2D(uImage,vec2(.02,.5)).rgb;
  // The cross is drawn in a lighter grey than the lettering.
  float inkLevel=card.x>640.&&card.x<720.?.41:.007;
  float ink=clamp(dot(back-color,luma)/(dot(back,luma)-inkLevel),0.,1.);
  vec3 light=mix(vec3(.039,.509,.939),vec3(1.),clamp(1.-abs(t-.5)/.06,0.,1.));
  return mix(color,mix(back,light,ink),band);
}
`
