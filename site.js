// 站内导航、页尾与二维码交互只在这里维护。站内路径都相对于同一个站点。
(() => {
  const home = document.body.classList.contains('home');
  const front = home ? '' : 'full.html';
  document.querySelector('.site-header').innerHTML = `
    <a class="brand" href="${front}#top" aria-label="小熊饼干首页"><img src="room-art/mark.svg" alt="">小熊饼干</a>
    <nav aria-label="主导航">
      <a href="${front}#games">游戏库</a>
      <a href="${front}#theater">小剧场</a>
      <a href="#about">关于我</a>
    </nav>`;

  const account = '5290696522';
  const footer = document.querySelector('#about');
  footer.innerHTML = `
    <div class="author-wrap">
      <div class="author-main">
        <div class="bio">
          <img class="portrait" src="avatar.webp?v=study1217" alt="小熊饼干头像" width="88" height="88">
          <div><h2>小熊饼干</h2>
            <p>写悬疑故事的网页解谜游戏作者。<br>擅长制造不在场证明。<br>至于那块饼干，<span class="keep">我的律师建议我保持沉默。</span></p>
          </div>
        </div>
        <div class="social">
          <div><h3>欢迎来交推理作业</h3>
            <p>下个案子可能会在这儿透风喔。<br>平时也画点许禾她们的小日常，<span class="keep">本熊偶尔来翻供。</span></p>
            <div class="account"><em>小红书号</em><span>${account}</span>
              <button type="button" class="copy" aria-label="复制小红书号">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5Q15 3 12 3H6Q3 3 3 6V12Q3 15 5 15"/></svg><span aria-live="polite">复制</span>
              </button>
            </div>
          </div>
          <button class="qr" type="button" aria-label="放大小红书二维码" aria-haspopup="dialog"><img src="xhs.png?v=qr1217" alt="小红书二维码" width="112" height="112"></button>
        </div>
      </div>
      <div class="signoff"><span>© 小熊饼干</span>
        <svg class="tracks" aria-hidden="true" viewBox="0 0 178 45"><defs><g id="step"><ellipse rx="5.4" ry="6.3"/><circle cx="5.1" cy="-6.3" r="2.2"/><circle cx="8.6" cy="-2" r="2.2"/><circle cx="8.1" cy="3.6" r="2.2"/></g></defs><use href="#step" transform="translate(11,26) rotate(10)"/><use href="#step" transform="translate(46,16) rotate(-17)"/><use href="#step" transform="translate(82,29) rotate(8)"/><use href="#step" transform="translate(117,14) rotate(-14)"/><use href="#step" transform="translate(152,22) rotate(-27)"/></svg>
        <a href="#top">回到顶部 <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path d="M12 21V4m-7 7 7-7 7 7"/></svg></a>
      </div>
    </div>
    <dialog class="codebox" aria-label="小红书二维码"><button type="button" class="closecode" aria-label="关闭">×</button><h3>小熊饼干</h3><img src="xhs.png?v=qr1217" alt="小红书二维码大图"><p>小红书号：${account}</p></dialog>`;

  const box = footer.querySelector('.codebox');
  footer.querySelector('.qr').onclick = () => box.showModal();
  footer.querySelector('.closecode').onclick = () => box.close();
  box.addEventListener('click', event => { if (event.target === box) box.close(); });
  const copy = footer.querySelector('.copy');
  const message = copy.querySelector('span');
  let reset;
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(account);
      message.textContent = '已复制';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(footer.querySelector('.account > span'));
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      message.textContent = '请手动复制';
    }
    clearTimeout(reset);
    reset = setTimeout(() => { message.textContent = '复制'; }, 3000);
  };
})();
