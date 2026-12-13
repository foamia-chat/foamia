/* 静的ページ共通: 読み進みバー / 目次の現在地 / 上へ戻る / 関連ページ */
(() => {
  const make = (tag, props) => Object.assign(document.createElement(tag), props);
  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const bar = make('div', { id: 'px-progress' });
  const top = make('button', { id: 'px-top', type: 'button', innerHTML: svg('m6 14 6-6 6 6'), onclick: () => scrollTo({ top: 0, behavior: 'smooth' }) });
  top.setAttribute('aria-label', 'ページの上へ');
  document.body.append(bar, top);

  const links = [...document.querySelectorAll('.page-toc a')];
  const heads = links.map(a => document.getElementById(a.hash.slice(1)));
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
    top.hidden = scrollY < 500;
    let now = -1;
    heads.forEach((h, i) => { if (h && h.getBoundingClientRect().top < 140) now = i; });
    links.forEach((a, i) => i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  };
  addEventListener('scroll', update, { passive: true });
  update();

  const P = {
    book: 'M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1Zm8 1v13',
    help: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM9.5 9.5a2.5 2.5 0 1 1 3.500 2.300c-.700.300-1 .900-1 1.700M12 17h.01',
    shield: 'M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6Zm-3 9 2 2 4-4',
    star: 'm12 3 2.700 5.600 6.100.900-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100-4.400-4.300 6.100-.900Z'
  };
  const PAGES = [
    ['guide', '使い方ガイド', '基本の操作をまとめて確認', 'book'],
    ['features', '機能紹介', 'できることを一覧で', 'star'],
    ['tips', '使いこなし Tips', 'もっと楽しむコツ', 'star'],
    ['faq', 'よくある質問', '疑問をすぐ解決', 'help'],
    ['troubleshooting', '困ったときは', '表示や接続の不具合', 'help'],
    ['rules', '利用ルール', '気持ちよく使うために', 'shield'],
    ['safety', '安全への取り組み', '安心して使うための仕組み', 'shield']
  ];
  const here = location.pathname.replace(/^\/|\.html$/g, '');
  const at = PAGES.findIndex(p => p[0] === here);
  const next = [1, 2, 3].map(n => PAGES[(Math.max(at, 0) + n) % PAGES.length]);
  const nav = make('aside', { id: 'px-related', innerHTML: '<h2>次に読む</h2><div>' + next.map(([path, name, note, icon]) => `<a href="/${path}">${svg(P[icon])}<b>${name}</b><span>${note}</span></a>`).join('') + '</div>' });
  const sections = document.querySelectorAll('.page-sec');
  if (sections.length) sections[sections.length - 1].after(nav);
})();
