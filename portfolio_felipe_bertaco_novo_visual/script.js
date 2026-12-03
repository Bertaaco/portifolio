const toggle=document.getElementById('menuToggle');
const nav=document.getElementById('navMenu');
toggle.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('#navMenu a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
async function loadRepos(){
 const grid=document.getElementById('repoGrid'),status=document.getElementById('repoStatus');
 try{
  const response=await fetch('https://api.github.com/users/Bertaaco/repos?sort=updated&per_page=8');
  if(!response.ok)throw new Error('GitHub indisponível');
  const repos=(await response.json()).filter(r=>!r.fork).slice(0,6);
  if(!repos.length)throw new Error('Sem repositórios públicos');
  status.textContent='Atualizados automaticamente pelo GitHub';
  grid.innerHTML=repos.map(r=>`<article class="repo-card"><h4><a href="${r.html_url}" target="_blank" rel="noopener">${safe(r.name)}</a></h4><p>${safe(r.description||'Repositório público no GitHub.')}</p><div class="repo-meta"><span>◈ ${safe(r.language||'Código')}</span><span>★ ${r.stargazers_count}</span><span>⑂ ${r.forks_count}</span></div></article>`).join('');
 }catch(e){status.textContent='Confira todos os projetos no GitHub';grid.innerHTML='<div class="repo-placeholder">Não foi possível carregar os repositórios agora. <a href="https://github.com/Bertaaco?tab=repositories" target="_blank" rel="noopener">Acesse todos pelo GitHub ↗</a></div>';}
}
function safe(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));}
loadRepos();
