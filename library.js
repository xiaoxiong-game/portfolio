// 全站唯一公开资料。card 对象控制首页取景框，按数组先后最多取三部；desk 只给桌上两本已上线作品。
// 只放可以公开的信息。status: live 已上线，upcoming 开发中（详情页按钮显示「即将上线」，不能点）。
// play 与 links 合成详情页「游戏入口」（谜页集在前）；playinfo 可选，替换主图按钮旁默认的「价格 · 设备」小字。未公开资料不要放进网站目录。
const games = [
  {
    // 2026-12-21 谜页集上线（页面发布时间 2026-12-21）。千岛地址有了再加 links。
    id:'liuxing', status:'live', title:'冬夜流星', date:'2026.12.21', genre:'悬疑解谜',
    card:{image:'art/liuxing-card.webp', x:28.2, y:24.6, hint:'冬夜流星', accent:'#475eae'},
    cover:'art/liuxing.webp?v=1217', scene:'art/liuxing-wide.webp?v=1217',
    framing:'right', sceneAlt:'流星划过水库，夏语冰化作光点，陶雨隔着光望向他。',
    hook:'有些话，他一直没说出口。',
    story:['澜城入冬后的一个凌晨，研究生学长阿冰在水库坠水身亡。新闻说，他是夜钓时意外落水。','第二天下午，陶雨去阿冰的出租屋收拾遗物。她在群里说，阿冰的死也许不是意外，之后再没回过消息。','你是许禾，陶雨的室友。你告诉了辅导员，也报了警，得到的答复都是回去等消息。七个小时过去了，陶雨还是没有音讯，你等不下去了。'],
    device:'电脑浏览器、手机', endings:'三个', price:'免费',
    playinfo:'建议使用电脑浏览器体验',
    play:'https://miyeji.cn/games/dong-ye-liu-xing'
  },
  {
    id:'liulin', status:'live', title:'重勘：柳林雨夜旧案', date:'2026.11.15', genre:'卷宗调查',
    desk:1, card:{image:'art/liulin-card.webp', x:79, y:52, hint:'雨夜红伞', genre:'本格推理', accent:'#cc483c'},
    cover:'room-art/rain.webp', scene:'art/rain-wide.webp',
    hook:'许禾说要去档案室加班，然后就再没回来。',
    story:['2008 年，《澜城晚报》报道，柳林江堤连环命案的罪犯已经伏法。','十八年后，你是会计专业大三学生陶雨。室友许禾参与了市公安局的旧卷宗数字化项目。昨晚她说要去档案室加班，然后就再没回来。','她的电脑还在宿舍。你打开电脑，开始重新翻看那起已经结案的旧案。'],
    device:'建议用电脑', endings:'三个', price:'免费',
    play:'https://miyeji.cn/games/zhong-kan-liu-lin-yu-ye-jiu-an',
    links:[['千岛','https://qiandao.com/game-spu?id=1068569649362295608']]
  },
  {
    id:'hedeng', status:'live', title:'河灯秘事', date:'2026.10.29', genre:'民俗悬疑',
    desk:2, card:{image:'art/hedeng-card.webp', x:62, y:70, hint:'渡口河灯', accent:'#b55523'},
    cover:'room-art/river.webp', scene:'art/river-wide.webp',
    hook:'白鹭渡的老人说，七月里，莫在河边喊人的大名。',
    story:['你叫程溪，人在外地。二舅家的表妹许禾暑假回白鹭渡的奶奶家，帮着把族谱录进电脑。','八月二十五日夜里九点多，她出了门，再没回来。她的手机在渡口的台阶上被人找到。','你手里只有一部手机。那天晚上，许禾去了哪里？'],
    device:'手机、电脑', endings:'四种', price:'免费',
    play:'https://miyeji.cn/games/he-deng-mi-shi',
    links:[['千岛','https://qiandao.com/game-spu?id=1068570686596865546']]
  }
];
// 一篇内容可关联多部游戏。只添加已发布的内容；小说、宣传片见维护说明。
const extras = [
  {id:'bingfen', type:'comic', title:'冰粉要加红糖', issue:'01', games:['liulin'], pages:['0-1.webp','0-2.webp','0-3.webp','0-4.webp']},
  {id:'mingzi', type:'comic', title:'名字都带水', issue:'03', games:['liulin','hedeng'], pages:['1-1.webp','1-2.webp','1-3.webp','1-4.webp']},
  {id:'qiyue', type:'comic', title:'又一年七月半', issue:'06', games:['hedeng'], warning:'含《河灯秘事》剧透', pages:['2-1.webp','2-2.webp','2-3.webp','2-4.webp']}
];

// 未公开的资料不要写入这个文件；过滤只控制界面显示。
const live = game => game.status === 'live' && Boolean(game.play);
const publicGames = games.filter(game => live(game) || game.status === 'upcoming');
const publishedExtras = extras.filter(item => item.status !== 'draft' &&
  item.games.some(id => publicGames.some(game => game.id === id)));
