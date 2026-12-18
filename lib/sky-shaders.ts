/**
 * The star game's shaders. Every grain is placed from scratch each frame out of
 * where it belongs, when its star was joined and where the pointer is, so there
 * is no simulation to keep in step and a dropped frame costs nothing.
 */

/** The sheet of dust behind everything: a flat band, folded by a noise field until it lights where it overlaps itself. */
export const VEIL_VERTEX = `in vec3 aV;
uniform sampler2D uF,uG;
uniform vec4 uT;
uniform vec2 uRes,uCtr,uCur;
uniform float uS,uPt,uWt,uOn;
out float w;
const float PV=2000.,TAU=6.2831853;
void main(){
  vec2 uv=vec2(aV.x,aV.y/1520.+.5);
  vec4 f=textureLod(uF,uv,0.);
  vec2 d=f.xy+uT.x*f.zw+uT.y*textureLod(uG,uv,0.).xy;
  float a=aV.x*PV,x=mod(a+68.*d.x-uT.z+PV*.5,PV)-PV*.5,y=20.+130.*sin(TAU*aV.x+2.2)+46.*sin(2.*TAU*aV.x)+aV.y+47.*d.y;
  vec2 p=uCtr+vec2(x,y)*uS,q=p-uCur;
  float r=length(q)/uS+.01;
  p+=q/r*uOn*46.*exp(-r*r/26000.);
  w=aV.z*uWt;
  gl_Position=vec4(p/uRes*2.-1.,0,1);
  gl_Position.y*=-1.;
  gl_PointSize=uPt;
}`

/** The dust that becomes the icon: loose in the sky, drawn to each star as it is joined, then settled into a style and lifted off it into the next. */
export const ICON_VERTEX = `in vec2 aHome;
in vec4 aVal;
in float aStar;
in vec4 aR;
uniform sampler2D uF;
uniform float uLit[40];
uniform vec4 uSt;
uniform vec4 uP;
uniform vec2 uRes,uCtr,uCur,uVel,uArea;
uniform float uK,uPt,uWt,uOn,uTime,uCalm;
out float w;
vec2 flow(vec2 p){
  return textureLod(uF,p,0.).xy*.9;
}
float s1(float x){
  x=clamp(x,0.,1.);
  return x*x*(3.-2.*x);
}
float val(float s){
  return pow(s<.5?aVal.x:s<1.5?aVal.y:s<2.5?aVal.z:aVal.w,1.15);
}
void main(){
  float on=step(.2,aVal.x),gd=s1(uP.x*1.5-aR.z*.5),g=max(on*s1(uLit[int(aStar+.5)]*1.5-aR.w*.5),gd);
  g*=1.-s1(uP.y*1.5-aR.z*.5);
  vec2 c=(aR.xy-.5)*uArea*(.25+1.15*fract(aR.z*7.+aR.w*3.));
  c+=1.6*flow(c*.021+vec2(uTime*.006,aR.z*.05));
  float m=sin(3.14159*g);
  vec2 h=aHome+(1.-gd)*(flow(aHome*.06+aR.xy*.35+uTime*.01)*.16+(aR.xy-.5)*.9);
  vec2 p=mix(c,h,g)+m*m*flow(mix(c,aHome,.5)*.05)*2.6;
  float e=s1((uSt.z-clamp((aHome.x+12.)/24.,0.,1.)*.30-aR.z*.14)/.56),l=sin(3.14159*e);
  l*=l;
  float V=val(uSt.x)*(1.-s1(e/.42))+.085*l+val(uSt.y)*s1((e-.58)/.42);
  p+=uCalm*l*(flow(aHome*.045+e*.12)*(1.4+3.*aR.w)-vec2(0.,1.2));
  vec2 q=p-uCur;
  float r=length(q)+.01,k=uOn*exp(-r*r/7.)*(1.-.82*gd);
  p+=q/r*1.5*k+uVel*k*(.4+.6*aR.w);
  float v=mix(mix(.055,.42*aVal.x,g),V*(1.+.35*uSt.w),gd*step(.001,g)*g);
  v*=1.+1.6*uOn*exp(-r*r/12.)*(1.-gd);
  w=v*uWt*(.35+1.3*aR.w)*(1.08-.42*(p.x+p.y*1.3)/23.);
  vec2 s=uCtr+p*uK;
  gl_Position=vec4(s/uRes*2.-1.,0,1);
  gl_Position.y*=-1.;
  gl_PointSize=uPt;
}`

/** One triangle over the whole target. */
export const SCREEN_VERTEX = `out vec2 uv;
void main() {
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  uv = p;
  gl_Position = vec4(p * 2. - 1., 0, 1);
}`

/** Veil light goes in red, icon light in green, so one target holds both. */
export const VEIL_FRAGMENT = `in float w;
out vec4 o;
void main() {
  o = vec4(w, 0, 0, 1);
}`

/** See `VEIL_FRAGMENT`. */
export const ICON_FRAGMENT = `in float w;
out vec4 o;
void main() {
  o = vec4(0, w, 0, 1);
}`

/** Four taps, a quarter of the size. */
export const SHRINK_FRAGMENT = `in vec2 uv;
uniform sampler2D uA;
uniform vec2 uD;
out vec4 o;
void main() {
  o = .25 * (texture(uA, uv + uD * vec2(-1, -1)) + texture(uA, uv + uD * vec2(1, -1)) +
    texture(uA, uv + uD * vec2(-1, 1)) + texture(uA, uv + uD * vec2(1, 1)));
}`

/** A blur along one axis. */
export const BLUR_FRAGMENT = `in vec2 uv;
uniform sampler2D uA;
uniform vec2 uD;
out vec4 o;
void main() {
  vec4 sum = vec4(0);
  float total = 0.;
  for (int i = -6; i <= 6; i++) {
    float f = float(i), g = exp(-f * f / 16.);
    sum += g * texture(uA, uv + uD * f);
    total += g;
  }
  o = sum / total;
}`

/**
 * Dust to colour: two ramps, with the new one spreading from the last star
 * joined. In the dark the dust is light and adds up from black; on paper it is
 * ink, so each layer takes its colour out of the white and they multiply. It
 * thins in an oval round anything written, since a box shows its sides.
 */
export const DEVELOP_FRAGMENT = `in vec2 uv;
uniform sampler2D uA,uB,uC;
uniform vec3 uR0[5],uR1[5];
uniform vec2 uRes,uCtr,uCur,uWv;
uniform float uWave,uS,uQuiet,uOn,uSpark,uPaper;
uniform vec4 uWords[2];
out vec4 o;
vec3 ramp(vec3 r[5],float t){
  if(t<.16)return r[0]*t/.16;
  if(t<.42)return mix(r[0],r[1],(t-.16)/.26);
  if(t<.7)return mix(r[1],r[2],(t-.42)/.28);
  return mix(r[2],r[3],clamp((t-.7)/.3,0.,1.));
}
float hush(vec2 p,vec4 box){
  return mix(.08,1.,smoothstep(.7,2.3,length((p-box.xy)/box.zw)));
}
vec3 tint(vec3 r[5],float t){
  return t<.16?mix(vec3(1),r[0],t/.16):ramp(r,t);
}
vec3 ink(vec3 r[5],float a,float b,float g){
  return tint(r,a)*tint(r,b)*exp(-g*(1.-r[4]));
}
float hash(vec2 p){
  return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);
}
void main(){
  vec2 px=vec2(uv.x,1.-uv.y)*uRes;
  vec2 h=texture(uA,uv).rg,b1=texture(uB,uv).rg,b2=texture(uC,uv).rg;
  float r=length(px-uCtr)/uS,rc=length(px-uCur)/uS,y=px.y/uRes.y,cover=clamp(b1.g*.8,0.,1.);
  float E=smoothstep(-.05,.2,y)*(1.-smoothstep(.68,.96,y)),d=(.22*h.r+.38*b1.r+.48*b2.r)*E*(1.-.84*exp(-r*r/190000.)*uQuiet)*(1.-.86*cover)*(1.+.9*uOn*exp(-rc*rc/30000.))*hush(px,uWords[0])*hush(px,uWords[1]);
  float a=(1.-exp(-d*.13))*.70,b=1.-exp(-(h.g*.8+b1.g*.2)*.235),g=b2.g*(.10+.10*uSpark)+b1.g*.03,m=1.-smoothstep(uWave-260.,uWave+60.,length(px-uWv)/uS);
  if(uPaper>.5){
    float k=g*.55+uOn*.05*exp(-rc*rc/9000.);
    o=vec4(pow(mix(ink(uR0,a,b,k),ink(uR1,a,b,k),m),vec3(.4545))+(hash(px)-.5)/255.,1);
    return;
  }
  vec3 c=vec3(.00011,.00011,.0006)+mix(ramp(uR0,a)+ramp(uR0,b)+g*uR0[4],ramp(uR1,a)+ramp(uR1,b)+g*uR1[4],m)+uOn*.012*exp(-rc*rc/9000.)*mix(uR0[4],uR1[4],m);
  o=vec4(pow(c*1.25,vec3(.4545))+(hash(px)-.5)/255.,1);
}`
