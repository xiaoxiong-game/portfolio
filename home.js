(() => {
  const href = game => `game.html?id=${encodeURIComponent(game.id)}`;
  const books = publicGames.filter(game => game.desk && live(game)).sort((a,b) => a.desk-b.desk);
  for (const [index, game] of books.slice(0, 2).entries()) {
    const a = document.createElement('a');
    a.className = 'desk-book ' + (index ? 'right' : 'left');
    a.href = href(game);
    const image = new Image();
    image.src = game.cover;
    image.alt = game.title;
    const cover = document.createElement('span');
    cover.append(image);
    const label = document.createElement('b');
    label.textContent = game.genre + '　→';
    a.append(cover, label);
    document.querySelector('.picks').append(a);
  }

  const lines = ['谁咬了我的饼干？','我嘴边有饼干屑？','……这个案子明天再查。'];
  const detective = document.querySelector('.detective');
  let line = 0;
  const speak = () => {
    line = (line+1) % lines.length;
    detective.dataset.line = line;
    document.querySelector('#line').textContent = lines[line];
    document.querySelector('.speech').setAttribute('aria-label',line===2?'再查一次':'继续饼干对话');
  };
  detective.querySelectorAll('button').forEach(button => button.onclick = speak);

  const row = document.querySelector('#games .row');
  const template = document.querySelector('#game-card');
  for (const game of publicGames.filter(game => game.card).slice(0,3)) {
    const props = game.card;
    const card = template.content.firstElementChild.cloneNode(true);
    card.href = href(game);
    card.dataset.id = game.id;
    card.style.setProperty('--x', `${props.x ?? 50}%`);
    card.style.setProperty('--y', `${props.y ?? 50}%`);
    card.style.setProperty('--accent', props.accent || '#475eae');
    card.querySelector('img').src = props.image || game.scene || game.cover;
    card.querySelector('.clue').textContent = props.hint || game.title;
    card.querySelector('.state').textContent = props.genre || game.genre;
    const title = card.querySelector('h3'), split = game.title.indexOf('：') + 1;
    if (split) {
      const prefix = document.createElement('span');
      prefix.textContent = game.title.slice(0,split);
      title.append(prefix);
    }
    title.append(game.title.slice(split));
    card.onpointerenter = e => { if (e.pointerType!=='touch') card.classList.add('on'); };
    card.onpointerleave = () => card.classList.remove('on');
    row.append(card);
  }
})();
