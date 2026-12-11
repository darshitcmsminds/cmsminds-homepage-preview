import{r as h,f as v}from"./main-9K3z6BUY.js";import{S as x,g as s}from"./gsap-BhwN4yLw.js";const b="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}",R=`precision highp float;
uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/uRes;float ar=uRes.x/uRes.y;vec2 p=uv;p.x*=ar;
 float t=uTime*.05;
 vec2 q=vec2(fbm(p*1.3+t),fbm(p*1.3-t+3.1));
 vec2 r=vec2(fbm(p*1.1+q*1.7+vec2(1.7,9.2)+t*1.4),fbm(p*1.1+q*1.7+vec2(8.3,2.8)-t));
 float f=fbm(p+r*1.5);
 vec3 night=vec3(.024,.051,.094),deep=vec3(0.,.239,.471),blue=vec3(0.,.333,.647),cyan=vec3(0.,.592,.773),coral=vec3(.941,.337,.18);
 vec3 col=mix(deep,blue,smoothstep(.2,.75,f));
 col=mix(col,cyan,smoothstep(.45,.95,r.x)*.9);
 col=mix(col,night,smoothstep(.5,1.,q.y)*.65);
 col=mix(col,coral,smoothstep(.8,.98,r.y)*.32);
 vec2 m=uMouse;m.x*=ar;col+=cyan*.28*smoothstep(.7,0.,distance(p,m));
 col*=.82+.18*smoothstep(1.3,.1,distance(uv,vec2(.35,.6)));
 gl_FragColor=vec4(col,1.);
}`;function A(t){const e=t.getContext("webgl",{antialias:!1,premultipliedAlpha:!1});if(!e)return null;const n=(a,g)=>{const m=e.createShader(a);return e.shaderSource(m,g),e.compileShader(m),m},o=e.createProgram();if(e.attachShader(o,n(e.VERTEX_SHADER,b)),e.attachShader(o,n(e.FRAGMENT_SHADER,R)),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))return null;e.useProgram(o);const l=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,l),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);const c=e.getAttribLocation(o,"p");e.enableVertexAttribArray(c),e.vertexAttribPointer(c,2,e.FLOAT,!1,0,0);const r=e.getUniformLocation(o,"uRes"),u=e.getUniformLocation(o,"uTime"),d=e.getUniformLocation(o,"uMouse"),i={x:.7,y:.4,tx:.7,ty:.4},f=()=>{const a=Math.min(window.devicePixelRatio||1,2)*.5;t.width=Math.max(1,Math.round(t.clientWidth*a)),t.height=Math.max(1,Math.round(t.clientHeight*a)),e.viewport(0,0,t.width,t.height),e.uniform2f(r,t.width,t.height)};f(),new ResizeObserver(f).observe(t);let p=20;return{draw:(a=0)=>{p+=a,i.x+=(i.tx-i.x)*.04,i.y+=(i.ty-i.y)*.04,e.uniform1f(u,p),e.uniform2f(d,i.x,i.y),e.drawArrays(e.TRIANGLES,0,3)},mouse:i}}function w(t){const e=t.querySelector("[data-cta-panel]"),n=t.querySelector("[data-mesh]"),o=n?A(n):null;if(o){if(o.draw(),!h){const c=(r,u)=>o.draw(u/1e3);x.create({trigger:t,start:"top bottom",end:"bottom top",onToggle:r=>r.isActive?s.ticker.add(c):s.ticker.remove(c)})}v&&e.addEventListener("pointermove",c=>{const r=e.getBoundingClientRect();o.mouse.tx=(c.clientX-r.left)/r.width,o.mouse.ty=1-(c.clientY-r.top)/r.height})}if(h)return;s.fromTo(e,{clipPath:"inset(9% 7% 0% 7% round 48px)"},{clipPath:"inset(0% 0% 0% 0% round 0px)",ease:"none",scrollTrigger:{trigger:t,start:"top 95%",end:"top 25%",scrub:.6}});const l=t.querySelectorAll("[data-cta-tiles] span");s.fromTo(l,{rotate:-90,scale:.4},{rotate:0,scale:1,ease:"none",stagger:.04,scrollTrigger:{trigger:t,start:"top 80%",end:"top 20%",scrub:.8}})}export{w as default};
