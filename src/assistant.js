const el=id=>document.getElementById(id);
let messages=[],pending=false;
function toggle(open){el('assistantPanel').hidden=!open;el('assistantToggle').setAttribute('aria-expanded',String(open));if(open)el('assistantInput').focus();else el('assistantToggle').focus();}
el('assistantToggle').onclick=()=>toggle(el('assistantPanel').hidden);
el('assistantClose').onclick=()=>toggle(false);
el('assistantPanel').addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false);});
function bubble(text,role='assistant'){
 const p=document.createElement('p');p.className='assistant-bubble '+role;p.textContent=text;el('assistantMessages').append(p);p.scrollIntoView({block:'nearest'});return p;
}
async function ask(){
 if(pending||!el('assistantInput').reportValidity())return;
 const question=el('assistantInput').value.trim();if(!question)return;
 pending=true;el('assistantSend').disabled=true;el('assistantInput').value='';
 bubble(question,'user');const waiting=bubble('Checking your question…');el('assistantMessages').setAttribute('aria-busy','true');
 const next=[...messages,{role:'user',content:question}].slice(-11);
 try{
  const response=await fetch('/api/assistant',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:next}),signal:AbortSignal.timeout(50000)});
  const data=await response.json();if(!response.ok)throw new Error(data.error||'Please try again.');
  waiting.textContent=data.answer;
  if(data.sources?.length){const list=document.createElement('span');list.className='assistant-sources';list.append('Sources: ');data.sources.forEach((s,i)=>{if(!s.url.startsWith('https://'))return;const a=document.createElement('a');a.href=s.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=`[${i+1}] ${s.title}`;list.append(a);});waiting.append(list);}
  messages=[...next,{role:'assistant',content:data.answer.slice(0,2000)}].slice(-10);
 }catch(e){waiting.textContent=e.name==='TimeoutError'?'This is taking longer than expected. Try again or contact the restaurant on WhatsApp.':e.message;}
 finally{pending=false;el('assistantSend').disabled=false;el('assistantMessages').setAttribute('aria-busy','false');el('assistantInput').focus();waiting.scrollIntoView({block:'nearest'});}
}
el('assistantForm').onsubmit=e=>{e.preventDefault();ask();};
document.querySelectorAll('.assistant-suggestions button').forEach(b=>b.onclick=()=>{if(pending)return;el('assistantInput').value=b.textContent;ask();});
