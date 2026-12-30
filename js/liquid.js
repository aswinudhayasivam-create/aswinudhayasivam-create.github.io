/* The moving liquid chrome behind the page. It follows the pointer and the scroll,
   rests when the tab is hidden, and stays still if the device asks for less motion. */
(function () {
  'use strict';
  const c = document.getElementById('liquid');
  const gl = c.getContext('webgl', { antialias: false, powerPreference: 'low-power' });
  if (!gl) return;

  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `precision highp float;
uniform vec2 r,m; uniform float t,s;
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
/* height of the liquid at a point */
float H(vec2 p){
  vec2 q=vec2(n(p+t*.10),n(p+vec2(5.2,1.3)-t*.08));
  vec2 w=vec2(n(p*1.1+2.6*q+t*.05),n(p*1.1+2.6*q+vec2(8.3,2.8)));
  float d=length(p-vec2(0.,s)-m*vec2(r.x/r.y,1.)*2.2);
  return n(p*.9+2.4*w)+.22*exp(-d*d*2.2);}
void main(){
  vec2 p=gl_FragCoord.xy/r.y*2.2+vec2(0.,s); float e=.012,a=H(p);
  vec3 N=normalize(vec3(a-H(p+vec2(e,0)),a-H(p+vec2(0,e)),e*.75));
  float k=N.y*.5+.5+N.x*.22;
  float v=smoothstep(.52,.60,k)*(1.-smoothstep(.66,.80,k))*.95+smoothstep(.88,.99,k)*.8+smoothstep(.30,.14,k)*.35;
  v+=pow(max(dot(N,normalize(vec3(-.4,.7,.6))),0.),40.)*.8;
  /* darker towards the lower left, where the name sits */
  vec2 u=gl_FragCoord.xy/r; v*=mix(.26,1.,smoothstep(.45,1.25,u.x*.55+u.y*.85));
  v+=(h(gl_FragCoord.xy+t)-.5)*.05;
  gl_FragColor=vec4(vec3(clamp(v,0.,1.)),1.);}`;

  const pr = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(pr, sh);
  }
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { c.replaceWith(c.cloneNode()); return; }
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p');
  gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(['r', 'm', 't', 's'].map((k) => [k, gl.getUniformLocation(pr, k)]));

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const aim = [.7, .6], at = [.7, .6];
  let scroll = 0, raf = 0, quality = .75, slow = 0, last = 0, lost = false;

  function draw(ms) {
    const w = Math.max(1, Math.round(c.clientWidth * quality)), hh = Math.max(1, Math.round(c.clientHeight * quality));
    if (c.width !== w || c.height !== hh) { c.width = w; c.height = hh; gl.viewport(0, 0, w, hh); }
    at[0] += (aim[0] - at[0]) * .05; at[1] += (aim[1] - at[1]) * .05;
    scroll += (scrollY / innerHeight * -.5 - scroll) * .08;
    gl.uniform2f(u.r, w, hh); gl.uniform2f(u.m, at[0], at[1]);
    gl.uniform1f(u.t, 12 + ms / 1000); gl.uniform1f(u.s, still.matches ? 0 : scroll);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function loop(ms) {
    raf = 0;
    if (lost) return;
    /* Draws fewer pixels on devices that can't keep up. */
    if (last && ms - last > 34 && ms - last < 500) { if (++slow > 20 && quality > .3) { quality -= .15; slow = 0; } } else if (slow) slow--;
    last = ms;
    draw(still.matches ? 0 : ms);
    if (!still.matches && !document.hidden) raf = requestAnimationFrame(loop);
  }
  const wake = () => { last = 0; if (!raf) raf = requestAnimationFrame(loop); };

  addEventListener('pointermove', (e) => { aim[0] = e.clientX / innerWidth; aim[1] = 1 - e.clientY / innerHeight; }, { passive: true });
  addEventListener('resize', wake);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
  still.addEventListener('change', wake);
  c.addEventListener('webglcontextlost', () => { lost = true; });
  wake();
})();
