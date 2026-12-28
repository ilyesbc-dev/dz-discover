'use client';
import {useEffect,useRef} from 'react';
import * as THREE from 'three';
import type {Destination,Lang} from '../lib/catalog';
import {titleFor} from '../lib/catalog';

type Point=[number,number];
type Props={destinations:Destination[];selected?:string;onSelect:(id:string)=>void;onFailure:()=>void;lang:Lang;angle:number;progress:number;focus:'all'|'north'|'south'};
const project=(lng:number,lat:number):Point=>[(lng-2)*.88,(lat-28)];
const representative=new Set(['algiers','oran','constantine','djanet','timimoun','tamanrasset','ghardaia']);
export default function AtlasScene(props:Props){
 const host=useRef<HTMLDivElement>(null),canvas=useRef<HTMLDivElement>(null),markers=useRef<Map<string,HTMLButtonElement>>(new Map()),state=useRef(props),requestFrame=useRef<()=>void>(()=>{});state.current=props;
 useEffect(()=>{requestFrame.current()},[props.destinations,props.selected,props.lang,props.angle,props.progress,props.focus]);
 useEffect(()=>{
 const root=host.current,container=canvas.current;if(!root||!container)return;
 let disposed=false,raf=0,renderer:THREE.WebGLRenderer|undefined,resize:ResizeObserver|undefined,visibility:IntersectionObserver|undefined,visible=true,initialized=false;
 const scene=new THREE.Scene();let camera:THREE.OrthographicCamera|undefined;const disposable: {dispose:()=>void}[]=[];
 const abort=new AbortController();
 async function init(){
 try{
 const geo=await fetch('/africa.geojson',{signal:abort.signal}).then(r=>{if(!r.ok)throw Error('Map unavailable');return r.json()});
 if(disposed)return;
 renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65));renderer.setClearColor(0x101c19,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
 container!.appendChild(renderer.domElement);
 camera=new THREE.OrthographicCamera(-15,15,12,-12,.1,120);
 const ambient=new THREE.HemisphereLight(0xfff3d2,0x27423a,2.1);scene.add(ambient);
 const sun=new THREE.DirectionalLight(0xffe4ba,3.2);sun.position.set(-13,24,10);scene.add(sun);
 const fill=new THREE.DirectionalLight(0x9fc2ae,.7);fill.position.set(20,10,-15);scene.add(fill);
 const feature=geo.features.find((f:{properties:{name:string}})=>f.properties.name==='Algeria');
 if(!feature)throw Error('Algeria boundary missing');
 const exterior=feature.geometry.coordinates[0] as Point[];
 const shape=new THREE.Shape(exterior.map(([lng,lat])=>new THREE.Vector2(...project(lng,lat))));
 const shapeGeometry=new THREE.ExtrudeGeometry(shape,{depth:.55,bevelEnabled:true,bevelSize:.085,bevelThickness:.13,bevelSegments:2,curveSegments:1});
 const pos=shapeGeometry.attributes.position,colors:number[]=[];const south=new THREE.Color('#d5ab70'),north=new THREE.Color('#7e976e'),mid=new THREE.Color('#c6a06a');
 for(let i=0;i<pos.count;i++){const y=pos.getY(i);const c=y>2?mid.clone().lerp(north,THREE.MathUtils.clamp((y-2)/7,0,1)):south.clone().lerp(mid,THREE.MathUtils.clamp((y+9)/11,0,1));colors.push(c.r,c.g,c.b)}
 shapeGeometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));const top=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.86,metalness:.02});const side=new THREE.MeshStandardMaterial({color:'#947046',roughness:.82});
 const land=new THREE.Mesh(shapeGeometry,[top,side]);land.rotation.x=-Math.PI/2;scene.add(land);disposable.push(shapeGeometry,top,side);
 // Surrounding borders are the same public-domain Natural Earth geometry.
 const bordersMat=new THREE.LineBasicMaterial({color:'#698078',transparent:true,opacity:.24});disposable.push(bordersMat);
 for(const f of geo.features){if(f.properties.name==='Algeria')continue;const polygons=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;for(const poly of polygons){const coords=poly[0] as Point[];if(!coords.some(([lng,lat])=>lng>-19&&lng<27&&lat>10&&lat<44))continue;const g=new THREE.BufferGeometry().setFromPoints(coords.map(([lng,lat])=>{const [x,y]=project(lng,lat);return new THREE.Vector3(x,-.06,-y)}));scene.add(new THREE.Line(g,bordersMat));disposable.push(g)}}
 const outlineG=new THREE.BufferGeometry().setFromPoints(exterior.map(([lng,lat])=>{const [x,y]=project(lng,lat);return new THREE.Vector3(x,.71,-y)}));const outlineM=new THREE.LineBasicMaterial({color:'#e5d3b3',transparent:true,opacity:.7});scene.add(new THREE.LineLoop(outlineG,outlineM));disposable.push(outlineG,outlineM);
 const grid=new THREE.GridHelper(60,30,'#324d42','#314238');grid.position.y=-.13;const gridM=grid.material as THREE.Material;gridM.transparent=true;gridM.opacity=.24;scene.add(grid);disposable.push(grid.geometry,gridM);
 // A projected point grid adds subtle cartographic texture; no fabricated elevations.
 const p=exterior.map(([lng,lat])=>project(lng,lat));const inside=(x:number,y:number)=>{let hit=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[c,d]=p[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit}return hit};
 const points:number[]=[];for(let y=-10;y<10;y+=.45)for(let x=-12;x<12;x+=.45)if(inside(x,y))points.push(x,.704,-y);
 const dotsG=new THREE.BufferGeometry();dotsG.setAttribute('position',new THREE.Float32BufferAttribute(points,3));const dotsM=new THREE.PointsMaterial({color:'#674e36',size:.022,transparent:true,opacity:.28});scene.add(new THREE.Points(dotsG,dotsM));disposable.push(dotsG,dotsM);
 // Real coordinate positions, HTML buttons remain accessible and clickable.
 function size(){if(disposed||!camera||!renderer)return;const w=root!.clientWidth,h=root!.clientHeight;if(!w||!h)return;const aspect=w/h;const half=aspect<1?14.4:12.2;camera.left=-half*aspect;camera.right=half*aspect;camera.top=half;camera.bottom=-half;camera.updateProjectionMatrix();renderer.setSize(w,h,false);requestFrame.current()}
 resize=new ResizeObserver(size);resize.observe(root!);size();
 const center=new THREE.Vector3(0,0,0),camPosition=new THREE.Vector3(0,24,20),desired=new THREE.Vector3(),target=new THREE.Vector3(),v=new THREE.Vector3();let zoom=1;
 function frame(){
 if(disposed||!renderer||!camera)return;raf=0;const p=state.current;const chosen=p.destinations.find(d=>d.id===p.selected);
 const [sx,sy]=chosen?project(chosen.lng,chosen.lat):[0,0];
 const bias=p.focus==='north'?4.1:p.focus==='south'?-3.4:0;
 target.set(p.focus==='all'?sx*.11:0,0,-(bias+(p.focus==='all'?sy*.1:0)));
 const theta=-.19+p.angle+p.progress*.32;const radius=22;desired.set(Math.sin(theta)*radius,24+p.progress*3,Math.cos(theta)*radius).add(target);
 if(!initialized){camPosition.copy(desired);center.copy(target);initialized=true}
 camPosition.lerp(desired,.065);center.lerp(target,.065);camera.position.copy(camPosition);camera.lookAt(center);zoom=THREE.MathUtils.lerp(zoom,p.focus==='all'?1:1.19,.06);camera.zoom=zoom;camera.updateProjectionMatrix();camera.updateMatrixWorld();
 const w=root!.clientWidth,h=root!.clientHeight;
 for(const d of p.destinations){const el=markers.current.get(d.id);if(!el)continue;const [x,y]=project(d.lng,d.lat);v.set(x,.95,-y).project(camera);const left=(v.x+1)*w/2,top=(1-v.y)*h/2;el.style.transform='translate3d('+left+'px,'+top+'px,0) translate(-50%,-50%)';el.style.visibility=left>=12&&left<=w-12&&top>=12&&top<=h-12?'visible':'hidden'}
 renderer.render(scene,camera);const unsettled=camPosition.distanceToSquared(desired)>.0005||center.distanceToSquared(target)>.0005||Math.abs(zoom-(p.focus==='all'?1:1.19))>.002; if(visible&&unsettled)raf=requestAnimationFrame(frame);
 }
 requestFrame.current=()=>{if(!disposed&&visible&&!raf)raf=requestAnimationFrame(frame)};
 visibility=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible&&!raf)raf=requestAnimationFrame(frame);if(!visible&&raf){cancelAnimationFrame(raf);raf=0}},{rootMargin:'120px'});visibility.observe(root!);
 renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();state.current.onFailure()});
 root!.dataset.ready='true';frame();
 }catch(e){if(!disposed)state.current.onFailure()}
 }
 init();return()=>{disposed=true;requestFrame.current=()=>{};abort.abort();if(raf)cancelAnimationFrame(raf);resize?.disconnect();visibility?.disconnect();disposable.forEach(o=>o.dispose());renderer?.dispose();renderer?.domElement.remove()}
 },[]);
 return <div className="atlas-3d" ref={host} aria-label="Interactive three-dimensional map of Algeria"><div className="atlas-canvas" ref={canvas}/><div className="atlas-marker-layer">{props.destinations.map(d=><button key={d.id} ref={el=>{if(el)markers.current.set(d.id,el);else markers.current.delete(d.id)}} className={'atlas-marker '+(d.id===props.selected?'current ':'')+(representative.has(d.id)?'representative':'')} aria-label={'Explore '+titleFor(d,props.lang)} title={titleFor(d,props.lang)} onClick={()=>props.onSelect(d.id)} style={{visibility:'hidden'}}><i/><span>{titleFor(d,props.lang)}</span></button>)}</div></div>
}
