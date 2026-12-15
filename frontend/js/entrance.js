"use strict";
// Original approved WebGL fabric shader, with external texture.
(() => {
try {
const c=document.querySelector('canvas'),g=c.getContext('webgl',{alpha:true,premultipliedAlpha:false}),title=document.querySelector('.entrance-brand'),hint=document.querySelector('.scroll-hint');if (!g || matchMedia('(prefers-reduced-motion: reduce)').matches) { document.body.classList.add('no-webgl'); return; }
const img=new Image(); img.onerror=()=>document.body.classList.add('no-webgl');img.src='./assets/images/entrance/saree-texture.png';if(!g){document.querySelector('.hero').style.backgroundImage='url('+img.src+')';}else{const vs=`attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const fs=`precision highp float;varying vec2 uv;uniform sampler2D tex;uniform float t,s,aspect;void main(){vec2 q=uv-.5; q.x*=aspect; q-=vec2(-max(1.7,aspect*1.25)*s,1.1*s);float angle=.06*sin(t*.7)+.22*s; q=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;float scale=max(aspect*1.12,1.55);q/=vec2(scale,scale*.663);q+=.5;float wave=sin(q.x*8.-t*2.0);q.y+=.075*wave+.035*sin(q.x*15.+t*1.4)+.035*sin(q.y*7.+t);q.x+=.025*sin(q.y*9.+t*1.8);if(q.x<0.||q.x>1.||q.y<0.||q.y>1.){gl_FragColor=vec4(0.);return;}vec4 col=texture2D(tex,vec2(q.x,1.-q.y));col.rgb*=1.+.075*cos(q.x*8.-t*2.)+.035*sin(q.y*14.+t);gl_FragColor=col;}`;function shader(type,src){let sh=g.createShader(type);g.shaderSource(sh,src);g.compileShader(sh);if(!g.getShaderParameter(sh,g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(sh));return sh}let pr=g.createProgram();g.attachShader(pr,shader(g.VERTEX_SHADER,vs));g.attachShader(pr,shader(g.FRAGMENT_SHADER,fs));g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(pr));g.useProgram(pr);
let b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);
let p=g.getAttribLocation(pr,'p');g.enableVertexAttribArray(p);g.vertexAttribPointer(p,2,g.FLOAT,false,0,0);
let tx=g.createTexture();g.bindTexture(g.TEXTURE_2D,tx);for(let k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);for(let k of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.LINEAR);
let u={};for(let k of ['t','s','aspect'])u[k]=g.getUniformLocation(pr,k);
let s=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;img.onload=()=>{g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,img);function draw(ms){let d=Math.min(devicePixelRatio,2),w=Math.round(c.clientWidth*d),h=Math.round(c.clientHeight*d);if(c.width!==w||c.height!==h){c.width=w;c.height=h;g.viewport(0,0,w,h)}let target=Math.min(1,scrollY/(innerHeight*1.45));s+=(target-s)*.10;
let e=s*s*(3-2*s);title.style.opacity=Math.max(0,Math.min(1,(s-.30)/.45));hint.style.opacity=1-s;g.uniform1f(u.t,reduced?0:ms/1000);g.uniform1f(u.s,e);g.uniform1f(u.aspect,w/h);g.drawArrays(g.TRIANGLE_STRIP,0,4);requestAnimationFrame(draw)}requestAnimationFrame(draw)}};
} catch (error) { console.error("Entrance error:", error); document.body.classList.add("no-webgl"); }
})();
