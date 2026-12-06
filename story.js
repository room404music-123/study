(() => {
  'use strict';
  const episodes = [
    {
      id: 1,
      title: '春、はじまりの日',
      chapter: 'PROLOGUE',
      unlockSeconds: 0,
      lines: [
        ['scene','school','入学式当日。春の光が差し込む、アイドル養成学校の正門前。','admission-still'],
        ['芽衣','わあ……！ 本当に来ちゃった。今日からここが、私の学校なんだ。'],
        ['母','「来ちゃった」って。自分で受験して、合格して、ずっと楽しみにしていたでしょう？'],
        ['芽衣','そうなんだけど！ 実際に校舎を目の前にすると、なんだか急に実感が湧いてきて。'],
        ['父','昨日の夜も、制服を何度も確認していたな。'],
        ['芽衣','だって、初日だよ？ それに、ここで出会う人たちと一緒に、これからいろんなことをするんだもん。'],
        ['母','楽しみなのはわかるけれど、まずは入学式ね。受付の時間もあるから行きましょう。'],
        ['芽衣','はーい！ ……あっ、待って。校舎の写真、一枚だけ撮っていい？'],
        ['父','一枚だけで済むかな。'],
        ['芽衣','済むよ！ たぶん！'],
        ['scene','写真を撮ってから、芽衣は両親と受付へ向かった。校内には新入生と保護者の姿があふれている。'],
        ['芽衣','すごい人……。みんな、今日から同じ一年生なんだよね。'],
        ['母','そうね。ここから、それぞれの学校生活が始まるのね。'],
        ['芽衣','友達、できるかな。'],
        ['父','最初からうまくやろうとしなくていい。まずは自分から挨拶してみたらどうだ？'],
        ['芽衣','うん。よし、頑張る！'],
        ['scene','受付を済ませた新入生は、保護者と別れて式場へ案内された。芽衣は両親に手を振り、指定された席に座る。'],
        ['芽衣','（うわ、急に静かになった……。さっきまで平気だったのに、ちょっと緊張してきたかも。）'],
        ['scene','やがて入学式が始まり、校長が壇上に立った。'],
        ['校長','新入生の皆さん、ご入学おめでとうございます。本校で過ごす日々が、皆さんにとって実りあるものになることを願っています。'],
        ['校長','本校では、歌やダンスなどの技術を磨くだけでなく、自分にしかできない表現を見つけ、それを誰かに届けることを大切にしています。'],
        ['芽衣','（自分にしかできない表現……。）'],
        ['校長','そして、皆さんの学校生活を共に歩むパートナーについて、お話しします。本校の生徒には、一人に一つ、未来のパートナーとなる妖精の卵が贈られます。'],
        ['芽衣','（妖精の卵……！）'],
        ['校長','卵が孵る時期は、一人ひとり異なります。すぐに孵ることもあれば、時間をかけてゆっくり目覚めることもあります。焦らず、自分のパートナーとの出会いを待ってください。'],
        ['校長','妖精は魔法を使い、皆さんの活動を支えてくれる大切な存在です。どうか、これから長い時間を共にする相手として、大切にしてください。'],
        ['芽衣','（どんな子が入っているんだろう。声は聞こえるのかな。どんな魔法を使うんだろう……！）'],
        ['scene','式は滞りなく進み、新入生代表の挨拶と校歌斉唱を終えて閉式となった。'],
        ['母','お疲れさま。緊張した？'],
        ['芽衣','ちょっとだけ。でも、校長先生のお話が面白かった！ 妖精の卵をもらえるんだって。'],
        ['父','妖精か。これから一緒に過ごすパートナーなんだな。'],
        ['芽衣','うん！ ただ、孵るタイミングはみんな違うんだって。すぐ会えるとは限らないみたい。'],
        ['母','その子のペースがあるのね。芽衣も楽しみに待ちましょう。'],
        ['芽衣','もちろん。どんな子でも、ちゃんと大切にするよ。'],
        ['scene','式の後、新入生はクラスごとに教室へ移動する。保護者は校門付近で待つことになり、芽衣は両親と別れた。'],
        ['父','教室までの案内をよく聞くんだぞ。'],
        ['芽衣','わかってるって。もう子どもじゃないんだから！'],
        ['母','帰りに連絡してね。'],
        ['芽衣','うん。行ってきます！'],
        ['scene','教室へ向かう廊下。新しい制服の袖を整えながら、芽衣は一度だけ深呼吸した。'],
        ['芽衣','よし。ここから始まるんだ。'],
        ['scene','その日のホームルームでは、学校生活の説明と今後の予定が伝えられた。妖精の卵は、教室で一人ずつ手渡されることになった。'],
        ['担任','それでは、皆さんに妖精の卵をお渡しします。名前を呼ばれたら、前に来て受け取ってください。ケースも一緒に渡しますので、持ち帰るときは大切に扱ってくださいね。'],
        ['scene','名前が順番に呼ばれていく。やがて、芽衣の番が来た。'],
        ['担任','桜井芽衣さん。'],
        ['芽衣','はい！'],
        ['担任','こちらが、あなたの卵です。落とさないように気をつけてくださいね。'],
        ['芽衣','ありがとうございます。大切にします！'],
        ['scene','手のひらに乗った卵は、淡い色を帯びていた。光の加減かもしれない。それでも、芽衣には小さな鼓動まで伝わってくるような気がした。'],
        ['芽衣','（この中に、私のパートナーがいるんだ……。）'],
        ['担任','孵化について気になることがあれば、いつでも先生に相談してください。'],
        ['芽衣','はい。あの、この子が孵るまで、毎日話しかけてもいいですか？'],
        ['担任','もちろん。声が届いているかどうかは、孵ってからのお楽しみですね。'],
        ['芽衣','そっか。じゃあ、いっぱい話しかけよう。'],
        ['scene','ホームルームが終わり、芽衣は卵をケースに収めて校門へ向かった。待っていた両親に、さっそく見せる。'],
        ['母','わあ、きれいな卵ね。'],
        ['芽衣','でしょ！ まだ孵ってないけど、もう一緒に暮らす準備をしたくなっちゃう。'],
        ['父','まずは置き場所を決めないとな。'],
        ['芽衣','うん。家に帰ったら考える！'],
        ['scene','帰宅後。芽衣は自分の部屋で、卵を置く場所を探していた。'],
        ['芽衣','机の上だと勉強するときにぶつけそうだし、棚の奥だと見えないし……。'],
        ['芽衣','あ、ここはどうかな。ベッドの横なら、朝起きたときにも見える！'],
        ['scene','卵をそっと置き、芽衣は少し離れて眺めた。部屋はいつもと同じなのに、そこだけ新しい景色になったようだった。'],
        ['芽衣','今日からよろしくね。まだ会えないけど、これから一緒にいろんなことを見ようね。'],
        ['芽衣','私も、ここで頑張るから。'],
        ['scene','窓の外では、春の夕日がゆっくりと沈んでいく。芽衣の新しい毎日が、静かに始まった。']
      ]
    },
    {
      id: 2,
      title: '知らない校舎と、最初の一歩',
      chapter: 'PROLOGUE',
      unlockSeconds: 2 * 60 * 60,
      lines: [
        ['scene','入学式の翌朝。芽衣の部屋には、まだ新しい制服の匂いが残っている。棚の上では、妖精の卵が静かに朝日を受けていた。'],
        ['芽衣','おはよう。……って、返事はまだか。'],
        ['芽衣','今日から授業が始まるよ。帰ってきたら、どんなことをしたか話すからね。'],
        ['scene','身支度を終え、芽衣は鞄の中身を確認する。時間割、筆記用具、配布された資料。何度確認しても、少し不安だ。'],
        ['母','芽衣、そろそろ出る時間よ。'],
        ['芽衣','はーい！ ……よし、忘れ物なし！'],
        ['母','昨日もらった校内案内図は持った？'],
        ['芽衣','もちろん。これがあれば迷わないよ。'],
        ['母','昨日も正門から教室まで、少し迷っていたようだけど。'],
        ['芽衣','あれは校舎を見て回ってただけ！'],
        ['母','ふふ。気をつけて行ってらっしゃい。'],
        ['芽衣','行ってきます！'],
        ['scene','学校に到着した芽衣は、案内図を片手に校舎へ入った。昨日は先生の案内についていくだけだったが、今日は自分で教室まで行かなければならない。'],
        ['芽衣','ええと、一年生の教室は東棟の二階……。東棟って、こっちで合ってるよね？'],
        ['芽衣','……あれ。階段を上ったのに、見覚えのない廊下に出た。'],
        ['芽衣','うそ。初日から迷子？ いや、まだ時間はある。落ち着いて案内図を見れば……。'],
        ['scene','案内図を回したり、廊下の表示を見比べたりしているうちに、予鈴が鳴った。'],
        ['芽衣','わっ、もうこんな時間！'],
        ['芽衣','すみません！ 一年生の教室って、どちらですか？'],
        ['scene','近くを通りかかった上級生が、廊下の先を指さした。'],
        ['上級生','この先の階段を上がって、右に曲がったところだよ。'],
        ['芽衣','ありがとうございます！ 助かりました！'],
        ['上級生','最初は迷うよね。焦らなくて大丈夫。'],
        ['芽衣','はい！ 次は一人で行けるように覚えます！'],
        ['scene','教室に着いた芽衣は、息を整えてから自分の席に座った。'],
        ['芽衣','（間に合った……。校舎の地図、帰ったらもう一回見直そう。）'],
        ['担任','皆さん、おはようございます。今日からいよいよ授業が始まります。初めての場所や内容も多いと思いますが、わからないことは遠慮なく聞いてくださいね。'],
        ['芽衣','（よし。授業は迷子にならないようにしよう。）'],
        ['担任','一時間目は基礎表現です。実習室へ移動しますので、資料を持って準備してください。'],
        ['芽衣','基礎表現……。歌やダンスとは、また違うのかな。'],
        ['scene','実習室は、鏡張りの壁と広い床が印象的な部屋だった。芽衣は指定された場所に立ち、周囲を見回す。'],
        ['芽衣','わあ……。ここでレッスンするんだ。'],
        ['講師','おはようございます。今日の授業を担当します。まずは、皆さんがこの学校で何を学ぶのか、少し体験してもらいましょう。'],
        ['講師','アイドルに必要なものは何だと思いますか？'],
        ['生徒','歌が上手なことだと思います。'],
        ['別の生徒','ダンスや表情も大切だと思います。'],
        ['講師','もちろん、どれも大切です。では、技術があれば、それだけで誰かの心に残るのでしょうか。'],
        ['芽衣','うーん……。'],
        ['講師','今日の課題は、短い言葉を相手に届けることです。使う言葉は全員同じ。「明日も、ここで会いましょう」。'],
        ['講師','まずは、いつも通りに読んでみてください。'],
        ['芽衣','明日も、ここで会いましょう。'],
        ['講師','では、今度は目の前にいる人が、明日もここへ来たいと思えるように伝えてみましょう。'],
        ['芽衣','明日も、ここで会いましょう！'],
        ['講師','元気があっていいですね。ただ、声を大きくすることだけが表現ではありません。相手にどんな気持ちになってほしいか、考えてみてください。'],
        ['芽衣','相手に、どんな気持ちに……。'],
        ['講師','安心してほしいのか、楽しみになってほしいのか。言葉は同じでも、届けたいものが変われば声や表情も変わります。'],
        ['芽衣','そっか。自分がどう言いたいかだけじゃなくて、聞く人がどう感じるかも考えるんだ。'],
        ['scene','生徒たちは二人組になり、同じ言葉を何度も伝え合った。芽衣は、言い方を変えるたびに相手の反応が変わることに驚く。'],
        ['芽衣','今の、どうだった？'],
        ['生徒','最初より、言葉がまっすぐ届く感じがしたよ。'],
        ['芽衣','本当？ ありがとう。もう一回やってみてもいい？'],
        ['生徒','もちろん。'],
        ['scene','授業の終わり。講師は、今日気づいたことをノートに書くよう指示した。'],
        ['芽衣','「伝える」と「届ける」は、同じようで少し違う……っと。'],
        ['芽衣','うまく言えないけど、なんとなくわかった気がする。'],
        ['scene','帰宅後、芽衣は机に向かい、今日の授業で気づいたことをノートに書き足した。'],
        ['芽衣','歌もダンスも、まだまだこれから。だけど、誰かに何かを届ける方法は、それだけじゃないんだ。'],
        ['芽衣','私には、どんな表現ができるんだろう。'],
        ['scene','棚の上の卵に目を向ける。まだ変化はない。芽衣は小さく笑って、ノートを閉じた。']
      ]
    },
    {
      id: 3,
      title: 'わたしにできること',
      chapter: 'PROLOGUE',
      unlockSeconds: 4 * 60 * 60,
      lines: [
        ['scene','入学して数日。芽衣の部屋には、授業で使うノートや資料が少しずつ増えていた。'],
        ['芽衣','うーん……。'],
        ['母','さっきから同じページを見ているけれど、何か悩んでいるの？'],
        ['芽衣','授業で出た課題。自分の長所と、これから伸ばしたいところを書いてくるんだって。'],
        ['母','それなら、芽衣が思うことを書けばいいんじゃない？'],
        ['芽衣','それが難しいんだよ。頑張りたいことならいっぱいあるけど、長所って言われると急にわからなくなる。'],
        ['母','自分では当たり前だと思っていることが、長所だったりするものよ。'],
        ['芽衣','うーん……。明るい、とか？ でも、ただ騒がしいだけかもしれないし。'],
        ['母','自分で自分に厳しくしすぎないの。今日は一度、思いつくことを全部書いてみたら？'],
        ['芽衣','そうだね。最初からきれいにまとめようとしなくていいか。'],
        ['scene','芽衣はノートを開き、思いついた言葉を一つずつ書き出していく。'],
        ['芽衣','歌うのが好き。新しいことをやってみたい。人と話すのも好き。あと、負けず嫌い……かな。'],
        ['芽衣','あれ。こうしてみると、意外とあるかも。'],
        ['scene','翌日。基礎表現の授業では、前回の課題を発展させた実習が行われることになった。'],
        ['講師','今日は、短い自己紹介を使って、自分のことを相手に伝えてもらいます。決められた文章を読むのではなく、自分で言葉を選んでください。'],
        ['芽衣','自己紹介……。'],
        ['講師','長所を並べるだけでなく、どんな人なのかが伝わるように工夫してみましょう。'],
        ['芽衣','（昨日のノート、役に立つかも。だけど、何を言えばいいんだろう。）'],
        ['scene','順番に生徒たちが発表していく。堂々と話す人、少し照れながら話す人。それぞれ違う言葉で、自分を表現していた。'],
        ['講師','次は、桜井さん。お願いします。'],
        ['芽衣','はい！'],
        ['芽衣','桜井芽衣です。私は歌うことが好きで、知らないことにもどんどん挑戦したいです。まだ得意なことは少ないけれど、できるようになるまで頑張るのは好きです。'],
        ['芽衣','それから……。見てくれる人が、明日もちょっと頑張ろうって思えるようなアイドルになりたいです。よろしくお願いします！'],
        ['scene','言い終えた瞬間、芽衣は自分の声が少しだけ震えていたことに気づいた。'],
        ['講師','ありがとうございます。最後の一言は、どうしてそう思ったのですか？'],
        ['芽衣','えっと……。私、歌を聴いて元気をもらったことが何度もあるんです。だから今度は、私が誰かにそういうものを渡せたらいいなって。'],
        ['講師','自分が受け取ったものを、今度は誰かに届けたい。素敵な動機だと思います。'],
        ['芽衣','ありがとうございます。'],
        ['scene','発表を終えた芽衣は席に戻り、ノートの端に小さく丸をつけた。'],
        ['芽衣','（ちゃんと言えた。まだ上手じゃないけど、今のは私の言葉だった。）'],
        ['scene','放課後。芽衣は校内の掲示板に貼られた授業予定を確認していた。'],
        ['芽衣','来週から、歌唱とダンスの基礎レッスンも始まるんだ。いよいよって感じ！'],
        ['芽衣','まずは基礎をしっかり身につけて、それから自分の得意なことを見つけていこう。'],
        ['scene','帰宅すると、芽衣はいつものように卵の様子を確かめた。'],
        ['芽衣','ただいま。今日は自己紹介の発表があったよ。'],
        ['芽衣','自分のことを話すのって、思ったより難しかった。でも、少しだけ自分のことがわかった気がする。'],
        ['芽衣','あなたが孵ったら、今度はあなたのことも教えてね。'],
        ['scene','卵は静かに棚の上にある。けれど、芽衣はもう、ただ孵るのを待つだけではなかった。'],
        ['芽衣','私も、ちゃんと成長していくから。いつか一緒にステージに立てる日まで。'],
        ['scene','翌週から始まる新しいレッスン。その先に待つ出会いを、芽衣はまだ知らない。']
      ]
    }
  ];

  let activeEpisode = null;
  let lineIndex = 0;
  let autoTimer = null;
  let logEntries = [];
  let autoEnabled = false;

  const byId = id => document.getElementById(id);
  const stage = () => byId('vnStage');

  function setupStoryReader() {
    const list = byId('episodeList');
    const reader = byId('storyReader');
    if (!list || !reader) return;

    window.renderStoryList = unlockedCount => {
      list.innerHTML = '';
      episodes.forEach(ep => {
        const unlocked = unlockedCount >= ep.id;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'episode';
        button.disabled = !unlocked;
        const number = document.createElement('span');
        number.className = 'episode-number';
        number.textContent = 'EP.' + String(ep.id).padStart(2, '0');
        const info = document.createElement('span');
        info.className = 'episode-info';
        const title = document.createElement('span');
        title.className = 'episode-title';
        title.textContent = '第' + ep.id + '話「' + ep.title + '」';
        const meta = document.createElement('span');
        meta.className = 'episode-meta';
        meta.textContent = unlocked ? 'READ STORY' : '累計' + (ep.unlockSeconds / 3600) + '時間で解放';
        info.append(title, meta);
        const arrow = document.createElement('span');
        arrow.className = 'episode-arrow';
        arrow.textContent = unlocked ? '›' : 'LOCKED';
        button.append(number, info, arrow);
        button.addEventListener('click', () => openEpisode(ep));
        list.appendChild(button);
      });
      const note = document.createElement('p');
      note.className = 'episode-note';
      note.textContent = '第1〜3話はプロローグ。第4話から第1章が始まります。';
      list.appendChild(note);
    };

    function openEpisode(ep) {
      stopAuto();
      activeEpisode = ep;
      lineIndex = 0;
      logEntries = [];
      byId('vnChapter').textContent = ep.chapter;
      list.style.display = 'none';
      reader.style.display = 'block';
      document.body.classList.add('vn-reading');
      byId('vnLogPanel').hidden = true;
      renderLine();
      reader.scrollIntoView({behavior:'smooth',block:'start'});
    }

    function renderLine() {
      if (!activeEpisode) return;
      const line = activeEpisode.lines[lineIndex];
      const isScene = line[0] === 'scene';
      const showStill = isScene && line[3] === 'admission-still';
      stage().classList.toggle('has-still', showStill);
      stage().style.backgroundImage = showStill
        ? "linear-gradient(180deg,rgba(255,255,255,.04),rgba(20,20,30,.12)),url('/study/assets/mei-admission.webp')"
        : '';
      stage().style.backgroundSize = showStill ? 'contain' : '';
      stage().style.backgroundRepeat = showStill ? 'no-repeat' : '';
      stage().style.backgroundColor = showStill ? '#e9dff0' : '';
      stage().style.backgroundPosition = showStill ? 'center center' : '';
      const portrait = byId('vnPortrait');
      if (isScene) {
        stage().dataset.bg = line[1];
        byId('vnSceneCaption').textContent = '';
        byId('vnSpeaker').textContent = '';
        byId('vnText').textContent = line[2];
        logEntries.push({speaker:'',text:line[2]});
        portrait.classList.add('hidden');
      } else {
        const speaker = line[0];
        const text = line[1];
        byId('vnSceneCaption').textContent = '';
        byId('vnSpeaker').textContent = speaker;
        byId('vnText').textContent = text;
        portrait.dataset.character = speaker;
        portrait.classList.remove('hidden');
        const mark = portrait.querySelector('.vn-name-mark');
        if (mark) mark.textContent = ({'芽衣':'M','母':'MOTHER','父':'FATHER','上級生':'SENIOR','生徒':'STUDENT','別の生徒':'STUDENT','講師':'TEACHER','担任':'TEACHER'})[speaker] || speaker.slice(0,1);
        logEntries.push({speaker,text});
      }
      byId('vnCounter').textContent = String(lineIndex + 1).padStart(2,'0') + ' / ' + String(activeEpisode.lines.length).padStart(2,'0');
      byId('vnProgress').style.width = ((lineIndex + 1) / activeEpisode.lines.length * 100) + '%';
      byId('vnTapHint').textContent = lineIndex === activeEpisode.lines.length - 1 ? 'CLICK / TAP TO FINISH' : 'CLICK / TAP TO CONTINUE';
      renderLog();
    }

    function nextLine() {
      if (!activeEpisode) return;
      if (lineIndex >= activeEpisode.lines.length - 1) {
        stopAuto();
        byId('vnSpeaker').textContent = 'EPISODE CLEAR';
        byId('vnText').textContent = '第' + activeEpisode.id + '話「' + activeEpisode.title + '」を読み終えました。';
        byId('vnSceneCaption').textContent = 'STORY COMPLETE';
        byId('vnTapHint').textContent = 'エピソード一覧へ戻ってください';
        byId('vnNext').textContent = 'DONE';
        return;
      }
      lineIndex++;
      renderLine();
    }

    function renderLog() {
      const holder = byId('vnLogItems');
      holder.innerHTML = '';
      logEntries.forEach(entry => {
        const item = document.createElement('div');
        item.className = 'vn-log-entry';
        const name = document.createElement('b');
        name.textContent = entry.speaker;
        const p = document.createElement('p');
        p.textContent = entry.text;
        item.append(name,p);
        holder.appendChild(item);
      });
      holder.scrollTop = holder.scrollHeight;
    }

    function stopAuto() {
      if (autoTimer) clearInterval(autoTimer);
      autoTimer = null;
      autoEnabled = false;
      const button = byId('vnAuto');
      if (button) {
        button.classList.remove('active');
        button.textContent = 'AUTO';
      }
    }

    function toggleAuto() {
      if (autoEnabled) {
        stopAuto();
        return;
      }
      autoEnabled = true;
      byId('vnAuto').classList.add('active');
      byId('vnAuto').textContent = 'AUTO ON';
      autoTimer = setInterval(() => {
        if (!activeEpisode) return stopAuto();
        if (lineIndex >= activeEpisode.lines.length - 1) return stopAuto();
        nextLine();
      }, 2600);
    }

    function closeReader() {
      stopAuto();
      activeEpisode = null;
      reader.style.display = 'none';
      document.body.classList.remove('vn-reading');
      list.style.display = 'grid';
      byId('vnNext').textContent = 'NEXT ›';
      list.scrollIntoView({behavior:'smooth',block:'start'});
    }

    byId('vnNext').addEventListener('click', nextLine);
    stage().addEventListener('click', nextLine);
    byId('vnClose').addEventListener('click', closeReader);
    byId('vnLog').addEventListener('click', () => {
      byId('vnLogPanel').hidden = !byId('vnLogPanel').hidden;
      stopAuto();
    });
    byId('vnLogClose').addEventListener('click', () => { byId('vnLogPanel').hidden = true; });
    byId('vnAuto').addEventListener('click', toggleAuto);
    byId('vnSkip').addEventListener('click', () => {
      if (!activeEpisode) return;
      lineIndex = activeEpisode.lines.length - 1;
      renderLine();
      nextLine();
      stopAuto();
    });
    document.addEventListener('keydown', event => {
      if (reader.style.display !== 'block' || byId('vnLogPanel').hidden === false) return;
      if (event.key === ' ' || event.key === 'Enter' || event.key === 'ArrowRight') {
        event.preventDefault();
        nextLine();
      }
      if (event.key === 'Escape') closeReader();
    });
  }

  window.setupStoryReader = setupStoryReader;
})();