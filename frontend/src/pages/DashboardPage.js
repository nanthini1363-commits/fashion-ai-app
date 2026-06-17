import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Common/Navbar";
import { ArrowRight, Sparkles, Zap } from "lucide-react";

const CARDS = [
  {to:"/skin-tone",emoji:"🎨",title:"Skin Tone Detection",sub:"AI Color Analysis",
   desc:"Upload your photo — AI detects your exact skin tone and builds your personal color palette.",
   tags:["OpenCV AI","7 Tone Types","Color Theory"],
   grad:"linear-gradient(135deg,#fdf4ff,#fae8ff)",bdr:"rgba(192,132,252,0.3)",acc:"var(--p500)",d:0},
  {to:"/body-type",emoji:"📐",title:"Body Type Analysis",sub:"Shape Intelligence",
   desc:"Full-body photo → AI measures your proportions and recommends the most flattering silhouettes.",
   tags:["GrabCut AI","10 Body Types","Style Guide"],
   grad:"linear-gradient(135deg,#f0f9ff,#e0f2fe)",bdr:"rgba(99,179,237,0.3)",acc:"#3b82f6",d:0.1},
  {to:"/styling",emoji:"✨",title:"Personal Styling",sub:"Complete AI Stylist",
   desc:"Skin tone + Body type + Occasion = Your perfect outfit with Indian & Korean style options.",
   tags:["Occasion-Based","Shop Links","2026 Trends"],
   grad:"linear-gradient(135deg,#fff7ed,#ffedd5)",bdr:"rgba(251,146,60,0.3)",acc:"#f97316",d:0.2},
];

const FEATS = [
  {e:"🇮🇳",l:"Indian Ethnic",d:"Saree, Lehenga, Kurta, Sherwani"},
  {e:"🌍",l:"Western & Korean",d:"Y2K, Streetwear, K-Fashion, 2026"},
  {e:"🛍️",l:"Shop Instantly",d:"Myntra, Amazon, Flipkart, Ajio"},
  {e:"💰",l:"Price Compare",d:"Best deals across 5 platforms"},
];

const STEPS = [
  {n:"01",e:"🎨",t:"Analyze Skin Tone"},
  {n:"02",e:"📐",t:"Detect Body Type"},
  {n:"03",e:"✨",t:"Get Outfits"},
  {n:"04",e:"🛍️",t:"Shop Online"},
];

export default function DashboardPage() {
  const {user}=useAuth();
  const navigate=useNavigate();
  const [vis,setVis]=useState(false);
  useEffect(()=>{setTimeout(()=>setVis(true),80);},[]);
  const hr=new Date().getHours();
  const greet=hr<12?"Good Morning ☀️":hr<17?"Good Afternoon 🌤️":"Good Evening 🌙";

  return (
    <div className="page-wrapper">
      <Navbar/>

      {/* Hero */}
      <div style={{
        background:"linear-gradient(135deg,var(--p50) 0%,var(--p100) 50%,rgba(240,171,252,0.15) 100%)",
        borderBottom:"1px solid rgba(168,85,247,0.12)",
        padding:"56px 0 48px",position:"relative",overflow:"hidden",
      }}>
        <div style={{position:"absolute",right:-80,top:-80,width:450,height:450,borderRadius:"50%",
          background:"radial-gradient(circle,rgba(192,132,252,0.18),transparent 70%)",pointerEvents:"none"}}/>
        <div style={{position:"absolute",left:-60,bottom:-60,width:380,height:380,borderRadius:"50%",
          background:"radial-gradient(circle,rgba(240,171,252,0.13),transparent 70%)",pointerEvents:"none"}}/>
        <div className="container">
          <div style={{opacity:vis?1:0,transform:vis?"none":"translateY(18px)",transition:"all 0.6s ease"}}>
            <div style={{display:"inline-flex",alignItems:"center",gap:7,padding:"5px 14px",
              borderRadius:20,background:"rgba(168,85,247,0.1)",
              border:"1px solid rgba(168,85,247,0.2)",marginBottom:14}}>
              <Sparkles size={13} color="var(--p600)"/>
              <span style={{fontSize:"0.76rem",color:"var(--p700)",fontWeight:700,letterSpacing:"0.04em"}}>
                {greet}, {user?.name?.split(" ")[0]} ✨
              </span>
            </div>
            <h1 style={{
              background:"linear-gradient(135deg,var(--p800),var(--p500),#f0abfc)",
              backgroundClip:"text",WebkitBackgroundClip:"text",
              WebkitTextFillColor:"transparent",backgroundSize:"200% auto",
              animation:"grad 5s ease infinite",marginBottom:14,
            }}>
              Your AI Fashion Advisor
            </h1>
            <p style={{maxWidth:500,fontSize:"1rem",marginBottom:30}}>
              Personalized outfit recommendations based on your skin tone, body type, and occasion — with live shopping links.
            </p>
            <div style={{display:"flex",flexWrap:"wrap",gap:9}}>
              {FEATS.map((f,i)=>(
                <div key={i} style={{
                  display:"flex",alignItems:"center",gap:7,padding:"8px 15px",
                  borderRadius:20,background:"rgba(255,255,255,0.7)",
                  border:"1px solid rgba(168,85,247,0.15)",backdropFilter:"blur(8px)",
                  opacity:vis?1:0,transform:vis?"none":"translateY(10px)",
                  transition:`all 0.5s ease ${0.1+i*0.08}s`,
                }}>
                  <span style={{fontSize:"0.95rem"}}>{f.e}</span>
                  <div>
                    <p style={{fontSize:"0.72rem",fontWeight:700,color:"var(--p700)",margin:0,lineHeight:1.2}}>{f.l}</p>
                    <p style={{fontSize:"0.62rem",color:"var(--txt3)",margin:0}}>{f.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container page-content">
        <p className="eyebrow" style={{marginBottom:6}}>Choose a Service</p>
        <h2 style={{marginBottom:28}}>What would you like to discover?</h2>

        {/* Service cards */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))",gap:22,marginBottom:56}}>
          {CARDS.map((c,i)=>(
            <div key={c.to} onClick={()=>navigate(c.to)}
              style={{
                background:c.grad,border:`1.5px solid ${c.bdr}`,
                borderRadius:22,padding:26,cursor:"pointer",
                position:"relative",overflow:"hidden",
                opacity:vis?1:0,transform:vis?"none":"translateY(20px)",
                transition:`all 0.55s cubic-bezier(0.34,1.56,0.64,1) ${c.d}s`,
              }}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-6px) scale(1.01)";e.currentTarget.style.boxShadow=`0 20px 50px rgba(147,51,234,0.16)`;e.currentTarget.style.borderColor=c.acc;}}
              onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.boxShadow="none";e.currentTarget.style.borderColor=c.bdr;}}>
              <div style={{position:"absolute",top:-40,right:-40,width:160,height:160,borderRadius:"50%",
                background:`radial-gradient(circle,${c.acc}14,transparent 70%)`,pointerEvents:"none"}}/>
              <div style={{fontSize:"2rem",marginBottom:16,width:56,height:56,borderRadius:16,
                background:"rgba(255,255,255,0.7)",display:"flex",alignItems:"center",
                justifyContent:"center",boxShadow:`0 4px 14px ${c.bdr}`,backdropFilter:"blur(8px)"}}>
                {c.emoji}
              </div>
              <p style={{fontSize:"0.65rem",fontWeight:700,letterSpacing:"0.1em",textTransform:"uppercase",color:c.acc,marginBottom:3}}>{c.sub}</p>
              <h3 style={{fontSize:"1.2rem",marginBottom:9,color:"var(--txt)"}}>{c.title}</h3>
              <p style={{fontSize:"0.86rem",lineHeight:1.65,marginBottom:18,color:"var(--txt2)"}}>{c.desc}</p>
              <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:20}}>
                {c.tags.map(t=><span key={t} style={{padding:"3px 9px",borderRadius:20,
                  background:"rgba(255,255,255,0.6)",border:`1px solid ${c.bdr}`,
                  fontSize:"0.68rem",color:c.acc,fontWeight:600}}>{t}</span>)}
              </div>
              <div style={{display:"flex",alignItems:"center",gap:6,color:c.acc,fontSize:"0.86rem",fontWeight:600}}>
                Get Started <ArrowRight size={14}/>
              </div>
            </div>
          ))}
        </div>

        {/* Steps */}
        <div style={{
          background:"linear-gradient(135deg,var(--p50),var(--p100))",
          border:"1px solid var(--p200)",borderRadius:22,padding:"30px 34px",
          display:"flex",flexWrap:"wrap",gap:28,alignItems:"center",
        }}>
          <div>
            <p className="eyebrow">How It Works</p>
            <h3 style={{color:"var(--txt)"}}>Four steps to your look</h3>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:20,flex:1}}>
            {STEPS.map((s,i)=>(
              <div key={s.n} style={{display:"flex",alignItems:"center",gap:10}}>
                <div style={{width:38,height:38,borderRadius:11,
                  background:"rgba(255,255,255,0.7)",display:"flex",alignItems:"center",
                  justifyContent:"center",fontSize:"1.1rem",border:"1px solid var(--p200)"}}>
                  {s.e}
                </div>
                <div>
                  <p style={{fontSize:"0.62rem",color:"var(--p500)",fontWeight:700,
                    textTransform:"uppercase",letterSpacing:"0.08em",margin:0}}>Step {s.n}</p>
                  <p style={{fontSize:"0.86rem",fontWeight:600,color:"var(--txt)",margin:0}}>{s.t}</p>
                </div>
                {i<STEPS.length-1 && <ArrowRight size={14} color="var(--txt4)" style={{marginLeft:4}}/>}
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes grad{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}`}</style>
    </div>
  );
}
