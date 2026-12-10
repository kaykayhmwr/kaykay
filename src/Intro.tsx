import {useEffect,useState} from 'react';
import './intro.css';
export const introConfig = {
  name: 'NGUYEN HO VINH HIEN', nickname: 'KAYKAY',
  portrait: 'portrait.jpg', durations: [260,180,180,200,650,550],
  counterStart: 959, counterEnd: 99999999,
};
export function formatCounter(value:number){return String(Math.floor(value)).padStart(8,'0').match(/.{2}/g)!.join(':');}
export default function Intro({onFinish}:{onFinish:()=>void}){
 const [elapsed,setElapsed]=useState(0);
 const total=introConfig.durations.reduce((a,b)=>a+b,0);
 useEffect(()=>{let id=0; const start=performance.now();const tick=(now:number)=>{const t=now-start;if(t>=total){onFinish();return;}setElapsed(t);id=requestAnimationFrame(tick);};id=requestAnimationFrame(tick);return()=>cancelAnimationFrame(id);},[onFinish,total]);
 let scene=0, offset=0;while(scene<5 && elapsed>=offset+introConfig.durations[scene]){offset+=introConfig.durations[scene];scene++;}
 const progress=Math.min(1,(elapsed-offset)/Math.max(1,introConfig.durations[4]-100));
 const count=scene===4?formatCounter(introConfig.counterStart+(introConfig.counterEnd-introConfig.counterStart)*Math.max(0,progress)):'';
 return <div className={`intro-sequence scene-${scene}`}>
 {scene===0&&<div className="opening-name">{introConfig.name}</div>}
 {scene===1&&<div className="nickname">{introConfig.nickname}</div>}
 {scene===2&&<div className="repeat-name">{Array.from({length:5},(_,i)=><div key={i}>{introConfig.nickname}</div>)}</div>}
 {scene===3&&<div className="zoom-name">{Array.from({length:5},(_,i)=><div key={i}>{introConfig.nickname} {introConfig.nickname}</div>)}</div>}
 {scene===4&&<div className="counter" aria-hidden="true">{count}</div>}
 {scene===5&&<><img className="reveal-photo" src={`${import.meta.env.BASE_URL}images/${introConfig.portrait}`} alt=""/><div className="reveal-tint"/><div className="reveal-grain"/><div className="outline-name">{introConfig.name}</div></>}
 </div>;
}
