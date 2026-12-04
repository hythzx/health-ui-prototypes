'use strict';
// Approved artwork is checked into Git, referenced directly and never re-encoded.
window.HealthAssets=(()=>{
  const references=Object.freeze({
    overview:{title:'整体设计总览',path:'docs/reference/00-overview.png'},
    profile:{title:'个人健康档案',path:'docs/reference/01-health-profile.png'},
    data:{title:'健康数据与饮食运动',path:'docs/reference/02-health-data.png'},
    glucose:{title:'血糖管理',path:'docs/reference/03-glucose-management.png'},
    bodyfat:{title:'体脂管理',path:'docs/reference/04-bodyfat-management.png'}
  });
  function sync(page){
    const ref=references[page];if(!ref)return;
    const img=document.querySelector('#reference-image'),link=document.querySelector('#reference-link'),error=document.querySelector('#reference-error');
    if(!img||!link||!error)return;
    if(img.getAttribute('src')===ref.path)return;
    error.hidden=true;img.hidden=false;img.alt=ref.title+' · 已确认的设计原图';
    img.onload=()=>{img.hidden=false;error.hidden=true};
    img.onerror=()=>{img.hidden=true;error.hidden=false};
    img.src=ref.path;link.href=ref.path;
  }
  function gallery(){
    let d=document.querySelector('#reference-dialog');
    if(!d){
      d=document.createElement('dialog');d.id='reference-dialog';d.className='reference-dialog';
      d.innerHTML='<div class="dialog-title"><h2>已确认的原型设计</h2><button type="button" aria-label="关闭">×</button></div><p class="muted">直接展示仓库中的原始 PNG，点击图片查看原始尺寸。</p><div class="reference-grid">'+Object.values(references).map(r=>'<figure><figcaption>'+r.title+'</figcaption><a href="'+r.path+'" target="_blank" rel="noopener"><img src="'+r.path+'" alt="'+r.title+'" loading="lazy" decoding="async"></a></figure>').join('')+'</div>';
      document.body.append(d);d.querySelector('.dialog-title button').onclick=()=>d.close();
    }
    if(!d.open)d.showModal();
  }
  return {references,sync,gallery};
})();