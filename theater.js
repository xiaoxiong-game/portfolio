// 首页小剧场：内页的「返回小剧场」可以带 episode，剧透保护不因直达而跳过。
(() => {
  const theater = document.querySelector('#theater');
  const series = publishedExtras.filter(x => x.type==='comic' && x.pages?.length);
  if (!series.length) { theater.hidden = true; return; }
  const $ = sel => theater.querySelector(sel);
  const esc = value => String(value).replace(/[&<>"']/g, c=>({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
  const arrow = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 12H20M13 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const narrow = matchMedia('(max-width:620px)');
  const step = () => narrow.matches ? 1 : 2;
  const unlocked = new Set();
  const requested = new URLSearchParams(location.search).get('episode');
  let current = Math.max(0,series.findIndex(c=>c.id===requested)), first = 0;
  theater.innerHTML = `
    <div class="theater-body">
      <div class="contents"><h2>小剧场</h2><p class="tagline">案子先放一放，许禾她们吃冰粉去了。</p><div class="episodes"></div></div>
      <div class="preview">
        <div class="book" aria-live="polite"></div>
        <div class="controls">
          <button class="prev" aria-label="上一页">${arrow}</button><span class="position"></span>
          <button class="next" aria-label="下一页">${arrow}</button>
          <button class="enlarge"><svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 8V3h5M12 3h5v5M17 12v5h-5M8 17H3v-5"/></svg>展开阅读</button>
        </div>
      </div>
    </div>
    <dialog class="viewer" aria-label="漫画阅读"><button class="close" aria-label="关闭">×</button><h3></h3><div class="panels"></div><button class="done">读完了，返回目录</button></dialog>`;

  function list() {
    const order = series.slice(0,3).map((_,i)=>i);
    if (!order.includes(current)) order[2]=current;
    $('.episodes').innerHTML = order.map(i=>{
      const c=series[i];
      return `<button type="button" class="episode" data-num="${i}" data-id="${esc(c.id)}" aria-pressed="${current===i}"><span class="num">第 ${esc(c.issue)} 集</span><strong>${esc(c.title)}</strong>${c.warning?'<span class="spoiler">含剧透</span>':''}<span class="chev">${arrow}</span></button>`;
    }).join('');
  }
  function draw() {
    const c = series[current], locked = !!c.warning && !unlocked.has(c.id), len = c.pages.length;
    $('.book').classList.toggle('locked',locked);
    $('.controls').style.visibility=locked?'hidden':'visible';
    if (locked) {
      $('.book').innerHTML=`<div class="caution"><b>${esc(c.warning)}</b><button class="unlock">继续阅读 ${arrow}</button></div>`;
      return;
    }
    $('.book').innerHTML = Array.from({length:step()},(_,i)=>{
      const img=c.pages[first+i];
      return img ? `<button class="leaf" aria-label="放大第 ${first+i+1} 格"><img src="${esc(img)}" alt="${esc(c.title)}，第 ${first+i+1} 格"></button>` : '<div class="leaf"></div>';
    }).join('');
    $('.position').textContent=(step()===1 || first+1===len ? first+1 : `${first+1}–${Math.min(first+2,len)}`)+' / '+len;
    $('.prev').disabled=!first;
    $('.next').disabled=first+step()>=len;
  }
  function flip(dir) {
    const f=first+dir*step();
    if (f>=0 && f<series[current].pages.length && !$('.book').classList.contains('locked')) {first=f;draw();}
  }
  function read() {
    if ($('.book').classList.contains('locked')) return;
    const c=series[current];
    $('.viewer h3').textContent=c.title;
    $('.panels').innerHTML=c.pages.map((p,i)=>`<img src="${esc(p)}" alt="第 ${i+1} 格" width="1000" height="1197">`).join('');
    $('.viewer').showModal();
    $('.viewer').scrollTop=first>0?$('.panels').children[first].offsetTop-58:0;
  }
  $('.prev').onclick=()=>flip(-1);
  $('.next').onclick=()=>flip(1);
  theater.addEventListener('click',e=>{
    const b=e.target.closest('button');
    if (e.target.matches('dialog')) e.target.close();
    if (!b) return;
    if (b.matches('.close,.done')) b.closest('dialog').close();
    if (b.matches('.episode')) {
      current=Number(b.dataset.num);first=0;list();draw();
      $('.episodes [aria-pressed=true]').focus({preventScroll:true});
    }
    if (b.matches('.unlock')) {unlocked.add(series[current].id);draw();}
    if (b.matches('.leaf,.enlarge')) read();
  });
  let touch;
  $('.book').ontouchstart=e=>{touch=e.touches[0]};
  $('.book').ontouchend=e=>{
    const end=e.changedTouches[0];
    if(touch && Math.abs(touch.clientX-end.clientX)>Math.max(40,Math.abs(touch.clientY-end.clientY))) flip(touch.clientX>end.clientX?1:-1);
  };
  theater.onkeydown=e=>{if($('dialog[open]'))return;if(e.key==='ArrowLeft')flip(-1);if(e.key==='ArrowRight')flip(1)};
  narrow.onchange=()=>{first-=first%step();draw()};
  list();draw();
})();
