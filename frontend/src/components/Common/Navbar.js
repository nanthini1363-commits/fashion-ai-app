// ═══ NAVBAR ══════════════════════════════════════════════════════════════════
// File: src/components/Common/Navbar.js
import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { LogOut, Menu, X, User, Zap } from "lucide-react";

const NAV = [
  {to:"/dashboard",label:"Dashboard"},
  {to:"/skin-tone",label:"Skin Tone"},
  {to:"/body-type",label:"Body Type"},
  {to:"/styling",label:"Styling"},
  {to:"/history",label:"History"},
];

export function Navbar() {
  const {user,logout,isAdmin}=useAuth();
  const loc=useLocation(),nav=useNavigate();
  const [mob,setMob]=useState(false);
  const [sc,setSc]=useState(false);
  useEffect(()=>{const h=()=>setSc(window.scrollY>20);window.addEventListener("scroll",h);return()=>window.removeEventListener("scroll",h);},[]);
  return (
    <nav style={{position:"sticky",top:0,zIndex:100,
      background:sc?"rgba(255,255,255,0.9)":"rgba(255,255,255,0.75)",
      backdropFilter:"blur(24px)",WebkitBackdropFilter:"blur(24px)",
      borderBottom:"1px solid rgba(168,85,247,0.12)",
      boxShadow:sc?"0 4px 20px rgba(147,51,234,0.07)":"none",
      transition:"all 0.3s ease"}}>
      <div className="container" style={{display:"flex",alignItems:"center",justifyContent:"space-between",height:64}}>
        <Link to="/dashboard" style={{display:"flex",alignItems:"center",gap:10,textDecoration:"none"}}>
          <div style={{width:34,height:34,borderRadius:10,
            background:"linear-gradient(135deg,var(--p400),var(--p700))",
            display:"flex",alignItems:"center",justifyContent:"center",
            boxShadow:"0 4px 12px rgba(147,51,234,0.35)"}}>
            <Zap size={18} color="#fff"/>
          </div>
          <span style={{fontFamily:"var(--fh)",fontSize:"1.35rem",
            background:"linear-gradient(135deg,var(--p700),var(--p400))",
            backgroundClip:"text",WebkitBackgroundClip:"text",
            WebkitTextFillColor:"transparent",fontWeight:700}}>
            Fashion<em>AI</em>
          </span>
        </Link>
        <div style={{display:"flex",alignItems:"center",gap:2}} className="desk-nav">
          {[...NAV,...(isAdmin?[{to:"/admin",label:"Admin"}]:[])].map(it=>{
            const a=loc.pathname===it.to;
            return <Link key={it.to} to={it.to} style={{
              padding:"7px 15px",borderRadius:"var(--r-full)",fontSize:"0.86rem",
              fontWeight:a?600:500,color:a?"var(--p700)":"var(--txt2)",
              background:a?"linear-gradient(135deg,var(--p100),var(--p200))":"transparent",
              border:a?"1px solid var(--p300)":"1px solid transparent",
              transition:"all var(--tr)",textDecoration:"none"}}>
              {it.label}
            </Link>;
          })}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:10}}>
          <div style={{display:"flex",alignItems:"center",gap:8,padding:"5px 13px 5px 7px",
            borderRadius:"var(--r-full)",border:"1px solid var(--bdr)",background:"var(--p50)"}}>
            <div style={{width:27,height:27,borderRadius:"50%",
              background:"linear-gradient(135deg,var(--p400),var(--p600))",
              display:"flex",alignItems:"center",justifyContent:"center"}}>
              <User size={13} color="#fff"/>
            </div>
            <span style={{fontSize:"0.82rem",color:"var(--txt2)",fontWeight:500}}>
              {user?.name?.split(" ")[0]}
            </span>
          </div>
          <button onClick={()=>{logout();nav("/login");}} className="btn btn-ghost btn-sm" style={{padding:"8px 12px"}}>
            <LogOut size={14}/>
          </button>
          <button id="mob-btn" onClick={()=>setMob(!mob)} className="btn btn-ghost btn-sm"
            style={{padding:"8px 12px",display:"none"}}>
            {mob?<X size={18}/>:<Menu size={18}/>}
          </button>
        </div>
      </div>
      {mob&&<div style={{background:"rgba(255,255,255,0.96)",borderTop:"1px solid var(--bdr)",padding:"10px 20px 20px"}}>
        {[...NAV,...(isAdmin?[{to:"/admin",label:"Admin"}]:[])].map(it=>(
          <Link key={it.to} to={it.to} onClick={()=>setMob(false)} style={{
            display:"block",padding:"12px 0",borderBottom:"1px solid var(--bdr)",
            fontSize:"0.94rem",color:loc.pathname===it.to?"var(--p700)":"var(--txt2)",
            fontWeight:loc.pathname===it.to?600:400,textDecoration:"none"}}>
            {it.label}
          </Link>
        ))}
      </div>}
      <style>{`@media(max-width:768px){.desk-nav{display:none!important}#mob-btn{display:flex!important}}`}</style>
    </nav>
  );
}
export default Navbar;
