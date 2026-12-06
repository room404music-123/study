(() => {
  const style = document.createElement('style');
  style.textContent = `
    .story-section{width:100%;max-width:440px;margin-top:20px;background:var(--panel);border:2px solid rgba(6,214,160,.28);border-radius:24px;padding:20px;text-align:left}
    .story-section h2{text-align:center;margin:0 0 6px;color:var(--gold)}
    .story-sub{text-align:center;color:#aaa;font-size:.82rem;margin-bottom:16px}
    .story-list{display:grid;gap:9px}
    .story-episode{width:100%;text-align:left;background:#302940;color:var(--text);padding:13px 15px;border:1px solid rgba(255,255,255,.1);border-radius:14px}
    .story-episode:disabled{opacity:.45;cursor:not-allowed}
    .story-episode small{display:block;color:#bbb;font-weight:400;margin-top:4px}
    .story-reader{display:none;margin-top:15px;background:#15121e;border-radius:16px;padding:16px;max-height:65vh;overflow:auto;line-height:1.85}
    .story-reader h3{color:var(--gold);text-align:center;margin:0 0 14px}
    .story-line{margin:0 0 12px;white-space:pre-wrap}
    .story-line b{color:#ff9ab8}
    .story-scene{color:#9e9ab0;text-align:center;margin:18px 0;font-size:.88rem}
    .story-close{width:100%;margin-top:12px;background:#39334a;color:#fff}
  `;
  document.head.appendChild(style);

  const episodes = [
    {
      id: 1, title: '春、まだ見ぬ相棒', unlock: 1,
      lines: [
        ['scene','入学式の日。芽衣は両親と一緒に学校へ向かい、初めての校舎に胸を躍らせる。'],
        ['芽衣','わああ……！ 写真で見るのと全然違う！'],
        ['母','そんなに驚くこと？'],
        ['芽衣','だって、ここで三年間過ごすんだよね。本当に入学するんだ、私！'],
        ['scene','式では、すべての生徒に妖精の卵が与えられることが説明された。孵化の時期はそれぞれ違い、妖精は生徒の大切なパートナーになるという。'],
        ['校長','周囲の卵が先に孵化したとしても、焦る必要はありません。皆さんと妖精には、それぞれの出会いの時期があるのです。'],
        ['芽衣','私の卵には、どんな子がいるんだろう……！'],
        ['scene','式のあと、芽衣は新入生だけで教室へ移動する。クラスメイトとの自己紹介を終え、担任から卵を受け取った。'],
        ['担任','桜井芽衣さん。こちらがあなたの卵です。ケースも忘れずに受け取ってくださいね。'],
        ['芽衣','ありがとうございます！ 大切にします！'],
        ['芽衣','これが、私の妖精の卵……。本当に、この中にいるんだよね。'],
        ['scene','帰宅した芽衣は、卵をどこに置くか悩みながら、まだ見ぬパートナーに思いを馳せる。'],
        ['芽衣','まだ、わからないことだらけだけど……。きっと、楽しいことも大変なことも、いっぱいあるんだろうな。'],
        ['芽衣','その日まで、よろしくね！']
      ]
    },
    {
      id: 2, title: 'アイドル科の授業', unlock: 2,
      lines: [
        ['scene','入学式の翌朝。芽衣は少し早めに家を出た。昨日受け取った妖精の卵は、部屋の棚で静かに眠っている。'],
        ['芽衣','よし、忘れ物なし！ ……あっ、時間割！ 危ない危ない。'],
        ['母','昨日もらった資料、ちゃんと入れた？'],
        ['芽衣','入れたよ！ 今日は初めての授業だから、遅刻なんてできないもん。'],
        ['母','張り切るのはいいけれど、走って転ばないようにね。'],
        ['芽衣','わかってるって！ 行ってきます！'],
        ['scene','学校に到着した芽衣は、昨日の案内図を取り出して教室までの道を確かめる。まだ慣れない校舎に、少しだけ迷いそうになる。'],
        ['芽衣','えっと、この階段を上って……あれ？ こっちで合ってるよね？'],
        ['生徒','一年生？ 教室なら、この廊下をまっすぐだよ。'],
        ['芽衣','あっ、ありがとうございます！ 助かりました！'],
        ['生徒','どういたしまして。最初は迷うよね。'],
        ['芽衣','はい。早く覚えなきゃ！'],
        ['scene','教室では、昨日と同じ顔ぶれが少しずつ席に集まっていた。芽衣は自分の席に着き、配られた時間割をもう一度確認する。'],
        ['芽衣','一時間目は基礎表現……。どんなことをするんだろう？'],
        ['担任','皆さん、おはようございます。今日から授業が始まります。最初の時間は、基礎表現の授業です。'],
        ['生徒B','基礎表現って、歌とかダンスですか？'],
        ['担任','それも含まれます。ただし、今日は技術を競う授業ではありません。自分の身体や声を使って、相手に何かを伝えることを体験してもらいます。'],
        ['芽衣','伝えること……。'],
        ['担任','それでは、実習室へ移動しましょう。場所は配布資料の校内図で確認してください。'],
        ['芽衣','実習室って、どこだっけ……。ええと、二階の奥！'],
        ['scene','実習室には、広い鏡と簡単な音響設備が並んでいた。生徒たちは指定された位置に立ち、先生の説明を待つ。'],
        ['講師','おはようございます。今日の授業を担当します。まず、皆さんに一つ質問です。アイドルにとって、一番大切なものは何だと思いますか？'],
        ['生徒C','歌唱力だと思います！'],
        ['生徒D','ダンスです。ステージで目を引くには必要だと思います。'],
        ['生徒B','表情とか、ファンの人への対応も大事じゃないですか？'],
        ['講師','どれも大切ですね。では、正解は一つでしょうか？'],
        ['芽衣','うーん……。'],
        ['講師','アイドルの表現に、全員に共通する一つだけの正解はありません。歌が得意な人もいれば、踊りで魅せる人もいる。言葉や表情で心を動かす人もいます。'],
        ['講師','今日の課題は、短い言葉を声に出して伝えることです。同じ言葉でも、伝え方によって受け取る印象は変わります。'],
        ['芽衣','声の出し方だけで、そんなに変わるのかな？'],
        ['講師','まずは、全員で同じ一文を読んでみましょう。「明日も、ここで会いましょう」。'],
        ['生徒たち','明日も、ここで会いましょう。'],
        ['講師','では、次は相手に向けて伝えるつもりで。目の前にいる人に、また会いたいと思ってもらえるように。'],
        ['芽衣','明日も、ここで会いましょう！'],
        ['講師','桜井さん、ずいぶん元気ですね。'],
        ['芽衣','あっ、はい！ なんか、元気に言ったほうがいいかなって思って！'],
        ['講師','その考えも一つです。ただ、声を大きくすることだけが伝えることではありません。相手にどんな気持ちになってほしいか、少し考えてみましょう。'],
        ['芽衣','相手に、どんな気持ちに……。'],
        ['講師','嬉しくなってほしいのか、安心してほしいのか。それによって、声の速さや表情も変わるはずです。'],
        ['芽衣','そっか。同じ言葉でも、気持ちを考えるんだ。'],
        ['scene','生徒たちは二人組になり、交代で言葉を伝える練習を始めた。芽衣も近くの生徒と組み、何度か言い方を変えてみる。'],
        ['芽衣','じゃあ、もう一回やってみてもいい？ 今度は、少しゆっくり言ってみるね。'],
        ['生徒B','うん。さっきより、落ち着いて聞こえるかも。'],
        ['芽衣','本当？ よかった！ じゃあ、次は笑顔も意識してみようかな。'],
        ['生徒B','それ、いいと思う！'],
        ['scene','授業の終わり。講師は生徒たちに、今日気づいたことを一つずつ発表するよう促した。'],
        ['講師','今日の授業で、何か発見はありましたか？'],
        ['芽衣','はい！ 私は、伝えるって、ただ大きな声で話すことじゃないんだなって思いました。相手にどう届くかを考えるのも、表現なんですね。'],
        ['講師','いい気づきですね。これからの授業でも、その視点を忘れないでください。'],
        ['芽衣','はい！'],
        ['scene','教室へ戻る廊下。芽衣は、さっきの授業を思い返しながら歩いていた。'],
        ['芽衣','歌もダンスも、もちろん頑張りたい。でも、それだけじゃないんだ……。'],
        ['芽衣','私にできる表現って、どんなものなんだろう？'],
        ['scene','まだ答えは見つからない。それでも、芽衣の学校生活は、確かに動き始めていた。']
      ]
    }
  ];

  const section = document.createElement('section');
  section.className = 'story-section';
  section.innerHTML = '<h2>メインストーリー</h2><div class="story-sub">勉強してレベルアップすると、新しいエピソードが解放されます。</div><div class="story-list" id="storyList"></div><div class="story-reader" id="storyReader"><div id="storyContent"></div><button class="story-close" id="storyClose">エピソード一覧へ戻る</button></div>';
  document.querySelector('.gacha-section').after(section);

  const list = section.querySelector('#storyList');
  const reader = section.querySelector('#storyReader');
  const content = section.querySelector('#storyContent');
  const close = section.querySelector('#storyClose');

  function currentLevel() {
    try { return Math.max(1, Number(JSON.parse(localStorage.getItem('dopaStudyData') || '{}').level) || 1); }
    catch (_) { return 1; }
  }
  function renderList() {
    list.innerHTML = '';
    episodes.forEach(ep => {
      const unlocked = currentLevel() >= ep.unlock;
      const button = document.createElement('button');
      button.className = 'story-episode';
      button.disabled = !unlocked;
      button.innerHTML = (unlocked ? '▶ ' : '🔒 ') + '第' + ep.id + '話「' + ep.title + '」<small>' + (unlocked ? '読む' : 'Lv.' + ep.unlock + 'で解放') + '</small>';
      button.addEventListener('click', () => openEpisode(ep));
      list.appendChild(button);
    });
  }
  function openEpisode(ep) {
    content.innerHTML = '<h3>第' + ep.id + '話「' + ep.title + '」</h3>';
    ep.lines.forEach(line => {
      const p = document.createElement('p');
      if (line[0] === 'scene') {
        p.className = 'story-scene';
        p.textContent = '（' + line[1] + '）';
      } else {
        p.className = 'story-line';
        const name = document.createElement('b');
        name.textContent = line[0] + '「';
        p.appendChild(name);
        p.appendChild(document.createTextNode(line[1] + '」'));
      }
      content.appendChild(p);
    });
    list.style.display = 'none';
    reader.style.display = 'block';
    reader.scrollTop = 0;
  }
  close.addEventListener('click', () => {
    reader.style.display = 'none';
    list.style.display = 'grid';
    renderList();
  });
  window.addEventListener('storage', renderList);
  const originalSaveState = window.saveState;
  renderList();
})();
