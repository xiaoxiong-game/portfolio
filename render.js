// 只渲染本期的详情页和阅读页。主导航、二维码及作者信息由 site.js 统一渲染。
(() => {
  const main = document.querySelector('main');
  const id = new URLSearchParams(location.search).get('id');
  const text = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  }[c]));
  const url = (type, key) => `${type}.html?id=${encodeURIComponent(key)}`;
  const arrow = '<svg class="arrow" viewBox="0 0 32 32" aria-hidden="true"><path d="M3 16H28M17 5l11 11-11 11" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
  const external = (label, href, cls='') => `<a href="${text(href)}" target="_blank" rel="noopener" class="${cls}">${text(label)} ↗</a>`;
  const kinds = {comic:'小剧场', novel:'小说', video:'宣传片'};

  function missing() {
    document.title = '未找到 · 小熊饼干';
    main.innerHTML = '<div class="missing"><h1>没有找到这篇内容</h1><a href="full.html#games">← 返回首页作品区</a></div>';
  }

  function itemLink(item, n) {
    const warning = item.warning ? `<small>${text(item.warning)}</small>` : '';
    return `<a class="entry" href="${url('read',item.id)}"><i>${text(item.issue || String(n+1).padStart(2,'0'))}</i><span>${text(item.title)}${warning}</span>${arrow}</a>`;
  }
  function linked(game) {
    return Object.entries(kinds).map(([type,label]) => {
      const items = publishedExtras.filter(x => x.type === type && x.games.includes(game.id));
      return items.length ? `<section class="related"><h2>${label}</h2><div>${items.map(itemLink).join('')}</div></section>` : '';
    }).join('');
  }

  function gamePage() {
    const g = publicGames.find(g => g.id === id);
    if (!g) return missing();
    document.title = g.title + ' · 小熊饼干';
    const other = publicGames[(publicGames.indexOf(g)+1) % publicGames.length];
    const framing = g.framing ? ` data-framing="${text(g.framing)}"` : '';
    const action = live(g) ? external('开始游戏',g.play,'primary') : '<button type="button" class="primary soon" disabled>即将上线</button>';
    const facts = [['设备',g.device],['结局',g.endings],['价格',g.price]].filter(([,value]) => value);
    // 游戏入口：谜页集（play）在前，其余平台按 links 顺序，有几个放几个；未上线不显示。
    const entries = [...(g.play ? [['谜页集',g.play]] : []), ...(g.links || [])];
    const otherLinks = live(g) && entries.length ? `<div><span>游戏入口</span><b>${entries.map(([name,href]) => external(name,href)).join('　')}</b></div>` : '';
    const when = live(g) ? g.date : g.release;  // 没有日期就只显示题材，不补「开发中」
    main.innerHTML = `<div class="feature"${framing}>
      <img src="${text(g.scene||g.cover)}" alt="${text(g.sceneAlt)}" fetchpriority="high">
      <div class="inset"><div>
        <span>${text(g.genre)}${when ? `　 /　 ${text(when)}` : ''}</span>
        <h1>${text(g.title)}</h1><p>${text(g.hook)}</p>
        ${action}<span class="playinfo">${text(g.playinfo || [g.price,g.device].filter(Boolean).join(' · '))}</span>
      </div></div>
    </div>
    <div class="inset">
      <section class="synopsis">
        <div><h2>故事</h2>${(g.story||[]).map(s=>`<p>${text(s)}</p>`).join('')}</div>
        <aside>${facts.map(([k,v])=>`<div><span>${k}</span><b>${text(v)}</b></div>`).join('')}${otherLinks}</aside>
      </section>
      ${linked(g)}
      ${publicGames.length>1 ? `<a class="next" href="${url('game',other.id)}"><span>下一部作品</span> ${text(other.title)} ${arrow}</a>` : ''}
    </div>`;
  }

  function readPage() {
    const item = publishedExtras.find(x => x.id===id);
    if (!item) return missing();
    document.title = item.title + ' · 小熊饼干';
    const related = publicGames.filter(g => item.games.includes(g.id));
    const back = item.type==='comic'
      ? `<a href="full.html?episode=${encodeURIComponent(item.id)}#theater">← 返回小剧场</a>`
      : `<a href="${related.length?url('game',related[0].id):'full.html#games'}">← 返回作品</a>`;
    const series = publishedExtras.filter(x => x.type===item.type && (item.type==='comic' || x.games.some(k => item.games.includes(k))));
    const i=series.indexOf(item), unit=item.type==='novel'?'章':item.type==='video'?'支':'集';
    function jump(n) {
      const x=series[i+n];
      return x ? `<a href="${url('read',x.id)}">${n<0?'← 上':'下'}一${unit} · ${text(x.title)}${n>0?' →':''}</a>` : '<span></span>';
    }
    main.innerHTML = `<div class="reading">${back}<h1>${text(item.title)}</h1><div id="content"></div>
      ${series.length>1?`<div class="endlinks">${jump(-1)}${jump(1)}</div>`:''}
      <nav class="sources" aria-label="关联游戏">${related.map(g=>`<a href="${url('game',g.id)}">《${text(g.title)}》${arrow}</a>`).join('')}</nav></div>`;
    const box=document.querySelector('#content');
    function render() {
      if (item.type==='novel') box.innerHTML=item.paragraphs.map(p=>`<p>${text(p)}</p>`).join('');
      else if (item.type==='video') box.innerHTML=`<video controls playsinline preload="metadata" ${item.poster?`poster="${text(item.poster)}"`:''} src="${text(item.src)}"></video>`;
      else if (item.type==='comic') box.innerHTML=item.pages.map((src,j)=>`<figure id="panel${j+1}"><img src="${text(src)}" alt="${text(item.title)} 第${j+1}格" loading="lazy"></figure>`).join('');
      else if (item.href) box.innerHTML=external('前往阅读',item.href);
      if (/^#panel\d+$/.test(location.hash)) document.getElementById(location.hash.slice(1))?.scrollIntoView();
    }
    if (item.warning) {
      box.innerHTML=`<p>${text(item.warning)}</p><button type="button" class="primary">继续阅读 →</button>`;
      box.querySelector('button').onclick=render;
    } else render();
  }
  if (document.body.classList.contains('detail')) gamePage();
  else readPage();
})();
