import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
import { SUPABASE_URL, SUPABASE_ANON_KEY } from "./supabase-config.js";
const ready = SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("PASTE_") && !SUPABASE_ANON_KEY.includes("PASTE_");
const loginPanel=document.querySelector("#login-panel"), dashboard=document.querySelector("#dashboard");
const loginStatus=document.querySelector("#login-status"), adminStatus=document.querySelector("#admin-status"), pending=document.querySelector("#pending-list");
if(!ready){loginStatus.textContent="Database setup is not complete. Follow SUPABASE_SETUP.md before signing in.";}
else {
 const sb=createClient(SUPABASE_URL,SUPABASE_ANON_KEY);
 const loginForm=document.querySelector("#login-form");
 loginForm.addEventListener("submit",async e=>{e.preventDefault();const f=new FormData(loginForm);loginStatus.textContent="Signing in…";
  const {error}=await sb.auth.signInWithPassword({email:f.get("email"),password:f.get("password")});
  if(error){loginStatus.textContent="Sign-in failed. Check your email/password and confirm your account has admin access.";return;}
  loginStatus.textContent="";await showDashboard();
 });
 async function showDashboard(){
  const {data:{session}}=await sb.auth.getSession();
  if(!session){loginPanel.hidden=false;dashboard.hidden=true;return;}
  loginPanel.hidden=true;dashboard.hidden=false;await loadPending();
 }
 async function loadPending(){
  adminStatus.textContent="Loading pending reviews…";pending.replaceChildren();
  const {data,error}=await sb.from("customer_reviews").select("id,customer_name,rating,review_text,created_at").eq("status","pending").order("created_at",{ascending:true});
  if(error){adminStatus.textContent="Could not load reviews. Check that your account is listed as an administrator in Supabase.";return;}
  adminStatus.textContent=data.length?`${data.length} review(s) waiting for approval.`:"No pending reviews.";
  data.forEach(item=>{
   const card=document.createElement("article");card.className="pending-review";
   const title=document.createElement("h3");title.textContent=`${item.customer_name} · ${"★".repeat(item.rating)}${"☆".repeat(5-item.rating)}`;
   const comment=document.createElement("p");comment.textContent=item.review_text;
   const date=document.createElement("small");date.textContent=new Date(item.created_at).toLocaleString();
   const actions=document.createElement("div");actions.className="admin-actions";
   const approve=document.createElement("button");approve.className="approve";approve.textContent="Approve";
   const reject=document.createElement("button");reject.className="reject";reject.textContent="Reject";
   approve.addEventListener("click",()=>moderate(item.id,"approved"));
   reject.addEventListener("click",()=>moderate(item.id,"rejected"));
   actions.append(approve,reject);card.append(title,comment,date,actions);pending.append(card);
  });
 }
 async function moderate(id,status){
  const {error}=await sb.from("customer_reviews").update({status}).eq("id",id);
  if(error){adminStatus.textContent="That action was not saved. Please try again.";return;}
  await loadPending();
 }
 document.querySelector("#signout").addEventListener("click",async()=>{await sb.auth.signOut();await showDashboard();});
 showDashboard();
}
