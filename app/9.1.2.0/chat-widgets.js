/* Foamia Chat local widget library — 100 offline-capable chat tools.
 * No third-party API, account data, storage, or network access is required.
 * Each widget returns plain text which is previewed before the normal chat send path.
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.FOAMIA_CHAT_WIDGETS = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const clean = (value, max = 1800) => String(value == null ? '' : value)
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .slice(0, max).trim();
  const required = (v, label, max = 1800) => {
    const s = clean(v, max);
    if (!s) throw new Error(label + 'を入力してください。');
    return s;
  };
  const num = (v, label, min = -1e12, max = 1e12) => {
    if (v == null || String(v).trim() === '') throw new Error(label + 'を入力してください。');
    const x = Number(v);
    if (!Number.isFinite(x) || x < min || x > max) throw new Error(label + 'は' + min + '〜' + max + 'の数値で入力してください。');
    return x;
  };
  const fmt = (v, digits = 2) => Number(v).toLocaleString('ja-JP', { maximumFractionDigits: digits });
  const splitLines = v => clean(v, 1800).split('\n').map(x => x.trim()).filter(Boolean).slice(0, 80);
  const splitItems = v => clean(v, 1800).split(/[\n,、;；]+/).map(x => x.trim()).filter(Boolean).slice(0, 50);
  const safeDate = (v, label = '日付') => {
    const s = required(v, label, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new Error(label + 'を正しい形式で指定してください。');
    const parts = s.split('-').map(Number);
    const year = parts[0], month = parts[1], day = parts[2];
    const d = new Date(0);
    d.setHours(0, 0, 0, 0);
    d.setFullYear(year, month - 1, day);
    if (!Number.isFinite(d.getTime()) || d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) {
      throw new Error(label + 'が正しくありません。');
    }
    return d;
  };
  const dateLabel = d => new Intl.DateTimeFormat('ja-JP', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' }).format(d);
  // 暦日をUTCの日番号へ変換し、夏時間による23/25時間日のずれを避ける。
  const dayNumber = d => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  const field = (name, label, type, placeholder, extra = {}) => ({ name, label, type: type || 'text', placeholder: placeholder || '', maxLength: 500, ...extra });
  const text = (name, label, placeholder, extra) => field(name, label, 'text', placeholder, extra);
  const area = (name, label, placeholder, extra) => field(name, label, 'textarea', placeholder, { maxLength: 1800, rows: 4, ...extra });
  const number = (name, label, placeholder, extra) => field(name, label, 'number', placeholder, { min: 0, max: 1000000000, step: 'any', ...extra });
  const date = (name, label, extra) => field(name, label, 'date', '', extra || {});
  const select = (name, label, options, extra) => field(name, label, 'select', '', { options, ...extra });
  const widgets = [];
  const add = (id, name, category, description, inputs, run) => widgets.push({ id, name, category, description, inputs: inputs || [], run });

  // 文章・テキスト (10)
  add('text-char-count', '文字数カウンター', '文章・テキスト', '文字数・空白除外・行数を数えます。', [area('body', '文章', '文章を貼り付けてください。')], v => {
    const s = clean(v.body, 1800), compact = s.replace(/\s/g, '');
    return `文字数：${Array.from(s).length}\n空白を除く文字数：${Array.from(compact).length}\n行数：${s ? s.split('\n').length : 0}\n単語数（空白区切り）：${s ? s.trim().split(/\s+/).length : 0}`;
  });
  add('text-word-count', '単語数カウンター', '文章・テキスト', '空白区切りの単語数と推定読了時間を計算します。', [area('body', '文章', '文章を入力してください。')], v => {
    const s = required(v.body, '文章'), words = s.trim().split(/\s+/).length;
    return `単語数：${words}\n文字数：${Array.from(s).length}\n読了目安：約${Math.max(1, Math.ceil(words / 250))}分（毎分250語換算）`;
  });
  add('text-line-count', '行数・段落カウンター', '文章・テキスト', '行数、空行、段落数を集計します。', [area('body', '文章', '複数行の文章を入力してください。')], v => {
    const s = required(v.body, '文章'), ls = s.split('\n');
    return `行数：${ls.length}\n空行：${ls.filter(x => !x.trim()).length}\n段落数：${s.split(/\n\s*\n/).filter(x => x.trim()).length}\n最長行：${Math.max(...ls.map(x => Array.from(x).length))}文字`;
  });
  add('text-trim-lines', '空白・空行の整理', '文章・テキスト', '行頭・行末の空白を取り、空行を整理します。', [area('body', '文章', '文章を入力してください。')], v => clean(v.body).split('\n').map(x => x.trim()).filter(Boolean).join('\n'));
  add('text-unique-lines', '重複行の削除', '文章・テキスト', '最初に出た順序を保って重複行を削除します。', [area('body', '行リスト', '1行に1項目で入力してください。')], v => {
    const a = splitLines(v.body), out = [...new Set(a)]; return `重複 ${a.length - out.length} 行を削除しました。\n\n${out.join('\n')}`;
  });
  add('text-sort-lines', '行の並べ替え', '文章・テキスト', '日本語の読み順で行を並べ替えます。', [area('body', '行リスト', '1行に1項目で入力してください。'), select('order', '順序', [['asc', '昇順'], ['desc', '降順']], { defaultValue: 'asc' })], v => {
    const a = splitLines(v.body).sort((x, y) => x.localeCompare(y, 'ja')); if (v.order === 'desc') a.reverse(); return a.join('\n');
  });
  add('text-reverse-lines', '行の順番を反転', '文章・テキスト', '入力した行の順番を逆にします。', [area('body', '行リスト', '1行に1項目で入力してください。')], v => splitLines(v.body).reverse().join('\n'));
  add('text-number-lines', '番号付きリスト化', '文章・テキスト', '各行に連番を付けます。', [area('body', '項目', '1行に1項目で入力してください。'), number('start', '開始番号', '1', { defaultValue: '1', min: 0, max: 99999 })], v => splitLines(v.body).map((x, i) => `${num(String(v.start).trim()==='' ? 1 : v.start, '開始番号', 0, 99999) + i}. ${x}`).join('\n'));
  add('text-bullet-list', '箇条書き化', '文章・テキスト', '文章を箇条書きに整形します。', [area('body', '項目', '1行に1項目で入力してください。')], v => splitLines(v.body).map(x => `- ${x}`).join('\n'));
  add('text-quote', '引用文を作成', '文章・テキスト', '文章を引用ブロックに整形します。', [area('body', '引用する文章', '引用する文章を入力してください。')], v => splitLines(v.body).map(x => `> ${x}`).join('\n'));
  add('text-case', '英字の大文字・小文字変換', '文章・テキスト', '英字を大文字または小文字へ変換します。', [area('body', '文章', '変換する文章を入力してください。'), select('mode', '変換', [['upper', '大文字'], ['lower', '小文字'], ['title', '単語の先頭を大文字']], { defaultValue: 'upper' })], v => {
    const s = required(v.body, '文章'); if (v.mode === 'lower') return s.toLowerCase(); if (v.mode === 'title') return s.toLowerCase().replace(/\b[a-z]/g, c => c.toUpperCase()); return s.toUpperCase();
  });

  // 文章作成 (10)
  add('write-polite-reply', '丁寧な返信文', '文章作成', '受け取った内容をもとに丁寧な返信の下書きを作ります。', [area('body', '相手からの内容', '相手のメッセージや要点を入力してください。'), text('name', '宛名（任意）', '〇〇さん')], v => `${v.name ? v.name + '\n\n' : ''}ご連絡ありがとうございます。\n\n${required(v.body, '相手からの内容')}\n\n内容を確認いたしました。引き続きよろしくお願いいたします。`);
  add('write-casual-reply', 'カジュアルな返信文', '文章作成', '自然で短めの返信の下書きを作ります。', [area('body', '返信したい内容', '伝えたいことを入力してください。')], v => `ありがとう！\n${required(v.body, '返信したい内容')}\nまたよろしくね。`);
  add('write-apology', 'お詫び文の下書き', '文章作成', '状況・対応を整理したお詫び文を作ります。', [text('issue', '起きたこと', '例：返信が遅れた'), text('action', '今後の対応', '例：本日中に確認します')], v => `このたびは${required(v.issue, '起きたこと')}、申し訳ありません。\n今後は${required(v.action, '今後の対応')}。ご迷惑をおかけしたことをお詫び申し上げます。`);
  add('write-thanks', 'お礼メッセージ', '文章作成', '相手と理由を入れてお礼文を作ります。', [text('to', '相手', '例：皆さん'), text('reason', 'お礼を伝えたい理由', '例：手伝ってくれたこと')], v => `${required(v.to, '相手')}、${required(v.reason, '理由')}をありがとうございます。本当に助かりました！`);
  add('write-announcement', 'お知らせ文メーカー', '文章作成', 'タイトルと本文を告知形式に整えます。', [text('title', 'タイトル', 'お知らせ'), area('body', '本文', '伝えたい内容を入力してください。')], v => `【お知らせ】${required(v.title, 'タイトル')}\n\n${required(v.body, '本文')}\n\nご確認よろしくお願いいたします。`);
  add('write-agenda', '会議アジェンダ', '文章作成', '会議の議題を時間配分付きで整理します。', [text('title', '会議名', '定例ミーティング'), area('topics', '議題（1行に1つ）', '進捗共有\n課題確認\n次のアクション'), number('minutes', '合計時間（分）', '30', { defaultValue: '30', min: 5, max: 480 })], v => {
    const a = splitLines(v.topics), total = num(v.minutes, '合計時間', 5, 480); if (!a.length) throw new Error('議題を入力してください。'); const each = Math.max(1, Math.floor(total / a.length));
    return `【${required(v.title, '会議名')}】\n合計 ${total} 分\n${a.map((x, i) => `${i + 1}. ${x}（約${i === a.length - 1 ? total - each * (a.length - 1) : each}分）`).join('\n')}`;
  });
  add('write-minutes', '議事録テンプレート', '文章作成', '会議の記録を共有しやすい形に整えます。', [text('date', '開催日', '2026-12-09'), text('attendees', '参加者', '参加者名'), area('notes', '決定事項・メモ', '決定事項やメモを入力してください。')], v => `【議事録】\n日時：${clean(v.date, 30) || '未記入'}\n参加者：${clean(v.attendees, 150) || '未記入'}\n\n【内容】\n${required(v.notes, '決定事項・メモ')}\n\n【次のアクション】\n- 担当：\n- 期限：`);
  add('write-checklist', 'タスクチェックリスト', '文章作成', 'タスク一覧をチェックボックス形式にします。', [area('tasks', 'タスク（1行に1つ）', '資料を作る\n内容を確認する')], v => splitLines(v.tasks).map(x => `- [ ] ${x}`).join('\n'));
  add('write-invite', 'イベント招待文', '文章作成', 'イベント名・日時・場所を案内する文面を作ります。', [text('event', 'イベント名', '交流会'), text('when', '日時', '12月20日 14:00'), text('where', '場所・URL', 'オンライン / 会場'), area('extra', '補足（任意）', '持ち物など')], v => `【${required(v.event, 'イベント名')}のお知らせ】\n日時：${required(v.when, '日時')}\n場所：${required(v.where, '場所')}\n${clean(v.extra) ? '\n' + clean(v.extra) + '\n' : '\n'}ご参加お待ちしています！`);
  add('write-self-intro', '自己紹介カード', '文章作成', '名前・趣味・ひとことから自己紹介を作ります。', [text('name', '名前・呼び名', 'Foamia'), text('hobby', '趣味・好きなこと', 'ゲーム、音楽'), text('comment', 'ひとこと', 'よろしくお願いします！')], v => `【自己紹介】\n名前：${required(v.name, '名前')}\n好きなこと：${clean(v.hobby) || '未記入'}\nひとこと：${clean(v.comment) || 'よろしくお願いします！'}`);

  // 計算 (10)
  add('calc-percent', '割合・パーセント計算', '計算', '全体に対する割合を計算します。', [number('part', '一部の値', '25'), number('whole', '全体の値', '100')], v => { const p = num(v.part, '一部'), w = num(v.whole, '全体'); if (!w) throw new Error('全体の値は0以外にしてください。'); return `${fmt(p)} ÷ ${fmt(w)} × 100 = **${fmt(p / w * 100)}%**`; });
  add('calc-change', '増減率計算', '計算', '元の値から新しい値への増減率を計算します。', [number('before', '変更前', '80'), number('after', '変更後', '100')], v => { const b = num(v.before, '変更前'), a = num(v.after, '変更後'); if (!b) throw new Error('変更前の値は0以外にしてください。'); const d = (a - b) / Math.abs(b) * 100; return `増減：${fmt(a - b)}\n増減率：**${d >= 0 ? '+' : ''}${fmt(d)}%**`; });
  add('calc-tax-in', '税込価格計算', '計算', '税抜価格と税率から税込価格を計算します。', [number('price', '税抜価格（円）', '1000'), number('tax', '税率（%）', '10', { defaultValue: '10', max: 100 })], v => { const p = num(v.price, '価格', 0, 1e9), t = num(v.tax, '税率', 0, 100); return `税抜：${fmt(p, 0)}円\n税込：**${fmt(Math.round(p * (1 + t / 100)), 0)}円**（税率 ${t}%）`; });
  add('calc-tax-out', '税抜価格計算', '計算', '税込価格から税抜価格と税額を計算します。', [number('price', '税込価格（円）', '1100'), number('tax', '税率（%）', '10', { defaultValue: '10', max: 100 })], v => { const p = num(v.price, '価格', 0, 1e9), t = num(v.tax, '税率', 0, 100), base = p / (1 + t / 100); return `税抜：約${fmt(base, 2)}円\n税額：約${fmt(p - base, 2)}円`; });
  add('calc-discount', '割引価格計算', '計算', '割引率を適用した価格を計算します。', [number('price', '元の価格（円）', '2000'), number('discount', '割引率（%）', '15', { max: 100 })], v => { const p = num(v.price, '価格', 0, 1e9), d = num(v.discount, '割引率', 0, 100); return `割引額：${fmt(p * d / 100, 0)}円\n割引後：**${fmt(p * (1 - d / 100), 0)}円**`; });
  add('calc-split-bill', '割り勘計算', '計算', '合計金額を人数で割り、端数も表示します。', [number('amount', '合計金額（円）', '5000'), number('people', '人数', '3', { min: 1, max: 999, defaultValue: '3' })], v => { const a = num(v.amount, '合計金額', 0, 1e9), n = num(v.people, '人数', 1, 999); return `1人あたり：**${fmt(Math.ceil(a / n), 0)}円**\n合計：${fmt(a, 0)}円 / ${n}人\n端数調整：${fmt(Math.ceil(a / n) * n - a, 0)}円`; });
  add('calc-average', '平均値計算', '計算', '数値リストの平均・合計・件数を求めます。', [area('values', '数値（カンマまたは改行区切り）', '10, 20, 30')], v => { const a = splitItems(v.values).map(x => Number(x)); if (!a.length || a.some(x => !Number.isFinite(x))) throw new Error('数値をカンマまたは改行で入力してください。'); const s = a.reduce((x, y) => x + y, 0); return `件数：${a.length}\n合計：${fmt(s)}\n平均：**${fmt(s / a.length)}**`; });
  add('calc-median', '中央値計算', '計算', '数値リストの中央値を求めます。', [area('values', '数値（カンマまたは改行区切り）', '10, 20, 30, 40')], v => { const a = splitItems(v.values).map(Number).sort((x, y) => x - y); if (!a.length || a.some(x => !Number.isFinite(x))) throw new Error('数値を入力してください。'); const m = Math.floor(a.length / 2); return `並べ替え：${a.join(', ')}\n中央値：**${fmt(a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2)}**`; });
  add('calc-ratio', '比率・比例計算', '計算', 'A:Bの比率と、比例する値を計算します。', [number('a', 'Aの値', '2'), number('b', 'Bの値', '3'), number('scale', 'Aをこの値にしたときのB', '10')], v => { const a = num(v.a, 'A'), b = num(v.b, 'B'), s = num(v.scale, '基準値'); if (!a) throw new Error('Aは0以外にしてください。'); return `比率：${fmt(a)} : ${fmt(b)}\nA=${fmt(s)} のとき B=${fmt(b / a * s)}`; });
  add('calc-progress', '目標達成率', '計算', '目標に対する進捗率と残りを表示します。', [number('current', '現在の値', '35'), number('target', '目標値', '100')], v => { const c = num(v.current, '現在の値', 0), t = num(v.target, '目標値', 0); if (!t) throw new Error('目標値は0より大きくしてください。'); return `達成率：**${fmt(c / t * 100)}%**\n残り：${fmt(Math.max(0, t - c))}\n${c >= t ? '目標達成です！' : '目標まであと少しです。'}`; });

  // 日付・時間 (10)
  add('date-info', '日付・曜日確認', '日付・時間', '指定した日付の曜日と年内の通算日を表示します。', [date('day', '日付')], v => { const d = safeDate(v.day), y = d.getFullYear(), start = new Date(y, 0, 1); return `${dateLabel(d)}\n年内 ${dayNumber(d) - dayNumber(start) + 1} 日目`; });
  add('date-difference', '日付の差を計算', '日付・時間', '2つの日付の間の日数を計算します。', [date('from', '開始日'), date('to', '終了日')], v => { const a = safeDate(v.from, '開始日'), b = safeDate(v.to, '終了日'); return `日数差：**${Math.abs(dayNumber(b) - dayNumber(a))}日**\n方向：${b >= a ? '終了日は開始日以降' : '終了日は開始日より前'}`; });
  add('date-add-days', '日付に日数を加算', '日付・時間', '指定日から何日後・何日前かを求めます。', [date('day', '基準日'), number('days', '加算する日数（マイナス可）', '30', { min: -100000, max: 100000 })], v => { const d = safeDate(v.day); d.setDate(d.getDate() + num(v.days, '日数', -100000, 100000)); return dateLabel(d); });
  add('date-weekday', '曜日から日付を確認', '日付・時間', '指定月の曜日配列を表示します。', [number('year', '年', '2026', { min: 1900, max: 2200, defaultValue: '2026' }), number('month', '月', '12', { min: 1, max: 12, defaultValue: '12' })], v => { const y = num(v.year, '年', 1900, 2200), m = num(v.month, '月', 1, 12), d = new Date(y, m - 1, 1); return `${y}年${m}月\n${'日月火水木金土'}\n` + Array.from({ length: new Date(y, m, 0).getDate() }, (_, i) => `${i + 1}日：${'日月火水木金土'[new Date(y, m - 1, i + 1).getDay()]}`).join('\n'); });
  add('date-month-calendar', '月間カレンダー', '日付・時間', '指定月のカレンダーをテキストで作成します。', [number('year', '年', '2026', { min: 1900, max: 2200, defaultValue: '2026' }), number('month', '月', '12', { min: 1, max: 12, defaultValue: '12' })], v => { const y = num(v.year, '年', 1900, 2200), m = num(v.month, '月', 1, 12), first = new Date(y, m - 1, 1).getDay(), last = new Date(y, m, 0).getDate(); let out = '日 月 火 水 木 金 土\n' + '   '.repeat(first); for (let d = 1; d <= last; d++) out += String(d).padStart(2, ' ') + (new Date(y, m - 1, d).getDay() === 6 ? '\n' : ' '); return `${y}年${m}月\n${out}`; });
  add('date-business-days', '営業日数計算', '日付・時間', '土日を除いた日数を数えます（祝日は含みます）。', [date('from', '開始日'), date('to', '終了日')], v => { let a = safeDate(v.from, '開始日'), b = safeDate(v.to, '終了日'); if (b < a) [a, b] = [b, a]; if ((b - a) / 86400000 > 3660) throw new Error('期間は10年以内にしてください。'); let n = 0; for (let d = new Date(a); d <= b; d.setDate(d.getDate() + 1)) if (d.getDay() !== 0 && d.getDay() !== 6) n++; return `期間：${dateLabel(a)} 〜 ${dateLabel(b)}\n土日を除く日数：**${n}営業日**（祝日は考慮しません）`; });
  add('date-countdown', 'イベントまでのカウントダウン', '日付・時間', '指定日までの日数を数えます。', [date('day', '目標日'), text('label', 'イベント名', 'イベント')], v => { const d = safeDate(v.day), now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate()), days = dayNumber(d) - dayNumber(today); return `${clean(v.label) || 'イベント'}：${days > 0 ? 'あと' + days + '日' : days === 0 ? '今日です！' : Math.abs(days) + '日前'}`; });
  add('date-range-list', '日付リスト作成', '日付・時間', '期間中の日付を一覧にします。', [date('from', '開始日'), number('count', '日数', '7', { min: 1, max: 31, defaultValue: '7' })], v => { const d = safeDate(v.from), n = num(v.count, '日数', 1, 31); return Array.from({ length: n }, (_, i) => { const x = new Date(d); x.setDate(x.getDate() + i); return `${i + 1}. ${dateLabel(x)}`; }).join('\n'); });
  add('time-sum', '時間の合計', '日付・時間', '時間と分の合計を計算します。', [number('hours', '時間', '2', { min: 0, max: 100000 }), number('minutes', '分', '45', { min: 0, max: 100000 })], v => { const total = num(v.hours, '時間', 0, 100000) * 60 + num(v.minutes, '分', 0, 100000); return `合計：${Math.floor(total / 60)}時間${total % 60}分（${total}分）`; });
  add('time-world-clock', '世界時計', '日付・時間', 'タイムゾーンを指定して現地時刻を表示します。', [select('zone', 'タイムゾーン', [['Asia/Tokyo', '東京'], ['Europe/London', 'ロンドン'], ['America/New_York', 'ニューヨーク'], ['America/Los_Angeles', 'ロサンゼルス'], ['Asia/Seoul', 'ソウル'], ['Asia/Taipei', '台北'], ['Asia/Singapore', 'シンガポール'], ['Australia/Sydney', 'シドニー'], ['Europe/Paris', 'パリ'], ['UTC', 'UTC']], { defaultValue: 'Asia/Tokyo' })], v => { const z = v.zone || 'Asia/Tokyo'; return `${z}：${new Intl.DateTimeFormat('ja-JP', { timeZone: z, dateStyle: 'full', timeStyle: 'medium' }).format(new Date())}`; });
  add('time-pomodoro-plan', 'ポモドーロ計画', '日付・時間', '作業・休憩サイクルの予定表を作成します。', [number('cycles', 'サイクル数', '4', { min: 1, max: 12, defaultValue: '4' }), number('work', '作業（分）', '25', { min: 1, max: 180, defaultValue: '25' }), number('rest', '休憩（分）', '5', { min: 1, max: 60, defaultValue: '5' })], v => { const c = num(v.cycles, 'サイクル数', 1, 12), w = num(v.work, '作業時間', 1, 180), r = num(v.rest, '休憩時間', 1, 60); let m = 0; return Array.from({ length: c }, (_, i) => { const start = m; m += w; const line = `${i + 1}. 作業 ${start}〜${m}分`; if (i < c - 1) { const e = m; m += r; return `${line} → 休憩 ${e}〜${m}分`; } return line; }).join('\n') + `\n合計：約${m}分`; });

  // 学習 (10)
  add('study-flashcard', '単語カード作成', '学習', '表と裏を分けた暗記カードを作ります。', [text('front', '表（問題）', '用語'), area('back', '裏（答え・説明）', '意味や説明')], v => `【暗記カード】\n表：${required(v.front, '表')}\n裏：${required(v.back, '裏')}`);
  add('study-quiz', 'クイズ問題作成', '学習', '問題・選択肢・正解を整理します。', [text('question', '問題', '問題文'), area('choices', '選択肢（1行に1つ）', 'A. ...\nB. ...'), text('answer', '正解', 'A'), area('explain', '解説（任意）', '解説')], v => `【クイズ】\n${required(v.question, '問題')}\n${splitLines(v.choices).map((x, i) => `${String.fromCharCode(65 + i)}. ${x}`).join('\n')}\n正解：${required(v.answer, '正解')}\n${clean(v.explain) ? '解説：' + clean(v.explain) : ''}`);
  add('study-vocab-list', '用語集の整形', '学習', '用語と意味のリストを見やすく整えます。', [area('items', '用語と意味（用語：意味）', 'API：アプリ間の接続口\nHTML：Webページの構造')], v => splitLines(v.items).map(x => { const i = x.split(/[:：]/); return i.length > 1 ? `**${i.shift().trim()}**：${i.join('：').trim()}` : `- ${x}`; }).join('\n'));
  add('study-essay-outline', '作文・レポート構成', '学習', 'テーマから導入・本論・まとめの型を作ります。', [text('topic', 'テーマ', 'テーマを入力'), area('points', '入れたい要点（任意）', '理由・具体例・考察')], v => `【${required(v.topic, 'テーマ')}】\n\n1. はじめに\n- 背景と問題意識\n- このレポートで扱う問い\n\n2. 本論\n${splitLines(v.points).map((x, i) => `- ${x}`).join('\n') || '- 主張と根拠\n- 具体例・資料\n- 考察'}\n\n3. まとめ\n- 分かったこと\n- 残された課題`);
  add('study-research-plan', '調査計画', '学習', '調査テーマ・方法・成果物を整理します。', [text('topic', '調査テーマ', '調べたいテーマ'), text('question', '調べたい問い', '何を明らかにする？'), text('method', '調査方法', '文献・実験・アンケート')], v => `【調査計画】\nテーマ：${required(v.topic, '調査テーマ')}\n問い：${required(v.question, '問い')}\n方法：${required(v.method, '調査方法')}\n\n手順：\n1. 既存資料を確認\n2. 情報を整理・比較\n3. 結果を検証\n4. 出典を記録してまとめる`);
  add('study-week-plan', '1週間の学習計画', '学習', '科目・時間をもとに学習予定を作ります。', [text('subject', '科目・テーマ', '数学・英語など'), number('minutes', '1日あたり（分）', '30', { min: 5, max: 600, defaultValue: '30' })], v => { const s = required(v.subject, '科目'), m = num(v.minutes, '学習時間', 5, 600); return `【1週間の学習計画：${s}】\n${['月','火','水','木','金','土','日'].map((d, i) => `${d}：${i === 6 ? '復習・振り返り' : s + ' ' + m + '分'}`).join('\n')}`; });
  add('study-reading-time', '読書時間の見積もり', '学習', 'ページ数・読む速さから読了時間を見積もります。', [number('pages', 'ページ数', '120', { min: 1, max: 100000 }), number('rate', '1ページあたり（分）', '2', { min: 0.1, max: 120, step: '0.1', defaultValue: '2' })], v => { const p = num(v.pages, 'ページ数', 1, 100000), r = num(v.rate, '読む時間', 0.1, 120); const m = Math.ceil(p * r); return `推定読了時間：約${Math.floor(m / 60)}時間${m % 60}分（${m}分）`; });
  add('study-score', '正答率・得点計算', '学習', '正解数と問題数から正答率を計算します。', [number('correct', '正解数', '18'), number('total', '問題数', '20')], v => { const c = num(v.correct, '正解数', 0, 100000), t = num(v.total, '問題数', 1, 100000); if (c > t) throw new Error('正解数は問題数以下にしてください。'); return `得点：${c} / ${t}\n正答率：**${fmt(c / t * 100)}%**`; });
  add('study-notes', 'ノート整理', '学習', 'メモを要点・疑問・次の行動に分けます。', [text('title', 'テーマ', '授業・学習テーマ'), area('body', 'メモ', '学んだことを入力してください。')], v => `【${required(v.title, 'テーマ')}】\n\n■ 要点\n${splitLines(v.body).map(x => '- ' + x).join('\n')}\n\n■ 疑問\n- \n\n■ 次に確認すること\n- `);
  add('study-memory-hook', '覚え方・語呂メモ', '学習', '覚えたい内容とヒントをカード化します。', [text('target', '覚えたい内容', '例：順番・用語'), text('hint', '語呂・ヒント', '覚えやすい言葉'), area('detail', '補足', '関連する説明')], v => `【覚えること】${required(v.target, '覚えたい内容')}\n【語呂・ヒント】${required(v.hint, 'ヒント')}\n【補足】${clean(v.detail) || 'なし'}`);
  add('study-citation', '参考資料メモ', '学習', '参考文献の情報を整理するひな形です。', [text('author', '著者・組織', '著者名'), text('title', '資料名', 'タイトル'), text('year', '発行年', '2026'), text('url', 'URL（任意）', 'https://example.com')], v => `【参考資料】\n${required(v.author, '著者・組織')}（${clean(v.year) || '発行年不明'}）『${required(v.title, '資料名')}』${clean(v.url) ? '\n' + clean(v.url, 300) : ''}\n※提出先の指定する引用方式に合わせて確認してください。`);

  // 計画・管理 (10)
  add('plan-day', '1日の予定表', '計画・管理', '今日のタスクを時間順に並べます。', [area('tasks', '予定（時間 - 内容）', '09:00 - 朝の作業\n13:00 - 打ち合わせ')], v => `【今日の予定】\n${splitLines(v.tasks).map((x, i) => `${i + 1}. ${x}`).join('\n')}\n\n完了したらチェックを付けましょう。`);
  add('plan-week', '週間予定表', '計画・管理', '曜日ごとの目標をまとめます。', [area('tasks', '曜日と予定（1行に1つ）', '月：資料作成\n火：レビュー')], v => `【週間予定】\n${splitLines(v.tasks).map(x => '- ' + x).join('\n')}`);
  add('plan-project', 'プロジェクト工程表', '計画・管理', '工程を順番に整理します。', [text('name', 'プロジェクト名', '新機能開発'), area('steps', '工程（1行に1つ）', '要件整理\n設計\n実装\nテスト\n公開')], v => `【${required(v.name, 'プロジェクト名')}】\n${splitLines(v.steps).map((x, i) => `${i + 1}. ${x}\n   担当：\n   期限：\n   状態：未着手`).join('\n')}`);
  add('plan-priority', '優先順位付け', '計画・管理', 'タスクを重要度・緊急度の4象限に整理します。', [area('urgentImportant', '重要・緊急', 'すぐ対応すること'), area('important', '重要・緊急ではない', '計画して進めること'), area('urgent', '重要ではない・緊急', '可能なら委任すること'), area('later', '重要でも緊急でもない', 'やめる・後回しにすること')], v => `【優先順位】\n■ 今すぐ対応\n${clean(v.urgentImportant) || 'なし'}\n\n■ 計画して進める\n${clean(v.important) || 'なし'}\n\n■ 可能なら委任\n${clean(v.urgent) || 'なし'}\n\n■ 後回し・削減\n${clean(v.later) || 'なし'}`);
  add('plan-budget', '予算内訳', '計画・管理', '項目ごとの金額と合計をまとめます。', [area('items', '項目=金額（1行に1つ）', '交通費=1000\n食費=3000')], v => { const a = splitLines(v.items).map(x => { const i = x.lastIndexOf('='); if (i < 1) throw new Error('「項目=金額」の形式で入力してください。'); return [x.slice(0, i).trim(), num(x.slice(i + 1), '金額', 0, 1e9)]; }); return `【予算内訳】\n${a.map(([k, n]) => `${k}：${fmt(n, 0)}円`).join('\n')}\n合計：**${fmt(a.reduce((s, x) => s + x[1], 0), 0)}円**`; });
  add('plan-savings', '貯金目標プラン', '計画・管理', '目標額・現在額・月数から毎月の必要額を計算します。', [number('target', '目標額（円）', '100000'), number('current', '現在額（円）', '20000'), number('months', '残り月数', '8', { min: 1, max: 600 })], v => { const t = num(v.target, '目標額', 0, 1e12), c = num(v.current, '現在額', 0, 1e12), m = num(v.months, '月数', 1, 600); return `残り必要額：${fmt(Math.max(0, t - c), 0)}円\n毎月の目安：**${fmt(Math.ceil(Math.max(0, t - c) / m), 0)}円**`; });
  add('plan-packing', '持ち物チェックリスト', '計画・管理', '用途に合わせた持ち物を整理します。', [text('purpose', '用途', '日帰り旅行'), area('items', '持ち物（1行に1つ）', '財布\nスマートフォン\n充電器')], v => `【${required(v.purpose, '用途')}の持ち物】\n${splitLines(v.items).map(x => `- [ ] ${x}`).join('\n')}`);
  add('plan-shopping', '買い物リスト整理', '計画・管理', '買う物を分類しチェックリスト化します。', [area('items', '買う物（1行に1つ）', '牛乳\nパン\n電池')], v => `【買い物リスト】\n${splitLines(v.items).map(x => `- [ ] ${x}`).join('\n')}\n\n合計 ${splitLines(v.items).length} 項目`);
  add('plan-meal', '食事計画メモ', '計画・管理', '曜日別の食事計画を作ります。', [area('meals', '曜日：メニュー（1行に1つ）', '月：カレー\n火：パスタ')], v => `【食事計画】\n${splitLines(v.meals).map(x => '- ' + x).join('\n')}\n\n※食材・アレルギー等は各自で確認してください。`);
  add('plan-retro', '振り返り（KPT）', '計画・管理', 'Keep・Problem・Tryの3項目で振り返ります。', [area('keep', 'Keep：続けたいこと', 'よかったこと'), area('problem', 'Problem：課題', '困ったこと'), area('try', 'Try：次に試すこと', '改善案')], v => `【振り返り】\n■ Keep\n${required(v.keep, 'Keep')}\n\n■ Problem\n${required(v.problem, 'Problem')}\n\n■ Try\n${required(v.try, 'Try')}`);
  add('plan-milestone', 'マイルストーン表', '計画・管理', '節目と期限を一覧にします。', [area('items', 'マイルストーン（名称 | 日付）', '試作 | 2026-12-15\n公開 | 2026-12-30')], v => `【マイルストーン】\n${splitLines(v.items).map((x, i) => `${i + 1}. ${x}`).join('\n')}`);

  // チーム・コミュニティ (10)
  add('team-random-pick', 'ランダム抽選', 'チーム・コミュニティ', '候補から1つをランダムに選びます。', [area('items', '候補（改行・カンマ区切り）', 'A\nB\nC')], (v, ctx = {}) => { const a = splitItems(v.items); if (a.length < 2) throw new Error('候補を2つ以上入力してください。'); const r = Math.min(a.length - 1, Math.floor((ctx.random || Math.random)() * a.length)); return `抽選結果：**${a[r]}**（候補 ${a.length} 件）`; });
  add('team-split', 'チーム分け', 'チーム・コミュニティ', '参加者をランダムにチーム分けします。', [area('names', '参加者（改行・カンマ区切り）', 'A\nB\nC\nD'), number('teams', 'チーム数', '2', { min: 2, max: 10, defaultValue: '2' })], (v, ctx = {}) => { const a = splitItems(v.names), n = num(v.teams, 'チーム数', 2, 10); if (a.length < n) throw new Error('参加者はチーム数以上必要です。'); const r = ctx.random || Math.random; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } const groups = Array.from({ length: n }, () => []); a.forEach((x, i) => groups[i % n].push(x)); return `【チーム分け】\n${groups.map((g, i) => `チーム${i + 1}：${g.join('、')}`).join('\n')}`; });
  add('team-vote', '投票テンプレート', 'チーム・コミュニティ', '質問と選択肢を投票案として整えます。', [text('question', '質問', '次のイベントはいつがいい？'), area('options', '選択肢（1行に1つ）', '土曜日\n日曜日')], v => { const a = splitLines(v.options); if (a.length < 2 || a.length > 16) throw new Error('選択肢は2〜16個にしてください。'); return `【投票案】${required(v.question, '質問')}\n${a.map((x, i) => `${i + 1}. ${x}`).join('\n')}\n※チャットの投票機能から正式な投票を作成してください。`; });
  add('team-decision', '意思決定比較表', 'チーム・コミュニティ', '候補のメリットと注意点を比較します。', [area('items', '候補 | メリット | 注意点', '案A | 早い | 費用が高い\n案B | 安い | 時間がかかる')], v => `【比較表】\n| 候補 | メリット | 注意点 |\n|---|---|---|\n${splitLines(v.items).map(x => { const a = x.split('|').map(y => y.trim()); return `| ${a[0] || ''} | ${a[1] || ''} | ${a[2] || ''} |`; }).join('\n')}`);
  add('team-standup', 'デイリースタンドアップ', 'チーム・コミュニティ', '昨日・今日・課題を報告します。', [area('yesterday', '昨日やったこと', '完了したこと'), area('today', '今日やること', '今日の予定'), area('blocker', '困っていること（任意）', 'ブロッカー')], v => `【進捗報告】\n■ 昨日\n${required(v.yesterday, '昨日やったこと')}\n\n■ 今日\n${required(v.today, '今日やること')}\n\n■ 課題\n${clean(v.blocker) || '特になし'}`);
  add('team-bug-report', 'バグ報告テンプレート', 'チーム・コミュニティ', '再現条件と期待結果をまとめます。', [text('title', '問題の概要', '画面が開かない'), area('steps', '再現手順', '1. ...\n2. ...'), text('expected', '期待する結果', '正常に表示される'), text('actual', '実際の結果', 'エラーになる')], v => `【バグ報告】${required(v.title, '概要')}\n\n再現手順：\n${required(v.steps, '再現手順')}\n\n期待する結果：${required(v.expected, '期待する結果')}\n実際の結果：${required(v.actual, '実際の結果')}`);
  add('team-feature-request', '機能提案テンプレート', 'チーム・コミュニティ', '目的・提案・期待効果を整理します。', [text('title', '提案名', '検索機能'), area('need', '解決したい課題', '現在困っていること'), area('proposal', '提案する機能', '追加してほしい内容'), area('benefit', '期待する効果', 'どう便利になるか')], v => `【機能提案】${required(v.title, '提案名')}\n課題：${required(v.need, '課題')}\n提案：${required(v.proposal, '提案')}\n期待効果：${required(v.benefit, '期待効果')}`);
  add('team-feedback', 'フィードバックカード', 'チーム・コミュニティ', 'よかった点と改善案を伝える文面を作ります。', [text('target', '対象', '今回の企画'), area('good', 'よかった点', 'よかったところ'), area('improve', '改善案（任意）', '次はこうするとよさそう')], v => `【フィードバック：${required(v.target, '対象')}】\nよかった点：${required(v.good, 'よかった点')}\n改善案：${clean(v.improve) || '特になし'}`);
  add('team-qa', 'Q&Aテンプレート', 'チーム・コミュニティ', '質問と回答を見やすくまとめます。', [text('q', '質問', '質問内容'), area('a', '回答', '回答内容'), text('extra', '補足（任意）', '参考情報')], v => `【Q&A】\nQ. ${required(v.q, '質問')}\nA. ${required(v.a, '回答')}${clean(v.extra) ? '\n補足：' + clean(v.extra) : ''}`);
  add('team-rules', 'ルームルール作成', 'チーム・コミュニティ', 'コミュニティのルールを番号付きで整えます。', [text('title', 'ルーム名', '雑談ルーム'), area('rules', 'ルール（1行に1つ）', '相手を尊重する\n個人情報を書かない\n迷惑行為をしない')], v => `【${required(v.title, 'ルーム名')}のルール】\n${splitLines(v.rules).map((x, i) => `${i + 1}. ${x}`).join('\n')}`);
  add('team-welcome', '新規参加者ウェルカム', 'チーム・コミュニティ', '新しく参加した人への案内を作ります。', [text('room', 'ルーム名', 'Foamia Chat'), text('topic', '話題', '雑談・質問'), area('guide', '案内（任意）', '使い方や注意事項')], v => `ようこそ！${required(v.room, 'ルーム名')}へ。\nここでは${required(v.topic, '話題')}について気軽にお話しできます。\n${clean(v.guide) || '困ったときはルールやガイドを確認してください。'}\nよろしくお願いします！`);

  // データ・変換 (10)
  add('data-json-format', 'JSON整形', 'データ・変換', 'JSONを読み取り、インデント付きで整形します。', [area('json', 'JSON', '{"name":"Foamia","active":true}')], v => JSON.stringify(JSON.parse(required(v.json, 'JSON')), null, 2));
  add('data-json-minify', 'JSON圧縮', 'データ・変換', 'JSONの空白を取り除いて1行にします。', [area('json', 'JSON', '{\n  "name": "Foamia"\n}')], v => JSON.stringify(JSON.parse(required(v.json, 'JSON'))));
  add('data-csv-table', 'CSVを表に変換', 'データ・変換', 'カンマ区切りデータをMarkdown表にします（簡易CSV）。', [area('csv', 'CSV（1行目は見出し）', '名前,年齢\n太郎,12')], v => { const parseCsvLine = line => { const out = []; let cur = '', inQ = false; for (let i = 0; i < line.length; i++) { const ch = line[i]; if (inQ) { if (ch === '"') { if (line[i + 1] === '"') { cur += '"'; i++; } else inQ = false; } else cur += ch; } else if (ch === '"') inQ = true; else if (ch === ',') { out.push(cur.trim()); cur = ''; } else cur += ch; } out.push(cur.trim()); return out; };
const rows = clean(v.csv).split('\n').map(parseCsvLine); if (rows.length < 2 || rows.some(r => r.length !== rows[0].length)) throw new Error('すべての行の列数を合わせてください。'); const esc = x => x.replace(/\|/g, '\\|'); return `| ${rows[0].map(esc).join(' | ')} |\n| ${rows[0].map(() => '---').join(' | ')} |\n${rows.slice(1).map(r => `| ${r.map(esc).join(' | ')} |`).join('\n')}`; });
  add('data-tsv-csv', 'TSV・CSV相互変換', 'データ・変換', 'タブ区切りとカンマ区切りを変換します。', [area('data', 'データ', 'A\tB\n1\t2'), select('mode', '変換方向', [['tsv-csv', 'TSV → CSV'], ['csv-tsv', 'CSV → TSV']], { defaultValue: 'tsv-csv' })], v => { const delim = v.mode === 'csv-tsv' ? ',' : '\t', out = v.mode === 'csv-tsv' ? '\t' : ','; return clean(v.data).split('\n').map(line => line.split(delim).map(x => { const t = x.replace(/"/g, '""'); return /[",\n\t]/.test(t) ? '"' + t + '"' : t; }).join(out)).join('\n'); });
  add('data-url-encode', 'URLエンコード', 'データ・変換', '文字列をURL用にエンコードします。', [area('text', '文字列', '日本語の検索語')], v => encodeURIComponent(required(v.text, '文字列')));
  add('data-url-decode', 'URLデコード', 'データ・変換', 'URLエンコードされた文字列を元に戻します。', [area('text', 'エンコードされた文字列', '%E6%97%A5%E6%9C%AC%E8%AA%9E')], v => { try { return decodeURIComponent(required(v.text, '文字列').replace(/\+/g, '%20')); } catch (_) { throw new Error('URLエンコード形式を確認してください。'); } });
  add('data-base64-encode', 'Base64エンコード', 'データ・変換', 'UTF-8文字列をBase64に変換します。', [area('text', '文字列', 'Foamia Chat')], v => { const s = required(v.text, '文字列'); const bytes = new TextEncoder().encode(s); let bin = ''; bytes.forEach(b => bin += String.fromCharCode(b)); return btoa(bin); });
  add('data-base64-decode', 'Base64デコード', 'データ・変換', 'Base64文字列をUTF-8として復号します。', [area('text', 'Base64文字列', 'Rm9hbWlhIENoYXQ=')], v => { try { const bin = atob(required(v.text, 'Base64')); const bytes = Uint8Array.from(bin, c => c.charCodeAt(0)); return new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch (_) { throw new Error('有効なUTF-8 Base64文字列を入力してください。'); } });
  add('data-uuid', 'UUID生成', 'データ・変換', 'ランダムUUID v4を生成します。', [], (v, ctx = {}) => { const r = ctx.random || Math.random; const hex = n => Math.floor(r() * 16).toString(16); return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const n = parseInt(hex(0), 16); return (c === 'x' ? n : (n & 3 | 8)).toString(16); }); });
  add('data-json-validate', 'JSON検証', 'データ・変換', 'JSONの有効性と最上位のデータ型を確認します。', [area('json', 'JSON', '{"ok":true}')], v => { const o = JSON.parse(required(v.json, 'JSON')); const type = Array.isArray(o) ? '配列' : o === null ? 'null' : typeof o; const count = o && typeof o === 'object' ? Object.keys(o).length : 0; return `JSONは有効です。\n最上位の型：${type}\n要素・プロパティ数：${count}`; });

  // SNS・発信 (10)
  add('social-hashtags', 'ハッシュタグ案', 'SNS・発信', 'キーワードをハッシュタグに整えます。', [area('words', 'キーワード（1行に1つ）', 'Foamia\nチャット\nプログラミング')], v => splitItems(v.words).map(x => '#' + x.replace(/\s+/g, '').replace(/[＃#]/g, '').replace(/[^\p{L}\p{N}_]/gu, '')).filter(x => x.length > 1).join(' '));
  add('social-caption', '投稿キャプション', 'SNS・発信', '内容とトーンから短い投稿文を作ります。', [text('topic', '投稿テーマ', '今日の制作'), select('tone', 'トーン', [['friendly', '親しみやすく'], ['formal', '丁寧に'], ['short', '短く']], { defaultValue: 'friendly' }), area('detail', '伝えたいこと', '今日やったこと')], v => { const lead = v.tone === 'formal' ? '本日の内容を共有します。' : v.tone === 'short' ? '今日の記録：' : '今日はこんなことをしました！'; return `${lead}\n【${required(v.topic, '投稿テーマ')}】\n${required(v.detail, '内容')}\n#${clean(v.topic).replace(/\s/g, '')}`; });
  add('social-title', 'タイトル案を作成', 'SNS・発信', '内容に合うタイトルの型を3つ提案します。', [text('topic', '内容・テーマ', '新しい機能を公開')], v => { const t = required(v.topic, 'テーマ'); return `1. ${t}のお知らせ\n2. ${t}を使ってみた\n3. ${t}でできること`; });
  add('social-event', 'イベント告知投稿', 'SNS・発信', 'イベント情報を短い告知文にします。', [text('name', 'イベント名', 'オンライン交流会'), text('date', '開催日時', '12月20日 20:00'), text('link', '案内URL（任意）', 'https://example.com')], v => `📢 ${required(v.name, 'イベント名')}\n日時：${required(v.date, '開催日時')}${clean(v.link) ? '\n詳細：' + clean(v.link, 300) : ''}\n興味のある方はぜひご参加ください！`);
  add('social-bio', 'プロフィール紹介文', 'SNS・発信', '活動内容と関心からプロフィール文を作ります。', [text('name', '表示名', 'Foamia'), text('activity', '活動内容', 'Webサービス制作'), text('interest', '関心のあること', 'プログラミング・デザイン')], v => `${required(v.name, '表示名')}｜${required(v.activity, '活動内容')}\n関心：${required(v.interest, '関心')}`);
  add('social-quote', '引用カード用テキスト', 'SNS・発信', '引用文と出典をまとめます。', [area('quote', '引用文', '引用したい文章'), text('source', '出典', '出典名・URL')], v => `> ${required(v.quote, '引用文').replace(/\n/g, '\n> ')}\n\n— ${required(v.source, '出典')}`);
  add('social-tags', 'タグ一覧整理', 'SNS・発信', 'タグを重複削除して一覧にします。', [area('tags', 'タグ（空白・カンマ・改行区切り）', '#news, #chat, #news')], v => [...new Set(splitItems(v.tags).map(x => x.replace(/^#/, '')))].map(x => '#' + x).join(' '));
  add('social-schedule', '投稿スケジュール案', 'SNS・発信', '投稿テーマを曜日・順番付きで並べます。', [area('topics', '投稿テーマ（1行に1つ）', 'サービス紹介\n使い方\nアップデート')], v => `【投稿スケジュール案】\n${splitLines(v.topics).map((x, i) => `${['月','火','水','木','金','土','日'][i % 7]}：${x}`).join('\n')}`);
  add('social-community-faq', 'コミュニティFAQ', 'SNS・発信', 'よくある質問と回答のひな形を作ります。', [text('question', '質問', '参加方法は？'), area('answer', '回答', '参加方法を説明')], v => `【よくある質問】\nQ. ${required(v.question, '質問')}\nA. ${required(v.answer, '回答')}`);
  add('social-thanks', 'フォロワー・参加者へのお礼', 'SNS・発信', '感謝を伝える短いメッセージを作ります。', [text('group', '相手', '参加してくれた皆さん'), text('reason', '感謝したいこと', 'イベントへの参加')], v => `${required(v.group, '相手')}、${required(v.reason, '理由')}ありがとうございます。これからもよろしくお願いします！`);

  // 便利ツール (10)
  add('util-html-escape', 'HTMLエスケープ', '便利ツール', 'HTMLで特別な意味を持つ文字を置き換えます。', [area('text', '文字列', '<script>alert(1)</script>')], v => required(v.text, '文字列').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'));
  add('util-markdown-link', 'Markdownリンク作成', '便利ツール', 'タイトルとHTTPS URLからリンク表記を作ります。', [text('label', '表示名', 'Foamia Chat'), text('url', 'URL', 'https://foamia.web.app')], v => { let u; try { u = new URL(required(v.url, 'URL')); } catch (_) { throw new Error('正しいURLを入力してください。'); } if (u.protocol !== 'https:') throw new Error('HTTPSのURLを入力してください。'); return `[${required(v.label, '表示名').replace(/[\[\]]/g, '')}](${u.href})`; });
  add('util-markdown-table', 'Markdown表作成', '便利ツール', '列名と行データからMarkdown表を作ります。', [text('headers', '列名（|区切り）', '名前|役割'), area('rows', 'データ（|区切りで1行ずつ）', '太郎|開発\n花子|デザイン')], v => { const h = clean(v.headers).split('|').map(x => x.trim()); if (h.length < 2 || h.length > 8) throw new Error('列名は2〜8列にしてください。'); const rows = splitLines(v.rows).map(x => x.split('|').map(y => y.trim())); if (rows.some(r => r.length !== h.length)) throw new Error('各行の列数を列名と合わせてください。'); const esc = x => x.replace(/\|/g, '\\|'); return `| ${h.map(esc).join(' | ')} |\n| ${h.map(() => '---').join(' | ')} |\n${rows.map(r => `| ${r.map(esc).join(' | ')} |`).join('\n')}`; });
  add('util-color-contrast', '色のコントラスト確認', '便利ツール', '前景色と背景色のWCAGコントラスト比を計算します。', [text('fg', '文字色（HEX）', '#111111'), text('bg', '背景色（HEX）', '#FFFFFF')], v => { const rgb = s => { const h = required(s, '色').replace(/^#/, ''); if (!/^(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(h)) throw new Error('色は #RGB または #RRGGBB で入力してください。'); const x = h.length === 3 ? h.split('').map(c => c + c).join('') : h; return [0,2,4].map(i => parseInt(x.slice(i, i+2), 16) / 255).map(c => c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4)); }; const lum = s => { const a = rgb(s); return .2126*a[0] + .7152*a[1] + .0722*a[2]; }; const a = lum(v.fg), b = lum(v.bg), r = (Math.max(a,b)+.05)/(Math.min(a,b)+.05); return `コントラスト比：**${r.toFixed(2)}:1**\n通常テキスト AA：${r >= 4.5 ? '合格' : '不合格'}\n大きな文字 AA：${r >= 3 ? '合格' : '不合格'}\n※色覚・実際の表示環境も確認してください。`; });
  add('util-byte-count', 'UTF-8バイト数', '便利ツール', '文字列のUTF-8データサイズを調べます。', [area('text', '文字列', 'Foamia Chat')], v => { const s = required(v.text, '文字列'); return `文字数：${Array.from(s).length}\nUTF-8サイズ：${new TextEncoder().encode(s).length} bytes`; });
  add('util-cm-inch', 'cm・inch変換', '便利ツール', 'センチメートルとインチを相互変換します。', [number('value', '数値', '10'), select('direction', '変換方向', [['cm-inch', 'cm → inch'], ['inch-cm', 'inch → cm']], { defaultValue: 'cm-inch' })], v => { const x = num(v.value, '数値', 0, 1e9); return v.direction === 'inch-cm' ? `${fmt(x)} inch = **${fmt(x * 2.54)} cm**` : `${fmt(x)} cm = **${fmt(x / 2.54)} inch**`; });
  add('util-celsius-fahrenheit', '温度変換', '便利ツール', '摂氏と華氏を相互変換します。', [number('value', '温度', '25', { min: -273.15, max: 100000 }), select('direction', '変換方向', [['c-f', '℃ → ℉'], ['f-c', '℉ → ℃']], { defaultValue: 'c-f' })], v => { const x = num(v.value, '温度', -100000, 100000); return v.direction === 'f-c' ? `${x}℉ = **${fmt((x - 32) * 5 / 9)}℃**` : `${x}℃ = **${fmt(x * 9 / 5 + 32)}℉**`; });
  add('util-minutes-hours', '分・時間変換', '便利ツール', '分を時間と分に分けて表示します。', [number('minutes', '分', '135', { min: 0, max: 1e9 })], v => { const m = num(v.minutes, '分', 0, 1e9); return `${m}分 = **${Math.floor(m / 60)}時間${m % 60}分**`; });
  add('util-regex-escape', '正規表現エスケープ', '便利ツール', '検索語を正規表現で安全に扱える形にします。', [text('text', '検索語', 'foo.bar (test)')], v => required(v.text, '検索語').replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  add('util-text-diff', '文章の差分比較', '便利ツール', '2つの文章を行単位で比較します。', [area('before', '変更前', '前の文章'), area('after', '変更後', '新しい文章')], v => { const a = splitLines(v.before), b = splitLines(v.after), setB = new Set(b), setA = new Set(a); const removed = a.filter(x => !setB.has(x)), added = b.filter(x => !setA.has(x)); return `【差分】\n${removed.map(x => '- ' + x).join('\n') || '削除：なし'}\n${added.map(x => '+ ' + x).join('\n') || '追加：なし'}\n\n変更前：${a.length}行 / 変更後：${b.length}行`; });
  add('util-text-slug', 'URL用スラッグ作成', '便利ツール', '英数字のタイトルを小文字・ハイフン区切りにします。', [text('title', 'タイトル', 'My New Project 2026')], v => required(v.title, 'タイトル').normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) || 'untitled');

  const byId = Object.create(null);
  for (const w of widgets) {
    if (byId[w.id]) throw new Error('Duplicate widget id: ' + w.id);
    byId[w.id] = w;
  }
  function execute(id, values, context) {
    const w = byId[id];
    if (!w) throw new Error('ウィジェットが見つかりません。');
    const result = String(w.run(values || {}, context || {}));
    if (!result.trim()) throw new Error('結果を作成できませんでした。');
    if (Array.from(result).length > 1800) return Array.from(result).slice(0, 1790).join('') + '…（長いため省略）';
    return result;
  }
  return { version: '1.0.0', widgets, byId, categories: [...new Set(widgets.map(w => w.category))], execute };
});

/* 言語を切り替えても日本語のままだったボタンの説明を翻訳する */
(function(){'use strict';
var T={ja:['フレンド','このルームをお気に入りに登録','タップして今すぐ最新にする','メッセージを検索','このルームのメニュー'],
en:['Friends','Add this room to favorites','Tap to refresh now','Search messages','Room menu'],
zh:['好友','收藏此房间','点按立即刷新','搜索消息','房间菜单'],'zh-TW':['好友','收藏此房間','點按立即更新','搜尋訊息','房間選單'],
ko:['친구','이 방을 즐겨찾기에 추가','눌러서 지금 새로고침','메시지 검색','방 메뉴'],es:['Amigos','Añadir la sala a favoritos','Toca para actualizar','Buscar mensajes','Menú de la sala'],
fr:['Amis','Ajouter le salon aux favoris','Toucher pour actualiser','Rechercher des messages','Menu du salon'],de:['Freunde','Raum zu Favoriten hinzufügen','Tippen zum Aktualisieren','Nachrichten suchen','Raummenü']};
function apply(){var to=T[(window.__fmUi&&window.__fmUi.lang())||'ja'];if(!to)return;
document.querySelectorAll('button[title]').forEach(function(b){for(var k in T){var i=T[k].indexOf(b.title);if(i>=0){if(to[i]!==b.title)b.title=to[i];return}}})}
function init(){new MutationObserver(apply).observe(document.body,{subtree:true,attributes:true,attributeFilter:['title']});
document.addEventListener('change',function(e){if(/lang/i.test(e.target.id||''))setTimeout(apply,60)},true);setTimeout(apply,2500)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
