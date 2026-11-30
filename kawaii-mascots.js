/* ふんわり絵本パステル・オリジナル8キャラクター＆応援ウィジェット */
(function () {
  const CHARS = {
    fox: {
      name: 'たんけんきつね',
      img: 'assets/chars/fox.png',
      lines: ['ぼうけん スタート！ がんばろう♪', 'すごいねっ！ はっけん だいせいこう☆', 'コンパスが せいかいを さしてるよ！', 'つぎの ステージへ しゅっぱつ♪']
    },
    bear: {
      name: 'うちゅうくま',
      img: 'assets/chars/bear.png',
      lines: ['キラキラ うちゅうへ いこうね☆', 'わぁっ！ おほしさまみたいに すごい♡', 'あせらず ゆっくりで だいじょうぶ♪', 'ばっちり！ ぎんが いちばん☆']
    },
    hamster: {
      name: 'やきゅうハム',
      img: 'assets/chars/hamster.png',
      lines: ['ホームラン ねらっちゃうぞー！', 'ナイスバッティング！ かっこいい☆', 'おおきい かずで ドカンと いこう！', 'そのちょうし！ つぎも ファイト♪']
    },
    traincat: {
      name: 'しゃしょうねこ',
      img: 'assets/chars/traincat.png',
      lines: ['しゅっぱつ しんこう〜！ ぽっぽー♪', 'じかん ぴったり！ さすがだね☆', 'つぎの えきまで がんばろうにゃん♪', 'だいせいこう！ はなまる きっぷ💮']
    },
    bunny: {
      name: 'うさぎちゃん',
      img: 'assets/chars/bunny.png',
      lines: ['いっしょに がんばろうね♡', 'すごーい！ とっても じょうず♪', 'きらきら〜☆ できたかな？', 'えらいねっ！ もういっかい あそぼ♡']
    },
    puppy: {
      name: 'こいぬちゃん',
      img: 'assets/chars/puppy.png',
      lines: ['ふわふわ〜♪ たのしいね！', 'クッキーみたいに あまくて さいこう♡', 'ゆっくり かんがえて みようね♪', 'わぁっ！ とっても じょうずだよ☆']
    },
    berryham: {
      name: 'いちごハム',
      img: 'assets/chars/berryham.png',
      lines: ['いちごみたいに きゅんっ♪ がんばろ！', 'やったねっ！ だいせいこう🍓', 'わくわく スピードアップだよ〜♪', 'はなまる まんてん！ すごいね♡']
    },
    mintcat: {
      name: 'ミントねこ',
      img: 'assets/chars/mintcat.png',
      lines: ['にゃん♪ ぴったり めざそう！', 'きらきら コイン 集めようね☆', 'じょうずに できたにゃん♡', 'つぎも いっしょに がんばるにゃん♪']
    }
  };

  // 後方互換用エイリアス（既存ページの data-mascot 指定にも対応）
  function withMarkup(c) {
    return {
      ...c,
      svg: `<img src="${c.img}" alt="${c.name}" class="kawaii-char-img">`
    };
  }

  const MASCOTS = {};
  Object.keys(CHARS).forEach(k => {
    MASCOTS[k] = withMarkup(CHARS[k]);
  });
  MASCOTS.mimi = MASCOTS.bunny;
  MASCOTS.fuwawan = MASCOTS.puppy;
  MASCOTS.milk = MASCOTS.mintcat;
  MASCOTS.pomkuma = MASCOTS.bear;

  window.KAWAII_CHARS = CHARS;
  window.KAWAII_MASCOTS = MASCOTS;

  // 各ゲームページに自動で応援マスコットを配置（TOPページ以外）
  function mountBuddy() {
    const buddyKey = document.body.dataset.mascot;
    if (!buddyKey || !MASCOTS[buddyKey]) return;

    const m = MASCOTS[buddyKey];
    const wrap = document.createElement('div');
    wrap.className = 'kawaii-buddy';
    wrap.innerHTML = `
      <div class="kawaii-bubble" id="kawaii-bubble">${m.lines[0]}</div>
      <button type="button" class="kawaii-mascot-btn" id="kawaii-mascot-btn" title="${m.name}をタップ！">
        <img src="${m.img}" alt="${m.name}" class="kawaii-char-img">
      </button>
    `;
    document.body.appendChild(wrap);

    const bubble = wrap.querySelector('#kawaii-bubble');
    const btn = wrap.querySelector('#kawaii-mascot-btn');
    let hideTimer = null;
    let lineIdx = 0;

    function speak(customText) {
      bubble.textContent = customText || m.lines[lineIdx % m.lines.length];
      lineIdx++;
      bubble.classList.add('show');
      btn.classList.remove('hop');
      void btn.offsetWidth;
      btn.classList.add('hop');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => bubble.classList.remove('show'), 2800);
    }

    btn.addEventListener('click', () => speak());
    setTimeout(() => speak(m.lines[0]), 650);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountBuddy);
  } else {
    mountBuddy();
  }
})();
