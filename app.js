const API_BASE = "https://dima-pay-api.dvoltty.workers.dev";
const modal = document.getElementById("apply-modal");
const openModal = () => { modal.classList.add("open"); modal.setAttribute("aria-hidden","false"); };
const closeModal = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden","true"); };
document.querySelectorAll("[data-open-apply]").forEach(b=>b.addEventListener("click",openModal));
document.getElementById("close-modal").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
document.getElementById("menu").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.getElementById("year").textContent=new Date().getFullYear();document.getElementById("menu").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.getElementById("copy-code").addEventListener("click",async()=>{const text=document.querySelector(".code-card code").innerText;try{await navigator.clipboard.writeText(text);document.getElementById("copy-code").textContent="COPIED";setTimeout(()=>document.getElementById("copy-code").textContent="COPY",1600);}catch{document.getElementById("copy-code").textContent="SELECT CODE";}});
document.getElementById("apply-form").addEventListener("submit",async e=>{
 e.preventDefault();const form=e.currentTarget;const status=document.getElementById("form-status");const data=Object.fromEntries(new FormData(form).entries());
 status.className="form-status";status.textContent="Submitting your application…";const button=form.querySelector("button");button.disabled=true;
 try{const response=await fetch(API_BASE+"/api/merchant/apply",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});const result=await response.json();if(!response.ok)throw new Error(result.error||"Unable to submit application.");status.textContent="Application received. Your reference is "+result.application_id+". Merchant access is subject to review.";form.reset();}
 catch(err){status.className="form-status error";status.textContent=err.message.includes("Failed to fetch")?"The application service is being connected. Please try again shortly or contact the DIMA PAY team.":err.message;}
 finally{button.disabled=false;}
});
