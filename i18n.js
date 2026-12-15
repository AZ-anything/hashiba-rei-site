// 画面の文の切り替え（index.html / bl.html 共通）。
// ここに全言語の文を置く。作品名・サークル名は訳さない。
// ジャンル名の訳は i18n-genres.js。
(function(){
  const LANGS = { ja:'日本語', en:'English', 'zh-CN':'简体中文', 'zh-TW':'繁體中文', ko:'한국어' };
  const ORDER = ['ja','en','zh-CN','zh-TW','ko'];
  const DL_LOCALE = { en:'en_US', 'zh-CN':'zh_CN', 'zh-TW':'zh_TW', ko:'ko_KR' };
  const KEY = 'reivox_lang';

  // 並びは ORDER と同じ: ja, en, zh-CN, zh-TW, ko
  const M = {
    title_main:['ReiVox | 羽柴礼','ReiVox | Hashiba Rei','ReiVox | 羽柴礼','ReiVox | 羽柴礼','ReiVox | 하시바 레이'],
    title_bl:['ReiVox BL | 羽柴令','ReiVox BL | Hashiba Rei','ReiVox BL | 羽柴令','ReiVox BL | 羽柴令','ReiVox BL | 하시바 레이'],
    age_text:['当サイトは18歳以上を対象とした<br>表現を含みます。','This site contains adult content<br>for ages 18 and over.','本站包含仅面向<br>18岁以上人士的内容。','本站包含僅限<br>18歲以上人士觀看的內容。','이 사이트에는 성인(18세 이상) 대상<br>콘텐츠가 포함되어 있습니다.'],
    age_q:['あなたは18歳以上ですか？','Are you 18 or older?','您是否已年满18岁？','您是否已年滿18歲？','18세 이상이신가요?'],
    age_yes:['はい（18歳以上）','Yes (18+)','是（18+）','是（18+）','예 (18+)'],
    age_no:['いいえ','No','否','否','아니요'],
    age_note:['「いいえ」を選ぶとYouTubeチャンネルへ移動します','Choosing “No” takes you to the YouTube channel.','选择“否”将前往YouTube频道','選擇「否」將前往YouTube頻道','‘아니요’를 선택하면 YouTube 채널로 이동합니다'],
    nav_pickup:['新着・予告','New & Upcoming','新作・预告','新作・預告','신작・예고'],
    nav_otome:['乙女向け作品','Otome Works','乙女向作品','乙女向作品','여성향 작품'],
    nav_otome_s:['乙女向け','Otome','乙女向','乙女向','여성향'],
    nav_bl:['BL作品','BL Works','BL作品','BL作品','BL 작품'],
    badge:['18禁声優 / Voice Actor','18+ Voice Actor','18禁声优 / Voice Actor','18禁聲優 / Voice Actor','18금 성우 / Voice Actor'],
    bio_main:['ひょんなことから18禁声優になった人です。<br>主に喘いだりはぁはぁしてるので18歳未満の方は数年後にまたお会いしましょう。','By a strange twist of fate, I became an 18+ voice actor.<br>It’s mostly moaning and heavy breathing, so if you’re under 18, see you in a few years.','机缘巧合之下成了18禁声优。<br>主要工作是娇喘和喘粗气，未满18岁的朋友我们几年后再见吧。','因緣際會之下成了18禁聲優。<br>主要工作是嬌喘和喘粗氣，未滿18歲的朋友我們幾年後再見吧。','어쩌다 보니 18금 성우가 된 사람입니다.<br>주로 신음하거나 헐떡이고 있으니 18세 미만이신 분은 몇 년 뒤에 다시 만나요.'],
    bio_bl:['BL作品の声優・羽柴令名義のページです。<br>18歳未満の方は数年後にまたお会いしましょう。','This page covers my BL work, credited as Hashiba Rei (羽柴令).<br>If you’re under 18, see you in a few years.','这里是以“羽柴令”名义出演的BL作品页面。<br>未满18岁的朋友我们几年后再见吧。','這裡是以「羽柴令」名義演出的BL作品頁面。<br>未滿18歲的朋友我們幾年後再見吧。','‘羽柴令’ 명의로 출연한 BL 작품 페이지입니다.<br>18세 미만이신 분은 몇 년 뒤에 다시 만나요.'],
    to_bl:['BL作品（羽柴令）はこちら','BL works (羽柴令)','BL作品（羽柴令）','BL作品（羽柴令）','BL 작품 (羽柴令)'],
    to_otome:['乙女向け作品（羽柴礼）はこちら','Otome works (羽柴礼)','乙女向作品（羽柴礼）','乙女向作品（羽柴礼）','여성향 작품 (羽柴礼)'],
    to_request:['出演依頼はこちら','Commissions (Japanese only)','配音委托（仅日语）','配音委託（僅日文）','출연 의뢰 (일본어)'],
    marshmallow:['マシュマロ','Marshmallow (Q&A)','棉花糖（匿名提问）','棉花糖（匿名提問）','마시멜로 (익명 질문)'],
    gift:['ギフトを贈る','Send a gift','赠送礼物','贈送禮物','선물 보내기'],
    pickup_h:['予告・新着作品','New & Upcoming','预告・新作','預告・新作','예고・신작'],
    works_sub:['出演作品一覧','Voice work credits','出演作品一览','演出作品一覽','출연 작품 목록'],
    works_sub_bl:['BL出演作品一覧（羽柴令 名義）','BL voice work (credited as 羽柴令)','BL出演作品一览（羽柴令 名义）','BL演出作品一覽（羽柴令 名義）','BL 출연 작품 목록 (羽柴令 명의)'],
    audio_note:['','Voices are in Japanese. Titles and circle names are kept in Japanese so you can search for them on the stores.','作品语音为日语。作品名和社团名保留日文，方便在商店中搜索。','作品語音為日文。作品名與社團名保留日文，方便在商店中搜尋。','음성은 일본어입니다. 스토어에서 검색할 수 있도록 작품명과 서클명은 일본어 그대로 표시합니다.'],
    search_ph:['タイトル・サークル名・ジャンルで検索…','Search title, circle or genre…','搜索作品名・社团・类型…','搜尋作品名・社團・類型…','작품명・서클・장르 검색…'],
    all:['すべて','All','全部','全部','전체'],
    f_released:['販売中','Available now','销售中','販售中','판매 중'],
    f_upcoming:['予告・近日発売','Upcoming','预告・即将发售','預告・即將發售','예고・발매 예정'],
    f_own:['はねしば','Own circle (はねしば)','个人社团（はねしば）','個人社團（はねしば）','개인 서클 (はねしば)'],
    f_other:['他サークル出演','Other circles','其他社团','其他社團','다른 서클'],
    s_new:['新着順','Newest','最新发售','最新發售','최신순'],
    s_date_asc:['発売日が古い順','Oldest','最早发售','最早發售','오래된순'],
    s_price_asc:['価格が安い順','Price: low to high','价格从低到高','價格由低到高','낮은 가격순'],
    s_price_desc:['価格が高い順','Price: high to low','价格从高到低','價格由高到低','높은 가격순'],
    s_off_desc:['割引率が高い順','Biggest discount','折扣最大','折扣最多','할인율 높은순'],
    s_review_desc:['レビューが多い順','Most reviews','评论最多','評論最多','리뷰 많은순'],
    s_circle:['サークル順','By circle','按社团','依社團','서클순'],
    genre_label:['ジャンル・タグで絞り込む','Filter by genre','按类型筛选','依類型篩選','장르로 좁히기'],
    more:['更に表示','Show more','显示更多','顯示更多','더 보기'],
    count:['{a} / {b}件表示中','Showing {a} of {b}','已显示 {a} / {b} 件','已顯示 {a} / {b} 件','{b}개 중 {a}개 표시'],
    updated:['{d} JST 更新','Updated {d} JST','更新于 {d} JST','更新於 {d} JST','{d} JST 업데이트'],
    no_works:['該当する作品がありません','No matching works','没有符合条件的作品','沒有符合條件的作品','해당하는 작품이 없습니다'],
    no_pickup:['現在ピックアップ作品はありません','No new or upcoming works right now','目前没有新作或预告','目前沒有新作或預告','현재 신작이나 예고 작품이 없습니다'],
    st_announced:['予告','Announced','预告','預告','예고'],
    st_upcoming:['近日発売','Coming soon','即将发售','即將發售','발매 예정'],
    st_preorder:['予約受付中','Pre-order','预购中','預購中','예약 중'],
    st_released:['販売中','Available now','销售中','販售中','판매 중'],
    st_ended:['販売終了','No longer sold','已停售','已停售','판매 종료'],
    rel_period:['発売時期：{d}','Release: {d}','发售时间：{d}','發售時間：{d}','발매 시기: {d}'],
    rel_tba:['発売日未定','Release date TBA','发售日未定','發售日未定','발매일 미정'],
    rel_date:['発売日：{d}','Released: {d}','发售日：{d}','發售日：{d}','발매일: {d}'],
    rel_plan:['発売日：{d}','Release date: {d}','发售日：{d}','發售日：{d}','발매일: {d}'],
    view_on:['{s}で見る','View on {s}','前往 {s}','前往 {s}','{s}에서 보기'],
    store:['ストア','Store','商店','商店','스토어'],
    yt_sub:['最新の動画','Latest videos','最新视频','最新影片','최신 동영상'],
    yt_videos:['動画','Videos','视频','影片','동영상'],
    yt_utatte:['歌ってみた','Song covers','翻唱','翻唱','노래 커버'],
    yt_lives:['ライブ','Live','直播','直播','라이브'],
    yt_shorts:['ショート','Shorts','Shorts','Shorts','쇼츠'],
    yt_more:['チャンネルをもっと見る','Visit the channel','前往频道','前往頻道','채널 보러 가기'],
    yt_join:['メンバーになる','Become a member','加入会员','加入會員','멤버십 가입'],
    yt_members:['メンバー限定','Members only','会员专享','會員專屬','멤버십 전용'],
    yt_none:['動画がありません','No videos','暂无视频','暫無影片','동영상이 없습니다'],
    yt_all:['すべて表示（残り{n}件）','Show all ({n} more)','显示全部（还有{n}个）','顯示全部（還有{n}部）','모두 보기 (나머지 {n}개)'],
    yt_err:['動画の読み込みに失敗しました。','Could not load the videos.','视频加载失败。','影片載入失敗。','동영상을 불러오지 못했습니다.'],
    yt_err_link:['YouTubeチャンネルはこちら','Open the YouTube channel','前往YouTube频道','前往YouTube頻道','YouTube 채널로 이동'],
    ft_bl:['BL作品（羽柴令）','BL works (羽柴令)','BL作品（羽柴令）','BL作品（羽柴令）','BL 작품 (羽柴令)'],
    ft_otome:['乙女向け作品（羽柴礼）','Otome works (羽柴礼)','乙女向作品（羽柴礼）','乙女向作品（羽柴礼）','여성향 작품 (羽柴礼)'],
    ft_request:['ご依頼について','Commissions (Japanese only)','配音委托（仅日语）','配音委託（僅日文）','출연 의뢰 (일본어)'],
    lang_label:['表示する言語','Language','语言','語言','언어'],
  };

  function match(tag){
    const s = String(tag||'').toLowerCase();
    if(/^ja\b/.test(s)) return 'ja';
    if(/^en\b/.test(s)) return 'en';
    if(/^ko\b/.test(s)) return 'ko';
    if(/^zh\b/.test(s)) return /hant|tw|hk|mo/.test(s) ? 'zh-TW' : 'zh-CN';
    return '';
  }
  function detect(){
    const q = match(new URLSearchParams(location.search).get('lang'));
    if(q) return q;
    try{ const s = localStorage.getItem(KEY); if(LANGS[s]) return s; }catch(e){}
    // Googlebot のブラウザは英語設定なので、日本語の検索結果が英語に変わらないよう原文のまま見せる
    if(/bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent)) return 'ja';
    for(const l of (navigator.languages||[navigator.language])){ const m = match(l); if(m) return m; }
    return 'en';
  }

  let lang = detect();

  function t(key, vars){
    const m = M[key];
    if(!m){ console.error('i18n: 文が無い', key); return key; }
    return m[ORDER.indexOf(lang)].replace(/\{(\w+)\}/g, (_, k) => vars && vars[k] != null ? vars[k] : '');
  }
  function genre(g){
    const r = lang !== 'ja' && window.GENRE_I18N && window.GENRE_I18N[g];
    return r ? r[ORDER.indexOf(lang)-1] : g;
  }
  function date(y, m, d){
    if(lang === 'ja') return (y ? `${y}年` : '') + `${m}月` + (d ? `${d}日` : '');
    const o = { timeZone:'UTC', month: lang === 'en' ? 'short' : 'long' };
    if(y) o.year = 'numeric';
    if(d) o.day = 'numeric';
    return new Intl.DateTimeFormat(lang === 'en' ? 'en-US' : lang, o).format(new Date(Date.UTC(y||2024, m-1, d||1)));
  }
  // 「12月21日」「5月下旬」など、DLsite の予告ページの書き方を訳す。読めない形は原文のまま
  function period(s){
    if(lang === 'ja') return s;
    const m = String(s).match(/^(?:(\d{4})年)?(\d{1,2})月(?:(\d{1,2})日|(上旬|中旬|下旬))?$/);
    if(!m) return s;
    const base = date(+m[1]||0, +m[2], +m[3]||0);
    if(!m[4]) return base;
    const i = ['上旬','中旬','下旬'].indexOf(m[4]);
    if(lang === 'en') return ['Early','Mid','Late'][i] + ' ' + base;
    if(lang === 'ko') return base + ' ' + ['초순','중순','하순'][i];
    return base + m[4];
  }
  // 中国語では「¥」が人民元にも見えるので、日本語以外は JP¥ と書く
  function price(n){ return (lang === 'ja' ? '¥' : 'JP¥') + n.toLocaleString('en-US'); }
  // アフィリエイトのリンク(dlaf.jp)は言語を付けても途中で消えるので、直リンクにだけ付ける
  function storeUrl(u){
    return lang !== 'ja' && /^https:\/\/www\.dlsite\.com\/.+\.html$/.test(u) ? u + '/?locale=' + DL_LOCALE[lang] : u;
  }

  function apply(){
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
    document.querySelectorAll('[data-i18n-html]').forEach(e => { e.innerHTML = t(e.dataset.i18nHtml); });
    document.querySelectorAll('[data-i18n-ph]').forEach(e => { e.placeholder = t(e.dataset.i18nPh); });
    const page = document.documentElement.dataset.page;
    if(page) document.title = t('title_' + page);
    document.querySelectorAll('.lang-select').forEach(s => {
      if(!s.options.length){
        ORDER.forEach(l => { const o = new Option(LANGS[l], l); o.lang = l; s.add(o); });
        s.addEventListener('change', () => set(s.value));
      }
      s.value = lang;
      s.setAttribute('aria-label', t('lang_label'));
    });
  }
  function set(l){
    if(!LANGS[l]) return;
    lang = l;
    try{ localStorage.setItem(KEY, l); }catch(e){}
    apply();
    document.dispatchEvent(new Event('langchange'));
  }
  document.documentElement.lang = lang;
  window.I18N = { t, genre, date, period, price, storeUrl, apply, set, messages:M, order:ORDER, get lang(){ return lang; } };
})();
