// Shared helpers for the real-3D Shorts engines (format_3d_*.html, from 25 Dec 2026). three.js is vendored in engine/vendor/three.
// Every engine still exposes window.init() / window.setFrame(t) for engine/render_video.js; setFrame depends only on t.
import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
export {THREE};
export const W=1080,H=1920;
export const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
export const cl=x=>Math.min(1,Math.max(0,x)),eo=x=>1-Math.pow(1-cl(x),3);
export async function load(){const v='../'+new URLSearchParams(location.search).get('v')+'/';
  const TL=await (await fetch(v+'timeline.json')).json(),S=await (await fetch(v+'script.json')).json();for(const f of ['600 40px Cinzel','italic 500 40px Cormorant','40px Bebas','500 40px Jost'])await document.fonts.load(f);await document.fonts.ready;return {TL,S};}
// renderer + scene + camera + bloom; returns {R,scene,cam,render}
export function stage({bg='#0d0418',fog=[14,34],fov=40,bloom=[.55,.5,.82],exposure=1.15}={}){
  const R=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H);R.setPixelRatio(1);
  R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=exposure;
  R.domElement.style.cssText='position:absolute;inset:0';document.body.prepend(R.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color(bg);if(fog)scene.fog=new THREE.Fog(bg,fog[0],fog[1]);
  const cam=new THREE.PerspectiveCamera(fov,W/H,.1,200);
  const comp=new EffectComposer(R);comp.addPass(new RenderPass(scene,cam));comp.addPass(new UnrealBloomPass(new THREE.Vector2(W,H),...bloom));comp.addPass(new OutputPass());
  return {R,scene,cam,render:()=>comp.render()};}
// a canvas texture drawn by fn(g,w,h)
export function tex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return t;}
// drifting dust / snow points; call .tick(t)
export function motes(scene,{n=400,box=[12,10,14],y0=0,color='#ffd9a8',size=.05,speed=.25,opacity=.7}={}){
  const pos=new Float32Array(n*3);for(let i=0;i<n;i++){pos[i*3]=(rnd(i)-.5)*box[0];pos[i*3+1]=y0+rnd(i+9)*box[1];pos[i*3+2]=(rnd(i+5)-.5)*box[2]}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const p=new THREE.Points(g,new THREE.PointsMaterial({color,size,transparent:true,opacity,depthWrite:false}));const base=pos.slice();scene.add(p);
  p.tick=t=>{const a=g.attributes.position.array;for(let i=0;i<n;i++){a[i*3+1]=y0+((base[i*3+1]-y0+t*speed*(.5+rnd(i)))%box[1]+box[1])%box[1];a[i*3]=base[i*3]+.3*Math.sin(t*.5+i)}g.attributes.position.needsUpdate=true};
  return p;}
// fit text into a width by shrinking the font; returns the size used
export function fitText(g,txt,font,size,maxW){let s=size;do{g.font=font.replace('#',s);s-=2}while(g.measureText(txt).width>maxW&&s>10);return s+2;}
// HTML overlay helpers: header + pill (fixed, readable on top of the 3D image)
export function overlay(S,{pill='#f6d49a'}={}){
  const hd=document.createElement('div');hd.style.cssText='position:absolute;left:0;right:0;top:92px;text-align:center;text-shadow:0 4px 24px rgba(0,0,0,.95)';
  hd.innerHTML=`<div style="font:500 32px Jost;letter-spacing:.34em;color:#ffc79a">${S.kicker||''}</div><div style="margin-top:12px;font:600 62px/1.08 Cinzel;color:#f6d49a">${(S.hook||'').replace(/<em>(.*)<\/em>/,'<br><span style="font:italic 500 82px Cormorant;color:#fff3dc">$1</span>')}</div>`;
  const ft=document.createElement('div');ft.style.cssText=`position:absolute;left:50%;top:1790px;transform:translateX(-50%);padding:14px 48px;border-radius:50px;border:2px solid ${pill};color:${pill};font:500 38px Jost;letter-spacing:.08em;background:rgba(13,4,24,.78);white-space:nowrap`;
  ft.textContent=S.foot||'';document.body.append(hd,ft);return {hd,ft};}
