// キャラのページとデータ
document.currentScript.insertAdjacentHTML("beforebegin",String.raw`
<section id="brynhildrgasho" class="detail cd" hidden>
<a class="kansho" href="images/brynhildrgasho.webp" target="_blank" rel="noopener"><img src="images/brynhildrgasho.webp" alt="ブリュンヒルド［賀正］のキャラ鑑賞画面" width="1200" height="553" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ブリュンヒルド［賀正］</h2><div class="chips"><span class="chip el" data-e="光">光属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#援護アタッカー</span><span class="chip tg">#闘志の鼓動</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>梅花の戦舞</h3>
<p>単体の敵に光属性ダメージを与えます。発動回数に応じて最大2段階まで強化することができます。</p>
<dl class="stats"><dt>威力</dt><dd>1400</dd><dt>1段階強化時の威力</dt><dd>2800</dd><dt>2段階強化時の威力</dt><dd>4200</dd></dl>
<ul>
<li>強化状態ではない場合に発動すると1段階強化状態となり、自身の次回チャージスキルが強化されます。</li>
<li>1段階強化状態で発動すると2段階強化状態となり、自身の次回チャージスキルが更に強化されます。</li>
<li>2段階強化状態で発動すると強化状態は解除されます。</li>
<li>強化状態は行軍中と駐屯先ごとに維持され、帰還すると解除されます。</li>
<li>援軍中は強化状態は変化しません。</li>
</ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>鶴翼飛箭</h3>
<p>範囲（円形）内の敵に光属性ダメージを与え、更に自身の与ダメージを一定時間アップします。</p>
<dl class="stats"><dt>増幅Lv.1の威力</dt><dd>2000</dd><dt>増幅Lv.1の与ダメージ（15秒）</dt><dd>+10%</dd><dt>増幅Lv.2の威力</dt><dd>5000</dd><dt>増幅Lv.2の与ダメージ（15秒）</dt><dd>+20%</dd><dt>増幅Lv.3の威力</dt><dd>9000</dd><dt>増幅Lv.3の与ダメージ（15秒）</dt><dd>+30%</dd></dl>
<ul><li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時上限200%）。</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>雲海の初日</h3>
<p>弓兵部隊の攻撃力と行軍速度がアップします。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>一年の計</h3>
<p>集結部隊に対する攻撃力が常時アップします。攻撃時に22.5%の確率で通常攻撃の攻撃力がアップします。</p>
<dl class="stats"><dt>対集結部隊攻撃力</dt><dd>+70%</dd><dt>通常攻撃攻撃力</dt><dd>+1050%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>瑞鳥のごとく</h3>
<p>自身をターゲットしている対象と戦闘中ではない場合に攻撃力がアップします。</p>
<dl class="stats"><dt>攻撃力</dt><dd>+140%</dd></dl>
<ul><li>自身をターゲットしている対象が行軍中で自身と戦闘中ではない場合や、戦闘中でも敵が他の対象をターゲットしている場合は効果が発揮されます。</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル5/33の画面で確認）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>弓兵攻撃力</th><th>ブリュンヒルド［賀正］のカケラ獲得量</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+10.0%</td><td>+10.0%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10.0%</td><td>+10.0%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10.0%</td><td>+10.0%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20.0%</td><td>+20.0%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20.0%</td><td>+20.0%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20.0%</td><td>+30.0%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅵ）</td><td>+90.0%</td><td>+100.0%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『新しき歳、瑞鳥の衣をまとい』</h3>
<p>氷壁の世界イルドリム出身の戦士。<br>新年を祝うため、赤い晴れ着に身を包む。<br>その柄に描かれた鶴の翼に<br>同胞たちの未来を重ねているようだ。</p>
<dl class="stats prof"><dt>本名</dt><dd>ブリュンヒルド</dd><dt>出身世界</dt><dd>氷壁の世界イルドリム</dd><dt>CV</dt><dd>金元寿子</dd><dt>イラスト</dt><dd>gumi Taiwan（原画 London犬）</dd><dt>身長</dt><dd>175cm</dd><dt>誕生日</dt><dd>10月6日</dd><dt>好きな物</dt><dd>自己鍛錬、子どもの笑顔</dd><dt>嫌いな物</dt><dd>身勝手な人、自分の無力さ</dd><dt>目的</dt><dd>よき年が始まることを願う</dd></dl>
<h3>元世界での動向</h3>
<p>人間たちが新しい年の訪れを祝う間も、ヴァルキリーは前線に送られ、祝祭の輪に加わることは許されなかった。<br>まして戦うための身に祝いの衣装など不要とされ、ブリュンヒルドも戦装束以外のものを纏ったことは一度もない。</p>
<p>それでも、彼女は人間たちの宴の灯りを見るたびに、今年こそは同胞たちに平穏と幸せを……と願わずにはいられなかった。</p>
<h3>エンバース調査報告</h3>
<ul><li>帯締めの結び方を忘れないよう、鍛錬の合間に紐を結ぶ練習をしているらしい。</li><li>おみくじで「待ち人来る」を引き、待ち人とは誰なのか、真剣に考え込んでいるらしい。</li><li>近ごろは、エイルやカーラにはどんな柄の晴れ着が似合うだろうかと想像を巡らせているようだ。</li></ul></section>
</section>

<section id="brynhildr" class="detail cd" hidden>
<a class="kansho" href="images/brynhildr.webp" target="_blank" rel="noopener"><img src="images/brynhildr.webp" alt="ブリュンヒルドのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ブリュンヒルド</h2><div class="chips"><span class="chip el" data-e="光">光属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#弓兵ブレイカー</span><span class="chip tg">#範囲攻撃</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>フレスヴェルグの翼</h3>
<p>扇形の範囲内の敵（最大5部隊）に光属性ダメージを与え、一定時間、敵の被ダメージを増やします。</p>
<dl class="stats"><dt>威力</dt><dd>1160</dd><dt>敵の被ダメージ（2秒）</dt><dd>+21%</dd><dt>減衰率（2部隊）</dt><dd>85%</dd><dt>減衰率（3部隊）</dt><dd>70%</dd><dt>減衰率（4部隊）</dt><dd>55%</dd><dt>減衰率（5部隊）</dt><dd>45%</dd></dl>
<ul>
<li>対象の部隊数に応じて威力が減衰します。</li>
<li>範囲内なら、自分の他の部隊と敵対中の敵部隊も対象候補になり、近い順に選ばれます。</li>
<li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（上限200%）。</li>
</ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>セカンドラグナロク</h3>
<p>扇形の範囲内の敵に光属性ダメージ。</p>
<dl class="stats"><dt>増幅Lv.1の威力</dt><dd>2400</dd><dt>増幅Lv.2の威力</dt><dd>6000</dd><dt>増幅Lv.3の威力</dt><dd>10800</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>高潔なる翼</h3>
<p>騎兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+84%</dd><dt>騎兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>遥かなる光</h3>
<p>駐屯していない部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>部隊時攻撃力</dt><dd>+42%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>不屈なる槍</h3>
<p>弓兵70%以上で編成された敵部隊に対する攻撃力が上がります。</p>
<dl class="stats"><dt>対弓兵攻撃力</dt><dd>+56%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33の画面ですべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>兵士治療資源効率</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+2%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+4%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+18%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『天翔ける至高の戦乙女』</h3>
<p>氷壁の世界イルドリム出身の戦士。<br>ヴァルキリーたちのリーダー格。<br>厳し気な印象だが実は母性的な一面もある。</p>
<dl class="stats prof"><dt>本名</dt><dd>ブリュンヒルド</dd><dt>出身世界</dt><dd>氷壁の世界イルドリム</dd><dt>CV</dt><dd>金元寿子</dd><dt>イラスト</dt><dd>London犬</dd><dt>身長</dt><dd>175cm</dd><dt>誕生日</dt><dd>10月6日</dd><dt>好きな物</dt><dd>自己鍛錬、子どもの笑顔</dd><dt>嫌いな物</dt><dd>身勝手な人、自分の無力さ</dd><dt>目的</dt><dd>仲間たちが幸せに生きる</dd></dl>
<h3>元世界での動向</h3>
<p>圧倒的な攻撃力を持つ戦士でヴァルキリーたちにとって希望の象徴。<br>普段は威圧感のある話し方をするが根は面倒見がよく世話焼きなところがある。<br>ヴァルキリーたちの未来を常に考えていてどうすればみんなが幸せに生きることができるのかと悩み続けている。</p>
<h3>エンバース調査報告</h3>
<ul><li>子供好きな面もあるが小さい子には怖がられがちで少し悩んでいるらしい。</li><li>無茶をしてでも仲間を守りたいがため、単独行動に出てしまうことも多いらしい。</li><li>その強さや羽に憧れる者が多くイベントでは彼女に仮装するのが人気らしい。</li></ul></section>
</section>
<section id="alexia" class="detail cd" hidden>
<a class="kansho" href="images/alexia.webp" target="_blank" rel="noopener"><img src="images/alexia.webp" alt="アレクシアのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>アレクシア</h2><div class="chips"><span class="chip el" data-e="風">風属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#風の昂揚</span><span class="chip tg">#歩兵ブレイカー</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>サバイバルアサルト</h3>
<p>単体に風属性ダメージを与え、一定時間、敵の行軍速度を下げます。</p>
<dl class="stats"><dt>威力</dt><dd>1400</dd><dt>敵の行軍速度（5秒）</dt><dd>-35%</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>メイルシュトローム</h3>
<p>自分と、発動時に円形の範囲内にいる味方の与ダメージを一定時間上げます。</p>
<dl class="stats"><dt>増幅Lv.1（15秒）</dt><dd>+10%</dd><dt>増幅Lv.2（15秒）</dt><dd>+20%</dd><dt>増幅Lv.3（15秒）</dt><dd>+30%</dd></dl>
<ul>
<li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（上限200%）。</li>
</ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>おはろー！</h3>
<p>弓兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>あたしが守るんだ</h3>
<p>リーダーが風属性の部隊は攻撃力が上がります。</p>
<dl class="stats"><dt>風属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>幸せな明日のために</h3>
<p>歩兵70%以上で編成された敵部隊に対する攻撃力が上がります。</p>
<dl class="stats"><dt>対歩兵攻撃力</dt><dd>+56%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33の画面ですべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>兵士治療速度</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+2%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+4%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+18%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『先陣を切る頼れる副隊長』</h3>
<p>統制の世界アンブレイン出身の戦闘員。<br>部隊のサブリーダーでみんなのお姉さん。<br>仲間思いで笑顔を絶やさないしっかり者。</p>
<dl class="stats prof"><dt>識別名</dt><dd>AX6-00279</dd><dt>出身世界</dt><dd>統制の世界アンブレイン</dd><dt>CV</dt><dd>東山奈央</dd><dt>イラスト</dt><dd>しずまよしのり</dd><dt>身長</dt><dd>165cm</dd><dt>誕生日</dt><dd>7月19日</dd><dt>好きな物</dt><dd>弟妹、友人たち、ナッツ類</dd><dt>嫌いな物</dt><dd>現状のこの世界、卑怯者</dd><dt>目的</dt><dd>世界の階層構造を無くす</dd></dl>
<h3>元世界での動向</h3>
<p>“アレクシア”の愛称は識別名をもじったもの。<br>みんなのムードメーカー的存在で面倒見の良さとコミュニケーション能力の高さから討伐部隊の副隊長を任されていた。<br>大切な弟や妹たちを戦わせる社会システムに不満を持ち、いつか下層の人々が自由に過ごせる世界を作りたいと願っていた。</p>
<h3>エンバース調査報告</h3>
<ul><li>ナッツが好きでよく持ち歩いているらしく頼めば少し分けてくれるとか。</li><li>子供たちの面倒をよく見ていたからか即席のゲームを作るのが得意らしい。</li><li>大抵の業務は聞いただけで覚え、説明までできるようになるらしい。</li></ul></section>
</section>
<section id="nyx" class="detail cd" hidden>
<a class="kansho" href="images/nyx.webp" target="_blank" rel="noopener"><img src="images/nyx.webp" alt="ニュクスのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ニュクス</h2><div class="chips"><span class="chip el" data-e="水">水属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#魔獣キラー</span><span class="chip tg">#成長促進</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>アイシクルバースト</h3>
<p>単体に水属性ダメージ。</p>
<dl class="stats"><dt>威力</dt><dd>1400</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>フェイタルノクターン</h3>
<p>円形の範囲内の敵に水属性ダメージ。</p>
<dl class="stats"><dt>増幅Lv.1の威力</dt><dd>2000</dd><dt>増幅Lv.2の威力</dt><dd>5000</dd><dt>増幅Lv.3の威力</dt><dd>9000</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>青き薔薇</h3>
<p>歩兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>姉の心妹知らず</h3>
<p>魔獣への攻撃力と、魔獣から得る経験値が上がります。</p>
<dl class="stats"><dt>対魔獣攻撃力</dt><dd>+84%</dd><dt>対魔獣獲得経験値</dt><dd>+84%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>終焉の誓い</h3>
<p>攻撃時、10%の確率で通常攻撃の攻撃力が上がります。</p>
<dl class="stats"><dt>通常攻撃の攻撃力</dt><dd>+1050%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル32/33の画面ですべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>対魔獣獲得経験値</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+10%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+10%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+10%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+45%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『運命に抗う孤高の戦士』</h3>
<p>理知の世界プロメテア出身の戦闘員。<br>常に冷静で意志が強い孤高の戦士。<br>意外と年少者への面倒見は良い。</p>
<dl class="stats prof"><dt>本名</dt><dd>ニュクス</dd><dt>出身世界</dt><dd>理知の世界プロメテア</dd><dt>CV</dt><dd>髙橋ミナミ</dd><dt>イラスト</dt><dd>コザキユースケ</dd><dt>身長</dt><dd>165cm</dd><dt>誕生日</dt><dd>6月29日</dd><dt>好きな物</dt><dd>妹、ガーデニング、本</dd><dt>嫌いな物</dt><dd>社交辞令、なれ合い</dd><dt>目的</dt><dd>妹が幸福な人生を送る</dd></dl>
<h3>元世界での動向</h3>
<p>元々は優秀な科学者として軍所属の研究所に勤めていたが、怪物の侵攻が激化する中、司令官ケイオスからのスカウトを受け妹を守りたい一心から戦闘員に転向した。<br>持ち前のセンスと意志の力で才能を発揮し、エース級の戦士として最前線で活躍することとなった。</p>
<h3>エンバース調査報告</h3>
<ul><li>意外と最古参であることに誇りがあるらしい。</li><li>書庫で見かけたときは話しかけてはいけない。</li><li>花の中でも青いバラに思い入れがあったらしい。</li></ul></section>
</section>
<section id="aria" class="detail cd" hidden>
<a class="kansho" href="images/aria.webp" target="_blank" rel="noopener"><img src="images/aria.webp" alt="アリア＝ディスのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>アリア＝ディス</h2><div class="chips"><span class="chip el" data-e="雷">雷属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#魔獣コレクター</span><span class="chip tg">#成長促進</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>テスラサージ</h3>
<p>単体に雷属性ダメージを与えます。魔獣が相手の場合は威力が上がります。</p>
<dl class="stats"><dt>魔獣への威力</dt><dd>1890</dd><dt>魔獣以外への威力</dt><dd>1050</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>エクストリームハヴォック</h3>
<p>円形の範囲内の敵に雷属性ダメージ。</p>
<dl class="stats"><dt>増幅Lv.1の威力</dt><dd>2000</dd><dt>増幅Lv.2の威力</dt><dd>5000</dd><dt>増幅Lv.3の威力</dt><dd>9000</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>エンジン全開！</h3>
<p>歩兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>ボルトを締めな！</h3>
<p>魔獣への攻撃力と、魔獣から得る経験値が上がります。</p>
<dl class="stats"><dt>対魔獣攻撃力</dt><dd>+84%</dd><dt>対魔獣獲得経験値</dt><dd>+84%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>ギアをアゲるよ！</h3>
<p>魔獣から得る素材が増える確率が上がります。</p>
<dl class="stats"><dt>対魔獣素材倍化率</dt><dd>+42%</dd></dl>
<p>倍化率の仕組み：100%ごとに最低獲得量の倍率が1増え、端数分の確率でさらに増える抽選があります。</p>
<ul>
<li>100%未満：抽選で獲得量2倍</li>
<li>101%以上：最低獲得量2倍、抽選で3倍</li>
</ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33の画面ですべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>雷属性リーダー攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+12.5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+25%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+112.5%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『破壊と創造の天才』</h3>
<p>煤塵の世界ティル＝ナ＝クラン出身のエンジニア。<br>一見ガラが悪く見えるが天才的な技術者。<br>機械を悪用する者を許せない。</p>
<dl class="stats prof"><dt>本名</dt><dd>アリアンウィン・ヴェラ・メリディス</dd><dt>出身世界</dt><dd>煤塵の世界ティル＝ナ＝クラン</dd><dt>CV</dt><dd>竹達彩奈</dd><dt>イラスト</dt><dd>コザキユースケ</dd><dt>身長</dt><dd>162cm</dd><dt>誕生日</dt><dd>5月23日</dd><dt>好きな物</dt><dd>機械、理論</dd><dt>嫌いな物</dt><dd>はっきりしないもの、うじうじ</dd><dt>目的</dt><dd>父親よりも派手な発明をする</dd></dl>
<h3>元世界での動向</h3>
<p>自然を尊ぶエルフの里で育つが技術推進派の父の影響で技術者の道を歩む。<br>知識探求心が旺盛で、かつて戦場で見つけた飛行船の業子炉を解析し、たったひとりで修復したことがある。<br>飛行船を再び浮上させることができたが、彼女は図らずしも巨大な力を手に入れ産業連合に追われる立場となってしまった。</p>
<h3>エンバース調査報告</h3>
<ul><li>家族を捨てた父を嫌いながらも技術面では誰よりも尊敬しているらしい。</li><li>機械や戦艦を我が子のように思い時々話しかけているらしい。</li><li>愛用している武器は自ら改造したものらしい。</li></ul></section>
</section>
<section id="shizuno" class="detail cd" hidden>
<a class="kansho" href="images/shizuno.webp" target="_blank" rel="noopener"><img src="images/shizuno.webp" alt="吉備紫津乃のキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>吉備紫津乃</h2><div class="chips"><span class="chip el" data-e="火">火属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#部隊の勇士</span><span class="chip tg">#一撃必勝</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>業火斬</h3>
<p>単体に火属性ダメージを与え、一定時間、敵の行軍速度を下げます。</p>
<dl class="stats"><dt>威力</dt><dd>1400</dd><dt>敵の行軍速度（5秒）</dt><dd>-35%</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>華炎葬送</h3>
<p>円形の範囲内の敵に火属性ダメージ。</p>
<dl class="stats"><dt>増幅Lv.1の威力</dt><dd>2000</dd><dt>増幅Lv.2の威力</dt><dd>5000</dd><dt>増幅Lv.3の威力</dt><dd>9000</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>妖艶の鬼</h3>
<p>騎兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+84%</dd><dt>騎兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>かの日の妬心</h3>
<p>駐屯していない部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>部隊時攻撃力</dt><dd>+42%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>華と散りても</h3>
<p>チャージスキルの攻撃力が上がります。</p>
<dl class="stats"><dt>チャージスキル攻撃力</dt><dd>+84%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33の画面ですべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>騎兵攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+90%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『天下無双の太刀筋』</h3>
<p>戦刃の世界スオウ出身の剣士。<br>隠居してなお圧倒的な実力を誇る剣士。<br>強さの中にも繊細な美学を持つ。</p>
<dl class="stats prof"><dt>本名</dt><dd>吉備 紫津乃（きび しづの）</dd><dt>出身世界</dt><dd>戦刃の世界スオウ</dd><dt>CV</dt><dd>遠藤綾</dd><dt>イラスト</dt><dd>コザキユースケ</dd><dt>身長</dt><dd>185cm</dd><dt>誕生日</dt><dd>10月15日</dd><dt>好きな物</dt><dd>花、強い男、粋なもの</dd><dt>嫌いな物</dt><dd>無粋</dd><dt>目的</dt><dd>自らの手で大妖と決着をつける</dd></dl>
<h3>元世界での動向</h3>
<p>一代一人限りの剣邪の紋を持つ最強剣士だった。<br>隠居後は鬼族の跡取りである暁の教育係として行動を共にしていた。<br>面倒見がよいが決して過保護ではなくいつでも一歩引いたところで周りの成長を見守るような立ち位置だった。</p>
<h3>エンバース調査報告</h3>
<ul><li>病にひどく敏感で体調が悪い者に対して過保護になるらしい。</li><li>実力者として知られる彼女だが、師である暁の父親には一度も勝てなかったとか。</li><li>言い寄ってきた男を眼力一つで黙らせたことがあるらしい。</li></ul></section>
</section>
<section id="jude" class="detail cd" hidden>
<a class="kansho" href="images/jude.webp" target="_blank" rel="noopener"><img src="images/jude.webp" alt="ジュードのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ジュード</h2><div class="chips"><span class="chip el" data-e="風">風属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#防衛リーダー</span><span class="chip tg">#バッファー</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>トルネードブラスト</h3>
<p>円形の範囲内で、自分と味方（自分を含め最大5部隊）の被ダメージを一定時間減らします。</p>
<dl class="stats"><dt>自分の被ダメージ（4秒）</dt><dd>-35%</dd><dt>味方の被ダメージ（4秒）</dt><dd>-14%</dd></dl>
<ul>
<li>自分に近い味方から順に対象になります</li>
<li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（累積時の下限は-75%）</li>
</ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>アイアンクラッド</h3>
<p>防御態勢を敷き、円形の範囲内にいる自分と味方の被ダメージを一定時間減らします。</p>
<dl class="stats"><dt>増幅Lv.1の被ダメージ（15秒）</dt><dd>-20%</dd><dt>増幅Lv.2の被ダメージ（15秒）</dt><dd>-40%</dd><dt>増幅Lv.3の被ダメージ（15秒）</dt><dd>-60%</dd></dl>
<ul>
<li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（累積時の下限は-75%）</li>
</ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>葛藤を踏みしめて</h3>
<p>歩兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>真実を見つめて</h3>
<p>敵2部隊以上と戦うとき、攻撃力が上がります。</p>
<dl class="stats"><dt>攻撃力</dt><dd>+70%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>背中を預けて</h3>
<p>施設を防衛するとき、攻撃力が上がります。</p>
<dl class="stats"><dt>施設防衛時攻撃力</dt><dd>+140%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル31/33の画面ですべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>風属性リーダー攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+12.5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+25%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+112.5%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『命を背負う鉄壁の守護者』</h3>
<p>統制の世界アンブレイン出身の戦闘員。<br>おおらかで優しいみんなの兄貴分。<br>ムードメーカーでよく場を和ませる。</p>
<dl class="stats prof"><dt>識別名</dt><dd>JD1-00101</dd><dt>出身世界</dt><dd>統制の世界アンブレイン</dd><dt>CV</dt><dd>中村悠一</dd><dt>イラスト</dt><dd>コザキユースケ</dd><dt>身長</dt><dd>188cm</dd><dt>誕生日</dt><dd>7月1日</dd><dt>好きな物</dt><dd>仲間、家族</dd><dt>嫌いな物</dt><dd>不和、不義理</dd><dt>目的</dt><dd>仲間を最後まで護り続ける</dd></dl>
<h3>元世界での動向</h3>
<p>討伐部隊のリーダーで驚異的な生命力と経験でみんなを導いた。<br>“ジュード”という愛称は当時の戦友たちにより識別名JDからもじってつけられたもの。<br>仲間をとても大切に思っているがそのせいで誰かが犠牲になることには耐えられず苦悩してしまう。<br>全ての苦痛は自分ひとりで背負えばいいと考えており自己犠牲精神が異常に強い。</p>
<h3>エンバース調査報告</h3>
<ul><li>体力には自信があるが、子供と遊ぶ時はその元気さに振り回されているようだ。</li><li>戦闘以外にも色々な手伝いをするためジュードが2人いると噂されたことがある。</li><li>自己犠牲的な性格を周囲に心配されることがあるが、そのこと自体にも頭を悩ませているという。</li></ul></section>
</section>
<section id="dariush" class="detail cd" hidden>
<a class="kansho" href="images/dariush.webp" target="_blank" rel="noopener"><img src="images/dariush.webp" alt="ダリューシュのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ダリューシュ</h2><div class="chips"><span class="chip el" data-e="闇">闇属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#歩兵ブレイカー</span><span class="chip tg">#部隊の勇士</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>フローイングスラッシュ</h3>
<p>単体に闇属性ダメージを与え、一定時間、敵の被ダメージを増やします。</p>
<dl class="stats"><dt>威力</dt><dd>1400</dd><dt>敵の被ダメージ（2秒）</dt><dd>+35%</dd></dl>
<ul>
<li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限は200%）</li>
</ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>ミラージュダンス</h3>
<p>剣舞で、円形の範囲内にいる自分と味方の与ダメージを一定時間上げます。</p>
<dl class="stats"><dt>増幅Lv.1の与ダメージ（15秒）</dt><dd>+10%</dd><dt>増幅Lv.2の与ダメージ（15秒）</dt><dd>+20%</dd><dt>増幅Lv.3の与ダメージ（15秒）</dt><dd>+30%</dd></dl>
<ul>
<li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限は200%）</li>
</ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>黄金の冒険譚</h3>
<p>弓兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>砂人のくびき</h3>
<p>駐屯していない部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>部隊時攻撃力</dt><dd>+42%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>果てなき蜃気楼</h3>
<p>歩兵が70%以上を占める編成の敵に対して、攻撃力が上がります。</p>
<dl class="stats"><dt>対歩兵攻撃力</dt><dd>+56%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33ですべて解放済みの状態）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>弓兵攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+90%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『華麗に紡ぐ英雄譚』</h3>
<p>黄金の世界ズィーヤード出身の剣士。<br>物腰柔らかいが他人に本心を<br>見せようとはしない。<br>ナルシストで自信家。</p>
<dl class="stats prof"><dt>本名</dt><dd>ダリューシュ・シャーハンシャー</dd><dt>出身世界</dt><dd>黄金の世界ズィーヤード</dd><dt>CV</dt><dd>内山昂輝</dd><dt>イラスト</dt><dd>コザキユースケ</dd><dt>身長</dt><dd>178cm</dd><dt>誕生日</dt><dd>11月24日</dd><dt>好きな物</dt><dd>ひとりの時間、動物（鷹や犬、馬など）</dd><dt>嫌いな物</dt><dd>権力者、偽善</dd><dt>目的</dt><dd>価値の付かない宝を手に入れる</dd></dl>
<h3>元世界での動向</h3>
<p>最下層身分“砂人”として生まれたダリューシュは、名を馳せたトレジャーハンターである。<br>彼自身は、世界中に散らばる数々の財宝を“永遠の眠りから解放する”という信念のもと活動していた。<br>また吟遊詩人の歌う物語に登場するほどの英雄としての功績もあり、冷静沈着な策略家の一面も持ち合わせている。<br>一方、育ての親であるカリームに大変な恩義を感じ彼の理想を後援していたりと義理堅い一面もある。</p>
<h3>エンバース調査報告</h3>
<ul><li>自由きままに発言しているのだが、何故か女性から絶大にモテるらしい。</li><li>よく勢いで詩を書く。もっぱら不評だが、彼は他人の声など少しも気にしていないらしい。</li><li>毎朝、馬や鳥に朝の挨拶をしている。動物たちもダリューシュの虜のようだ。</li></ul></section>
</section>
<section id="aether" class="detail cd" hidden>
<a class="kansho" href="images/aether.webp" target="_blank" rel="noopener"><img src="images/aether.webp" alt="アイテールのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>アイテール</h2><div class="chips"><span class="chip el" data-e="火">火属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#一撃必勝</span><span class="chip tg">#範囲攻撃</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>エクスプロージョン</h3>
<p>扇形の範囲内の敵（最大5部隊）に火属性ダメージを与え、一定時間、敵の与ダメージを下げます。</p>
<dl class="stats"><dt>威力</dt><dd>1160</dd><dt>敵の与ダメージ（2秒）</dt><dd>-14%</dd></dl>
<ul>
<li>対象の部隊数に応じて威力が減衰します。減衰率：2部隊85%／3部隊70%／4部隊55%／5部隊45%</li>
<li>範囲内なら、自分のほかの部隊と敵対中の敵部隊も対象候補で、自分に近い順に対象になります</li>
<li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（累積時の下限は-75%）</li>
</ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>アドレナリンラッシュ</h3>
<p>扇形の範囲内の敵に火属性ダメージ。</p>
<dl class="stats"><dt>増幅Lv.1の威力</dt><dd>2400</dd><dt>増幅Lv.2の威力</dt><dd>6000</dd><dt>増幅Lv.3の威力</dt><dd>10800</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>消えぬ渇望</h3>
<p>歩兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>終わらぬ闘争</h3>
<p>敵2部隊以上と戦うとき、攻撃力が上がります。</p>
<dl class="stats"><dt>攻撃力</dt><dd>+70%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>燃え尽きぬ火花</h3>
<p>チャージスキルの攻撃力が上がります。</p>
<dl class="stats"><dt>チャージスキル攻撃力</dt><dd>+84%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル31/33の画面ですべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>火属性リーダー攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+12.5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+25%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+112.5%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『燃え上がる闘争心』</h3>
<p>理知の世界プロメテア出身の剣士。<br>闘争本能の塊のような性格。<br>粗暴で乱暴だが、情に厚い一面もある。</p>
<dl class="stats prof"><dt>本名</dt><dd>アイテール</dd><dt>出身世界</dt><dd>理知の世界プロメテア</dd><dt>CV</dt><dd>岡本信彦</dd><dt>イラスト</dt><dd>lack</dd><dt>身長</dt><dd>165cm</dd><dt>誕生日</dt><dd>8月1日</dd><dt>好きな物</dt><dd>熱いタイマン、勝利をたたえる喝采</dd><dt>嫌いな物</dt><dd>うじうじした奴、自分より目立つ奴</dd><dt>目的</dt><dd>自分の強さを証明する</dd></dl>
<h3>元世界での動向</h3>
<p>戦闘特化の量産型クローンとして作られたアイテールは、そのクローンの中でも特に戦闘の才能が秀でていた。<br>大胆かつ豪快な戦闘スタイルが得意で先陣を切って突き進んでいくタイプ。<br>そのせいで無茶をして怪我を負い、上官のケイオスから注意を受けることがしばしばあった。<br>戦場を駆け抜け、彼自身の強さを最大限に発揮できる場でこそ輝く一面を持っている。</p>
<h3>エンバース調査報告</h3>
<ul><li>今よりも身長を伸ばしたいらしく、毎晩牛乳を飲むのが彼の日課らしい。</li><li>好き嫌いがなく、たくさん食べる。米粒一つすら残さない姿はまるでハンター。</li><li>怪我をした仲間や動物を見ると率先して手当てをするなど、情の深いところもあるらしい。</li></ul></section>
</section>
<section id="savana" class="detail cd" hidden>
<a class="kansho" href="images/savana.webp" target="_blank" rel="noopener"><img src="images/savana.webp" alt="鋼砕きのサバナのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>鋼砕きのサバナ</h2><div class="chips"><span class="chip el" data-e="水">水属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#魔獣コレクター</span><span class="chip tg">#成長促進</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>フロストバイト</h3>
<p>単体に水属性ダメージを与えます。悪魔が相手の場合は威力が上がります。</p>
<dl class="stats"><dt>悪魔への威力</dt><dd>2100</dd><dt>悪魔以外への威力</dt><dd>1400</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>アヴァランチブレイク</h3>
<p>円形の範囲内の敵に水属性ダメージ。</p>
<dl class="stats"><dt>増幅Lv.1の威力</dt><dd>2000</dd><dt>増幅Lv.2の威力</dt><dd>5000</dd><dt>増幅Lv.3の威力</dt><dd>9000</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>騒ぐんじゃねぇよ</h3>
<p>歩兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>残業代はでねぇぞ</h3>
<p>魔獣への攻撃力と、魔獣から得る経験値が上がります。</p>
<dl class="stats"><dt>対魔獣攻撃力</dt><dd>+84%</dd><dt>対魔獣獲得経験値</dt><dd>+84%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>仕込みの時間だ</h3>
<p>魔獣から得る素材が増える確率が上がります。</p>
<dl class="stats"><dt>対魔獣素材倍化率</dt><dd>+42%</dd></dl>
<p>倍化率の仕組み：100%ごとに最低獲得量の倍率が1増え、端数分の確率でさらに増える抽選があります。</p>
<ul>
<li>100%未満：抽選で獲得量2倍</li>
<li>101%以上：最低獲得量2倍、抽選で3倍</li>
</ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33の画面ですべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>歩兵攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+90%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『仁義に厚い静かな猛牛』</h3>
<p>獣爛の世界ガルガバル出身の用心棒。<br>パワーに優れたバッファローの獣人で<br>『蒼牛亭』の店長をしていた。</p>
<dl class="stats prof"><dt>本名</dt><dd>鋼砕き（はがねくだき）のサバナ</dd><dt>出身世界</dt><dd>獣爛の世界ガルガバル</dd><dt>CV</dt><dd>伊東健人</dd><dt>イラスト</dt><dd>西野幸治</dd><dt>身長</dt><dd>192cm</dd><dt>誕生日</dt><dd>6月24日</dd><dt>好きな物</dt><dd>仁義、酒（ザル）、野菜</dd><dt>嫌いな物</dt><dd>裏切り、おべっか、生肉</dd><dt>目的</dt><dd>仲間と共に店を続ける</dd></dl>
<h3>元世界での動向</h3>
<p>元は荒事を請け負う用心棒だったがある人に頼まれ『蒼牛亭』で働き始める。<br>本人は接客に不向きな性格だと思っているが真面目で実直な性格からファンが多い。<br>何よりも仁義を重んじるタイプで恩は必ず返す誠実さも持つ。</p>
<h3>エンバース調査報告</h3>
<ul><li>かなりの酒豪だが飲みすぎると寝落ちてしまうらしい。</li><li>ヴァルトの兄貴分ではあるが面倒事を持ってくる彼に呆れている節がある。</li><li>荒々しい見た目の割に野菜好きのため初対面の相手には驚かれることが多いようだ。</li></ul></section>
</section>
<section id="sakuya" class="detail cd" hidden>
<a class="kansho" href="images/sakuya.webp" target="_blank" rel="noopener"><img src="images/sakuya.webp" alt="サクヤのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>サクヤ</h2><div class="chips"><span class="chip el" data-e="雷">雷属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#騎兵ブレイカー</span><span class="chip tg">#範囲攻撃</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>電光連斬</h3>
<p>扇形の範囲内の敵（最大5部隊）に雷属性ダメージを与え、一定時間、敵の被ダメージを増やします。</p>
<dl class="stats"><dt>威力</dt><dd>1160</dd><dt>敵の被ダメージ</dt><dd>+21%（2秒）</dd></dl>
<ul>
<li>対象の部隊数が増えても威力は下がりません</li>
<li>範囲内なら、自分の他部隊と交戦中の敵部隊も対象候補になり、自分に近い順に選ばれます</li>
<li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（上限200%）</li>
</ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>円月旋斬</h3>
<p>回転斬りで、円形の範囲内の敵に雷属性ダメージ。</p>
<dl class="stats"><dt>増幅Lv.1の威力</dt><dd>2000</dd><dt>増幅Lv.2の威力</dt><dd>5000</dd><dt>増幅Lv.3の威力</dt><dd>9000</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>清心剣影</h3>
<p>歩兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>刀気一途</h3>
<p>リーダーが雷属性の部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>雷属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>純情剣舞</h3>
<p>騎兵が70%以上の編成の敵に対する攻撃力が上がります。</p>
<dl class="stats"><dt>対騎兵攻撃力</dt><dd>+56%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33の画面ですべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>歩兵攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+90%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『勇敢なる救済の刀』</h3>
<p>統制の世界アンブレイン出身の剣士。<br>明るく真面目なムードメーカー的存在。<br>素直過ぎるがゆえに少し天然な傾向がある。</p>
<dl class="stats prof"><dt>識別名</dt><dd>TD9-00398</dd><dt>出身世界</dt><dd>統制の世界アンブレイン</dd><dt>CV</dt><dd>髙橋李依</dd><dt>イラスト</dt><dd>LC*2</dd><dt>身長</dt><dd>148cm</dd><dt>誕生日</dt><dd>3月16日</dd><dt>好きな物</dt><dd>人の役に立つこと、炊事洗濯掃除</dd><dt>嫌いな物</dt><dd>仲間の足を引っ張ること、非道な行い</dd><dt>目的</dt><dd>誰も傷つくことのない世界を作る</dd></dl>
<h3>元世界での動向</h3>
<p>幼いころから人の役に立ちたいと望んでおり才能ある少年少女たちで構成される促成部隊に迷うことなく入隊した。<br>しかし訓練もままならないまま部隊は壊滅、辛うじてジュードに救われたサクヤは彼の部隊で新たな仲間たちと家族ともいえる信頼関係を築いていった。<br>“サクヤ”という愛称はその際にジュードから識別名をもじって付けられた。</p>
<h3>エンバース調査報告</h3>
<ul><li>周りから妹扱いされることが多いが、実は大人として見られたいらしい。</li><li>名前まで書いていたプリンを誰かに食べられた時は珍しくキレたらしい。</li><li>恥ずかしくて披露できていないが、持ちネタがいくつかあるらしい。</li></ul></section>
</section>
<section id="ivar" class="detail cd" hidden>
<a class="kansho" href="images/ivar.webp" target="_blank" rel="noopener"><img src="images/ivar.webp" alt="イヴァールのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>イヴァール</h2><div class="chips"><span class="chip el" data-e="土">土属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#魔獣コレクター</span><span class="chip tg">#成長促進</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>ウルフヘジン</h3>
<p>単体に土属性ダメージを与えます。超獣が相手の場合は威力が上がります。</p>
<dl class="stats"><dt>超獣への威力</dt><dd>2100</dd><dt>超獣以外への威力</dt><dd>1400</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>キングススレイド</h3>
<p>円形の範囲内の敵に土属性ダメージ。</p>
<dl class="stats"><dt>増幅Lv.1の威力</dt><dd>2000</dd><dt>増幅Lv.2の威力</dt><dd>5000</dd><dt>増幅Lv.3の威力</dt><dd>9000</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>君主の才</h3>
<p>騎兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+84%</dd><dt>騎兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>戦場の勇</h3>
<p>魔獣への攻撃力と、魔獣から得る経験値が上がります。</p>
<dl class="stats"><dt>対魔獣攻撃力</dt><dd>+84%</dd><dt>対魔獣獲得経験値</dt><dd>+84%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>氷王の覇</h3>
<p>魔獣から得る素材が増える確率が上がります。</p>
<dl class="stats"><dt>対魔獣素材倍化率</dt><dd>+42%</dd></dl>
<p>倍化率の仕組み：100%ごとに最低獲得量の倍率が1増え、端数分の確率でさらに増える抽選があります。</p>
<ul>
<li>100%未満：抽選で獲得量2倍</li>
<li>101%以上：最低獲得量2倍、抽選で3倍</li>
</ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル26/33の画面ではⅠ〜Ⅴが解放済み。Ⅵは合計30で解放。合計は全段階を解放した場合の値）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>土属性リーダー攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+12.5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+25%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+112.5%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『世界を揺るがす王のゲーム』</h3>
<p>氷壁の世界イルドリム出身のヴァイキング。<br>闘争を好み自ら戦場に赴くが、<br>権謀術数に長けた頭脳派の一面もある。</p>
<dl class="stats prof"><dt>本名</dt><dd>イヴァール・ビョルンソン</dd><dt>出身世界</dt><dd>氷壁の世界イルドリム</dd><dt>CV</dt><dd>小西克幸</dd><dt>イラスト</dt><dd>okazaki</dd><dt>身長</dt><dd>183cm</dd><dt>誕生日</dt><dd>12月3日</dd><dt>好きな物</dt><dd>勝利、戦い、派手で美しいもの</dd><dt>嫌いな物</dt><dd>退屈、凡庸なもの</dd><dt>目的</dt><dd>世界征服</dd></dl>
<h3>元世界での動向</h3>
<p>大国を率いて戦乱の世で暴れる若きヴァイキングの王。<br>地方の一豪族の生まれだが自らの剣と頭脳で瞬く間に強大な権力を手にし強国を築き上げた。<br>戦いが好きで自ら前線に出て大暴れするが、戦争や国盗り合戦をより大きなゲームとして捉え、勝つためなら手段を選ばない苛烈な一面がある。<br>衣装や装飾品に強いこだわりを持っており、粗野なヴァイキングたちとは一線を画した風貌をしている。</p>
<h3>エンバース調査報告</h3>
<ul><li>元々は貴族らしく剣と盾を装備していたが「ありきたりでつまらない」という理由で剣と斧の二刀流に変えたらしい。</li><li>美鈴、早雲ら天狗族にも彼の美的センサーは反応しているらしい。</li><li>腹筋を見せるような服装は、イルドリムにいた頃から寒さを我慢してでも貫き通しているこだわりらしい。</li></ul></section>
</section>
<section id="eli" class="detail cd" hidden>
<a class="kansho" href="images/eli.webp" target="_blank" rel="noopener"><img src="images/eli.webp" alt="エリ＝アノンのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>エリ＝アノン</h2><div class="chips"><span class="chip el" data-e="風">風属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#一撃必勝</span><span class="chip tg">#範囲攻撃</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>ストームブラスト</h3>
<p>扇形の範囲内の敵（最大5部隊）に風属性ダメージを与え、一定時間、敵の被ダメージを増やします。</p>
<dl class="stats"><dt>威力</dt><dd>1160</dd><dt>敵の被ダメージ</dt><dd>+21%（2秒）</dd></dl>
<ul>
<li>対象の部隊数が増えても威力は下がりません</li>
<li>範囲内なら、自分の他部隊と交戦中の敵部隊も対象候補になり、自分に近い順に選ばれます</li>
<li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（上限200%）</li>
</ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>マイティタービュランス</h3>
<p>旋風を起こし、円形の範囲内の敵に風属性ダメージ。</p>
<dl class="stats"><dt>増幅Lv.1の威力</dt><dd>2000</dd><dt>増幅Lv.2の威力</dt><dd>5000</dd><dt>増幅Lv.3の威力</dt><dd>9000</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>実験成功です</h3>
<p>弓兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>やる時はやります</h3>
<p>リーダーが風属性の部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>風属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>科学の力は偉大です</h3>
<p>チャージスキルの攻撃力が上がります。</p>
<dl class="stats"><dt>チャージスキル攻撃力</dt><dd>+84%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33の画面ですべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>兵士治療資源効率</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+2%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+4%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+18%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『科学を信じる誠実なエリート』</h3>
<p>煤塵の世界ティル＝ナ＝クラン出身の<br>科学者。<br>『産業連合評議会』研究開発部門の<br>主任研究員を務める秀才。</p>
<dl class="stats prof"><dt>本名</dt><dd>エリン・ヴェラ・リアノン</dd><dt>出身世界</dt><dd>煤塵の世界ティル＝ナ＝クラン</dd><dt>CV</dt><dd>渕上舞</dd><dt>イラスト</dt><dd>toi8</dd><dt>身長</dt><dd>162cm</dd><dt>誕生日</dt><dd>4月17日</dd><dt>好きな物</dt><dd>読書、計画を練ること</dd><dt>嫌いな物</dt><dd>想定外の事態</dd><dt>目的</dt><dd>科学の力で世界を良くする</dd></dl>
<h3>元世界での動向</h3>
<p>頭脳明晰な秀才で、若くして産業連合開発部門の主任研究員を任されていた。<br>計画を練ることが好きだが逆に想定外な出来事への対処が苦手。<br>そのため突飛な命令を下すコン＝ドウィンにも頭を抱える。<br>世のため人のために研究を進めようとするまっとうで真面目なタイプの科学者。</p>
<h3>エンバース調査報告</h3>
<ul><li>主任研究員時代は常に転職用の履歴書を携帯していたらしい。</li><li>仕事柄コミュニケーション能力が高いが、本来の彼女は内向的らしい。</li><li>元世界での抑圧が大きかったためここに来て一番生き生きとしている一人かもしれない。</li></ul></section>
</section>
<section id="raiga" class="detail cd" hidden>
<a class="kansho" href="images/raiga.webp" target="_blank" rel="noopener"><img src="images/raiga.webp" alt="銀光のライガのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>銀光のライガ</h2><div class="chips"><span class="chip el" data-e="水">水属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#勇猛</span><span class="chip tg">#カウンター</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>シルバーバレット</h3>
<p>単体に水属性ダメージ。敵が行軍速度低下状態の場合は、一定時間、敵の与ダメージも下げます。</p>
<dl class="stats"><dt>威力</dt><dd>1400</dd><dt>敵の与ダメージ（敵が行軍速度低下時）</dt><dd>-10.5%（8秒）</dd></dl>
<ul>
<li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（下限-75%）</li>
</ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>ウルトラヴァイオレンス</h3>
<p>強烈な一撃で、長方形の範囲内の敵に水属性ダメージ。</p>
<dl class="stats"><dt>増幅Lv.1の威力</dt><dd>2800</dd><dt>増幅Lv.2の威力</dt><dd>7000</dd><dt>増幅Lv.3の威力</dt><dd>12600</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>タクティカルファング</h3>
<p>騎兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+84%</dd><dt>騎兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>ワイルドスナイプ</h3>
<p>攻撃時に10%の確率で、通常攻撃の攻撃力が上がります。</p>
<dl class="stats"><dt>通常攻撃の攻撃力</dt><dd>+1050%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>アナーキーゲイル</h3>
<p>反撃の攻撃力が上がります。</p>
<dl class="stats"><dt>反撃攻撃力</dt><dd>+91%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル32/33の画面ですべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>騎兵攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+90%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『夜の帳を貫く弾丸』</h3>
<p>獣爛の世界ガルガバル出身のエージェント。<br>浪費癖と放蕩癖があり、<br>危険を惹きつけがちなアウトロー。</p>
<dl class="stats prof"><dt>本名</dt><dd>銀光（ぎんこう）のライガ</dd><dt>出身世界</dt><dd>獣爛の世界ガルガバル</dd><dt>CV</dt><dd>細谷佳正</dd><dt>イラスト</dt><dd>二色こぺ</dd><dt>身長</dt><dd>210cm</dd><dt>誕生日</dt><dd>5月5日</dd><dt>好きな物</dt><dd>肉、酒、ビリヤード</dd><dt>嫌いな物</dt><dd>我慢、停滞</dd><dt>目的</dt><dd>人生最高の一晩</dd></dl>
<h3>元世界での動向</h3>
<p>元『蒼牛亭』の店長でサバナとヴァルトの兄貴分だったが、一人どこかへと旅立ったのち数々の違法行為で懲役100年以上の刑を受ける。<br>その後、治安局との司法取引により、減刑と引き換えにエージェントとして危険な任務に駆り出されることとなった。<br>放蕩癖と浪費癖が玉に瑕なアウトロータイプだが、読書家で向学心が高い知的な一面もある。</p>
<h3>エンバース調査報告</h3>
<ul><li>エンバースの身分でどうやっているのかわからないが、頻繁に無一文になるらしい。</li><li>本好きで書庫の常連だが、彼がどこで本を読んでいるのかはユーバーも知らない。</li><li>ヴァルト達と飲み比べ大会を開き、食堂を半壊させたことがあるらしい。</li></ul></section>
</section>
<section id="hakuyuki" class="detail cd" hidden>
<a class="kansho" href="images/hakuyuki.webp" target="_blank" rel="noopener"><img src="images/hakuyuki.webp" alt="白幽姫のキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>白幽姫</h2><div class="chips"><span class="chip el" data-e="風">風属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#風の昂揚</span><span class="chip tg">#範囲攻撃</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>花風剣</h3>
<p>扇形の範囲内の敵（最大5部隊）に風属性ダメージを与え、一定時間、自分の被ダメージを軽減します。</p>
<dl class="stats"><dt>威力</dt><dd>1160</dd><dt>自分の被ダメージ</dt><dd>-14%（8秒）</dd></dl>
<ul>
<li>対象の部隊数に応じて威力が減衰します（減衰率：2部隊85%／3部隊70%／4部隊55%／5部隊45%）</li>
<li>範囲内なら、自分の他部隊と交戦中の敵部隊も対象候補になり、自分に近い順に選ばれます</li>
<li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（下限-75%）</li>
</ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>死ぬことは許しません</h3>
<p>円形の範囲に、自分や味方の軽傷兵士を回復し続ける領域を一定時間作ります。発動時には範囲内のスタン効果も解除します。</p>
<dl class="stats"><dt>増幅Lv.1の回復割合</dt><dd>0.9%（10秒）</dd><dt>増幅Lv.2の回復割合</dt><dd>1.8%（10秒）</dd><dt>増幅Lv.3の回復割合</dt><dd>3%（10秒）</dd></dl>
<ul>
<li>回復量は、出撃時の部隊兵士数に対する割合です</li>
</ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>妖瞳結界</h3>
<p>歩兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>白影弧月</h3>
<p>リーダーが風属性の部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>風属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>蛇姫幽幻</h3>
<p>騎兵が70%以上の編成の敵に対する攻撃力が上がります。</p>
<dl class="stats"><dt>対騎兵攻撃力</dt><dd>+56%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル31/33の画面ですべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>風属性リーダー攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+12.5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+25%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+112.5%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『美と秩序の支配者』</h3>
<p>戦刃の世界スオウ出身の戦士。<br>白蛇の化身で若くして白蛇族を率いる。<br>強力な妖力で多くの種族を下した。</p>
<dl class="stats prof"><dt>本名</dt><dd>白幽姫（はくゆうき）</dd><dt>出身世界</dt><dd>戦刃の世界スオウ</dd><dt>CV</dt><dd>市ノ瀬加那</dd><dt>イラスト</dt><dd>藤ちょこ</dd><dt>身長</dt><dd>164cm</dd><dt>誕生日</dt><dd>8月2日</dd><dt>好きな物</dt><dd>秩序、綺麗な着物</dd><dt>嫌いな物</dt><dd>混沌、見苦しいもの</dd><dt>目的</dt><dd>自らの秩序で美しい世界を作る</dd></dl>
<h3>元世界での動向</h3>
<p>強力な力を持ったカリスマ的なリーダーで白蛇族だけでなくその傘下に下った種族すらも率いて統治していた。<br>高潔な人格者で困っている人間には進んで助けようとする。<br>しかしそれは表向きの姿で実際は独善的で自分に異を唱えるものは敵味方関係なく粛清しようとする恐ろしい一面がある。</p>
<h3>エンバース調査報告</h3>
<ul><li>戦場でも豪華な着物を着ているが、汚したくない一心で本気を出せるからとのこと。</li><li>大人びて見えるが年相応のセンスも持ちこちらの世界の流行も把握しているらしい。</li><li>美意識の高さからか、机の上の物の配置が気に入らないと集中できなくなるらしい。</li></ul></section>
</section>
<section id="rain" class="detail cd" hidden>
<a class="kansho" href="images/rain.webp" target="_blank" rel="noopener"><img src="images/rain.webp" alt="レインのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>レイン</h2><div class="chips"><span class="chip el" data-e="火">火属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#勇猛</span><span class="chip tg">#不浄コレクター</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>フレイムソード</h3>
<p>単体に火属性ダメージを与えます。不浄が相手の場合は威力が上がります。</p>
<dl class="stats"><dt>不浄への威力</dt><dd>2100</dd><dt>不浄以外への威力</dt><dd>1400</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>グラウンドラヴァ</h3>
<p>円形の範囲内の敵に火属性ダメージ。不浄にはダメージが上がります。</p>
<dl class="stats"><dt>不浄への威力・増幅Lv.1</dt><dd>2400</dd><dt>不浄への威力・増幅Lv.2</dt><dd>6000</dd><dt>不浄への威力・増幅Lv.3</dt><dd>10800</dd><dt>不浄以外への威力・増幅Lv.1</dt><dd>2000</dd><dt>不浄以外への威力・増幅Lv.2</dt><dd>5000</dd><dt>不浄以外への威力・増幅Lv.3</dt><dd>9000</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>グランシェルトの騎士</h3>
<p>歩兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>騎士のプライド</h3>
<p>攻撃時に10%の確率で、通常攻撃の攻撃力が上がります。</p>
<dl class="stats"><dt>通常攻撃の攻撃力</dt><dd>+1050%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>燃えたつ心</h3>
<p>魔獣への攻撃力と、魔獣・不浄から得る素材が増える確率が上がります。</p>
<dl class="stats"><dt>対魔獣攻撃力</dt><dd>+84%</dd><dt>対魔獣素材倍化率</dt><dd>+42%</dd><dt>対不浄素材倍化率</dt><dd>+42%</dd></dl>
<p>倍化率の仕組み：100%ごとに最低獲得量の倍率が1増え、端数分の確率でさらに増える抽選があります。</p>
<ul>
<li>100%未満：抽選で獲得量2倍</li>
<li>101%以上：最低獲得量2倍、抽選で3倍</li>
</ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル25/33の画面ではⅠ〜Ⅴが解放済み。Ⅵは合計30で解放。合計は全段階を解放した場合の値）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>対不浄素材倍化率</th><th>対不浄メモリ倍化率</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+3%</td><td>+3%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+3%</td><td>+3%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+3%</td><td>+3%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+6%</td><td>+6%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+6%</td><td>+6%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+6%</td><td>+6%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+27%</td><td>+27%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『グランシェルトの騎士』</h3>
<p>異世界ラピス出身の騎士。<br>若くして飛空艇を任せられる実力者ながら、<br>良い意味でも悪い意味でも緊張感がない。</p>
<dl class="stats prof"><dt>本名</dt><dd>レイン</dd><dt>出身世界</dt><dd>ラピス（FFBEコラボ）</dd><dt>CV</dt><dd>岡本信彦</dd><dt>身長</dt><dd>175cm</dd><dt>誕生日</dt><dd>？？？？</dd><dt>好きな物</dt><dd>人助け、冒険</dd><dt>嫌いな物</dt><dd>犠牲、諦めること</dd><dt>目的</dt><dd>元の世界に帰る</dd></dl>
<h3>元世界での動向</h3>
<p>グランシェルト王国の騎士。<br>若くして飛空艇団を任される実力者。<br>明るく親しみやすい性格で王や民の信頼を得ている。<br>父はかつて王国騎士随一の実力者だったレーゲン。<br>しかし家族を置いて行方不明になったことから父には複雑な感情をもっている。</p>
<h3>エンバース調査報告</h3>
<ul><li>口癖の「グランシェルトの騎士として！」は文脈によって意味が変わるらしい。</li><li>料理が得意だと主張し時々スープを作るが評判はイマイチらしい。</li><li>元の世界で飛空艇乗りだったため、アニマ・アルカには興味津々らしい。</li></ul></section>
</section>
<section id="zidane" class="detail cd" hidden>
<a class="kansho" href="images/zidane.webp" target="_blank" rel="noopener"><img src="images/zidane.webp" alt="ジタンのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ジタン</h2><div class="chips"><span class="chip el" data-e="風">風属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#逆境昂揚</span><span class="chip tg">#範囲攻撃</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>ミールツイスター</h3>
<p>扇形の範囲内の敵（最大5部隊）に風属性ダメージを与え、一定時間、自分の被ダメージを軽減します。</p>
<dl class="stats"><dt>威力</dt><dd>1160</dd><dt>自分の被ダメージ</dt><dd>-14%（8秒）</dd></dl>
<ul>
<li>対象の部隊数に応じて威力が減衰します（減衰率：2部隊85%／3部隊70%／4部隊55%／5部隊45%）</li>
<li>範囲内なら、自分の他部隊と交戦中の敵部隊も対象候補になり、自分に近い順に選ばれます</li>
<li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（下限-75%）</li>
</ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>フリーエナジー</h3>
<p>盗賊の技で、扇形の範囲内の敵に風属性ダメージ。</p>
<dl class="stats"><dt>増幅Lv.1の威力</dt><dd>2400</dd><dt>増幅Lv.2の威力</dt><dd>6000</dd><dt>増幅Lv.3の威力</dt><dd>10800</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>盗賊の極意</h3>
<p>騎兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+84%</dd><dt>騎兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>タンタラス団員</h3>
<p>部隊の兵士数が50%以下になると、軽傷兵士を回復します。</p>
<dl class="stats"><dt>回復割合</dt><dd>10.5%</dd></dl>
<ul>
<li>発動は1回の出撃につき1度だけです</li>
<li>回復量は、出撃時の部隊兵士数に対する割合です</li>
<li>集結部隊のときや、施設・宝庫・資源地に駐屯しているときは発動しません</li>
</ul></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>独りじゃない</h3>
<p>部隊の兵士数が減るほど攻撃力が上がります。</p>
<dl class="stats"><dt>兵士が15%減るごとの攻撃力</dt><dd>+84%</dd></dl>
<ul>
<li>兵士数が85%／70%／55%／40%／25%／10%以下のときに発動し、最大6回分重なります</li>
<li>回復、援軍の到着、防衛施設のレベルアップで兵士数の割合や最大収容数が変わると、変化後の割合に合わせて発動数も増減します</li>
<li>施設防衛時の最大兵士数は、援軍の人数に関係なく、施設に収容できる最大値になります</li>
</ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル31/33の画面ですべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>研究加速</th><th>研究速度</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+300秒</td><td>+2%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>—</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>—</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>—</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>—</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>—</td><td>+4%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+300秒</td><td>+18%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『まっすぐな心を持つ陽気な盗賊』</h3>
<p>異世界ガイア出身の劇団員兼盗賊。<br>サルのように長い尻尾が特徴的。<br>判断力と行動力に長ける。</p>
<dl class="stats prof"><dt>本名</dt><dd>ジタン</dd><dt>出身世界</dt><dd>異世界（FF9コラボ）</dd><dt>CV</dt><dd>朴璐美</dd><dt>身長</dt><dd>173cm</dd><dt>誕生日</dt><dd>？？？？</dd><dt>好きな物</dt><dd>人助け、仲間、ロマンス</dd><dt>嫌いな物</dt><dd>ブリ虫の煮付け</dd><dt>目的</dt><dd>元の世界に帰る</dd></dl>
<h3>元世界での動向</h3>
<p>異世界ガイアの盗賊。<br>「タンタラス」という劇団兼盗賊団に所属し、普段は演劇をしながら盗賊稼業も行っていた<br>しかし、とある王女を誘拐する任務に参加したことで人生が大きく転換していく。<br>自身の素性についてほとんど知らず、故郷を探し求めて旅に出たという過去がある。</p>
<h3>エンバース調査報告</h3>
<ul><li>レンゴクに迷い込んで早々、アニマ・アルカで盗みを繰り返していたらしい。</li><li>アニマ・アルカに劇場を作ろうとマスターに直談判しているらしい。</li><li>シッポ仲間でノリの近いヴァルトとは仲良くしているらしい。</li></ul></section>
</section>
<section id="hemera" class="detail cd" hidden>
<a class="kansho" href="images/hemera.webp" target="_blank" rel="noopener"><img src="images/hemera.webp" alt="ヘーメラーのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ヘーメラー</h2><div class="chips"><span class="chip el" data-e="光">光属性</span><span class="chip">統率</span><span class="chip tg">#オールリーダー</span><span class="chip tg">#勇猛</span><span class="chip tg">#堕天コレクター</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>スラッシングヘイロー</h3>
<p>単体に光属性ダメージを与えます。堕天が相手の場合は威力が上がります。</p>
<dl class="stats"><dt>堕天への威力</dt><dd>2100</dd><dt>堕天以外への威力</dt><dd>1400</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>スーパーノヴァ</h3>
<p>超新星のような力を放ち、円形の範囲内の敵に光属性ダメージ。堕天にはダメージが上がります。</p>
<dl class="stats"><dt>堕天への威力・増幅Lv.1</dt><dd>2400</dd><dt>堕天への威力・増幅Lv.2</dt><dd>6000</dd><dt>堕天への威力・増幅Lv.3</dt><dd>10800</dd><dt>堕天以外への威力・増幅Lv.1</dt><dd>2000</dd><dt>堕天以外への威力・増幅Lv.2</dt><dd>5000</dd><dt>堕天以外への威力・増幅Lv.3</dt><dd>9000</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>成功の因子</h3>
<p>部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>攻撃力</dt><dd>+70%</dd><dt>行軍速度</dt><dd>+31.5%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>終焉の叫び</h3>
<p>攻撃時に15%の確率で、通常攻撃の攻撃力が上がります。</p>
<dl class="stats"><dt>通常攻撃の攻撃力</dt><dd>+1050%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>妹の心姉知らず</h3>
<p>魔獣への攻撃力と、魔獣・堕天から得る素材が増える確率が上がります。</p>
<dl class="stats"><dt>対魔獣攻撃力</dt><dd>+84%</dd><dt>対魔獣素材倍化率</dt><dd>+42%</dd><dt>対堕天素材倍化率</dt><dd>+42%</dd></dl>
<p>倍化率の仕組み：100%ごとに最低獲得量の倍率が1増え、端数分の確率でさらに増える抽選があります。</p>
<ul>
<li>100%未満：抽選で獲得量2倍</li>
<li>101%以上：最低獲得量2倍、抽選で3倍</li>
</ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33の画面ですべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>光属性リーダー攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+12.5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+25%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+112.5%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『姉を守るため覚醒した最強の妹』</h3>
<p>理知の世界プロメテア出身の戦闘員。<br>過酷な実験により心身が<br>不安定になっている。</p>
<dl class="stats prof"><dt>本名</dt><dd>ヘーメラー</dd><dt>出身世界</dt><dd>理知の世界プロメテア</dd><dt>CV</dt><dd>ファイルーズあい</dd><dt>イラスト</dt><dd>moeto</dd><dt>身長</dt><dd>155cm</dd><dt>誕生日</dt><dd>8月18日</dd><dt>好きな物</dt><dd>ニュクス、ニュクスがくれる花、甘いもの</dd><dt>嫌いな物</dt><dd>手術室、消毒液のにおい</dd><dt>目的</dt><dd>姉の敵を全て潰す</dd></dl>
<h3>元世界での動向</h3>
<p>ニュクスの妹で、その希少な遺伝子からかつては救世主として期待された存在だったが、能力開発に失敗し心身に深刻な後遺症を負うことになる。<br>しかし、その後も世界のために戦い続ける姉を守るべくさらなる実験に身を投じていく。<br>実験の結果、ついに強大な力を手にすることはできたが、その結末は皮肉なものとなった。</p>
<h3>エンバース調査報告</h3>
<ul><li>元の世界での記憶が曖昧になっており、ニュクスとは少しぎこちないらしい。</li><li>過去のトラウマから病院嫌いで、ソフィアがいつも心配しているらしい。</li><li>レンゴクに召喚された今でも、潜在的に「魔獣化」の兆候が残っているらしい。</li></ul></section>
</section>
<section id="heranea" class="detail cd" hidden>
<a class="kansho" href="images/heranea.webp" target="_blank" rel="noopener"><img src="images/heranea.webp" alt="ヘラ＝ネアのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ヘラ＝ネア</h2><div class="chips"><span class="chip el" data-e="闇">闇属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#騎兵ブレイカー</span><span class="chip tg">#部隊の勇士</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>エルヴァンカース</h3>
<p>単体に闇属性ダメージを与え、一定時間、敵が受けるダメージを増やします。</p>
<dl class="stats"><dt>威力</dt><dd>1400</dd><dt>敵の被ダメージ（2秒）</dt><dd>+35%</dd></dl>
<ul><li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限200%）</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>グリモワールブラスト</h3>
<p>古い魔術書の禁じられた呪文で、扇形の範囲内の敵に闇属性ダメージを与えます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2400</dd><dt>威力・増幅Lv.2</dt><dd>6000</dd><dt>威力・増幅Lv.3</dt><dd>10800</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>森の魔女</h3>
<p>歩兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>帽子の奉仕</h3>
<p>駐屯していない部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>部隊時攻撃力</dt><dd>+63%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>根源の魔力</h3>
<p>騎兵が70%以上の編成の敵に対する攻撃力が上がります。</p>
<dl class="stats"><dt>対騎兵攻撃力</dt><dd>+84%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33の画面ですべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>闇属性リーダー攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+12.5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+25%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+112.5%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『太古の知恵を持つ森の魔女』</h3>
<p>煤塵の世界ティル＝ナ＝クラン出身の<br>魔法使い。<br>非常に長命で産業化以前の<br>エルフ文化を受け継ぐ希少な存在。</p>
<dl class="stats prof"><dt>本名</dt><dd>ヘラヴィーサ・ヴェラ・グリートーネア</dd><dt>出身世界</dt><dd>煤塵の世界ティル＝ナ＝クラン</dd><dt>CV</dt><dd>生天目仁美</dd><dt>イラスト</dt><dd>清民</dd><dt>身長</dt><dd>169cm</dd><dt>誕生日</dt><dd>10月24日</dd><dt>好きな物</dt><dd>知識、睡眠、森</dd><dt>嫌いな物</dt><dd>労働、争い、面倒ごと</dd><dt>目的</dt><dd>森で静かに暮らす</dd></dl>
<h3>元世界での動向</h3>
<p>エルフの中でも珍しい長命種の魔女。<br>世界が産業化される前から生きており、自然が失われていく様に憂慮していたが、俗世を嫌い森で隠居生活を送っていた。<br>半ば伝説の存在と化しており、レジスタンスも権威付けのためにその名を利用していた。<br>当人はその状況を許しつつも直接関わる気はなかったが、やがて自身の因縁とも向き合う中で重い腰を上げることになる。</p>
<h3>エンバース調査報告</h3>
<ul><li>被っている帽子は使い魔であり、本人の代わりによくしゃべるらしい。</li><li>強力な魔力により、未来視ともいえる予知能力を持つとされている。</li><li>同じ長命種であるマエル＝イッドのことは気が遠くなるほど昔から知っているらしい。</li></ul></section>
</section>
<section id="urfaswim" class="detail cd" hidden>
<a class="kansho" href="images/urfaswim.webp" target="_blank" rel="noopener"><img src="images/urfaswim.webp" alt="ウルファ［遊泳］のキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ウルファ［遊泳］</h2><div class="chips"><span class="chip el" data-e="雷">雷属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#勇猛</span><span class="chip tg">#俊足</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>顔面狙いでいきます！</h3>
<p>単体に雷属性ダメージを与え、一定時間、自分の与ダメージを上げます。</p>
<dl class="stats"><dt>威力</dt><dd>1400</dd><dt>与ダメージ（2秒）</dt><dd>+42%</dd></dl>
<ul><li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限200%）</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>水着侍従の名に懸けて！</h3>
<p>水着侍従となった忠誠の一撃で、扇形の範囲内の敵に雷属性ダメージを与えます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2400</dd><dt>威力・増幅Lv.2</dt><dd>6000</dd><dt>威力・増幅Lv.3</dt><dd>10800</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>夏休み返上</h3>
<p>騎兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+84%</dd><dt>騎兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>プロの水着侍従</h3>
<p>攻撃時に15%の確率で、通常攻撃の攻撃力が上がります。</p>
<dl class="stats"><dt>通常攻撃の攻撃力</dt><dd>+1050%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>夏バテ撃退！</h3>
<p>施設への攻撃力が上がります。さらに拠点から出撃した後、一定時間は行軍速度が上がります。</p>
<dl class="stats"><dt>行軍速度（10秒）</dt><dd>+98%</dd><dt>対施設攻撃力</dt><dd>+84%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル25/33の画面ではⅠ〜Ⅴが解放済み。Ⅵは合計30で解放。合計は全段階を解放した場合の値）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>雷属性リーダー攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+12.5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+25%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+112.5%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『最高のバカンスを提供する水着侍従』</h3>
<p>黄金の世界ズィーヤード出身の戦士。<br>メリケの無茶ぶりにより水着侍従<br>へと転身することになった。</p>
<dl class="stats prof"><dt>本名</dt><dd>ウルファ・アイドアン</dd><dt>出身世界</dt><dd>黄金の世界ズィーヤード</dd><dt>CV</dt><dd>桑原由気</dd><dt>イラスト</dt><dd>SQEX（原画：LC*2）</dd><dt>身長</dt><dd>158cm</dd><dt>誕生日</dt><dd>9月2日</dd><dt>好きな物</dt><dd>メリケ、家事仕事、武器の手入れ</dd><dt>嫌いな物</dt><dd>メリケに仇なすもの、訓練</dd><dt>目的</dt><dd>完璧な水着侍従になる</dd></dl>
<h3>元世界での動向</h3>
<p>メリケに仕える侍従兼護衛の戦士。<br>砂漠に覆われたズィーヤードでは水をふんだんに使うことが富の象徴であり、メリケの邸宅にも大きなプールがあった。<br>しかしウルファは体質的に水に浮くことができない。欠点を抱えたまま完璧な侍従を名乗れるのだろうか？<br>自らを追い込むような厳しい特訓の末、ついに水中戦のプロとなったウルファ。<br>だが水に浮かぶことだけは最後までできなかったという。</p>
<h3>エンバース調査報告</h3>
<ul><li>水着姿で季節も場所も問わずどこにでも出没する。初めの頃は皆に驚かれたが次第に何も言われなくなった。</li><li>プールの管理を任されており、清掃や手入れを欠かさず行っている。その仕事ぶりには定評がある。</li><li>水に浮かないため、浮き輪が手放せない。サクヤと共に水泳の練習に励んでいたが現在もまだ潜水しかできないようだ。</li></ul></section>
</section>
<section id="epure" class="detail cd" hidden>
<a class="kansho" href="images/epure.webp" target="_blank" rel="noopener"><img src="images/epure.webp" alt="闇酔いのエプレのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>闇酔いのエプレ</h2><div class="chips"><span class="chip el" data-e="土">土属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#一撃必勝</span><span class="chip tg">#意地の奮闘</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>チョキチョキする……？</h3>
<p>単体に土属性ダメージを与えます。発動すると強化状態になり、次回のチャージスキルが強化されます。強化したチャージスキルを使うと、強化状態は解除されます。</p>
<dl class="stats"><dt>威力</dt><dd>1400</dd><dt>強化時の威力</dt><dd>2800</dd></dl>
<ul><li>強化状態は行軍中と駐屯先ごとに維持され、帰還すると解除されます</li><li>援軍中は強化状態が変化しません</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>挟み切ってあげる…！</h3>
<p>抑え込んだ感情を解き放つ攻撃で、円形の範囲内の敵に土属性ダメージ。一定時間、敵の与ダメージを下げます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2000</dd><dt>敵の与ダメージ・増幅Lv.1（3秒）</dt><dd>-10%</dd><dt>威力・増幅Lv.2</dt><dd>5000</dd><dt>敵の与ダメージ・増幅Lv.2（3秒）</dt><dd>-24%</dd><dt>威力・増幅Lv.3</dt><dd>9000</dd><dt>敵の与ダメージ・増幅Lv.3（3秒）</dt><dd>-40%</dd></dl>
<ul><li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（累積時の下限-75%）</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>拝んでもいい…？</h3>
<p>歩兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>あたしって重い…？</h3>
<p>部隊の兵士数が50%以下になったとき、軽傷兵士を回復します。</p>
<dl class="stats"><dt>回復割合</dt><dd>10.5%</dd></dl>
<ul><li>1回の出撃につき1度だけ発動します</li><li>出撃時の部隊兵士数に対する割合で回復します</li><li>集結部隊のときや、施設・宝庫・資源地に駐屯しているときは発動しません</li></ul></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>尊すぎない…？</h3>
<p>チャージスキルの攻撃力が上がります。</p>
<dl class="stats"><dt>チャージスキル攻撃力</dt><dd>+126%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル26/33の画面ではⅠ〜Ⅴが解放済み。Ⅵは合計30で解放。合計は全段階を解放した場合の値）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>歩兵攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+90%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『推しのためならどこまでも』</h3>
<p>獣爛の世界ガルガバル出身のホステス。<br>内向的なモルモットの獣人だが、<br>ホストに貢ぐお金を稼ぐために<br>『スプリング・ラビット』で働いていた。</p>
<dl class="stats prof"><dt>本名</dt><dd>闇酔いのエプレ</dd><dt>出身世界</dt><dd>獣爛の世界ガルガバル</dd><dt>CV</dt><dd>石川由依</dd><dt>イラスト</dt><dd>okazaki</dd><dt>身長</dt><dd>162cm</dd><dt>誕生日</dt><dd>8月28日</dd><dt>好きな物</dt><dd>推し、可愛い服、可愛いコスメ</dd><dt>嫌いな物</dt><dd>自分、社交</dd><dt>目的</dt><dd>推しの一番になる</dd></dl>
<h3>元世界での動向</h3>
<p>推しに貢ぐことをやめられないモルモット獣人のホステス。<br>幼い頃から内向的で引っ込み思案だが街でサバナに優しくしてもらった経験からサバナ推しに目覚めオシャレを頑張るようになった。<br>またサバナの働く『蒼牛亭』にお金を落とすために、接客業に不向きな性格ながら『スプリング・ラビット』のホステスとして働いていた。<br>自己肯定感が低く気分の浮き沈みが激しいため、精神的に追い詰められると自分の服のリボンを鋏で切り裂いてしまう悪癖がある。</p>
<h3>エンバース調査報告</h3>
<ul><li>マスターを物陰から覗き見る姿が偵察兵に目撃されており、密偵と間違えられたことがあるらしい。</li><li>小声でぼそぼそ話すため、ホステス時代は相手に顔を近づけて会話していた。それが一部で「ガチ恋距離」だと好評だったそう。</li><li>なにかと刻みたがるニュクスに「よかったら」とリボンを差し出して引かれたことがあるらしい。</li></ul></section>
</section>
<section id="nier2b" class="detail cd" hidden>
<a class="kansho" href="images/nier2b.webp" target="_blank" rel="noopener"><img src="images/nier2b.webp" alt="2Bのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>2B</h2><div class="chips"><span class="chip el" data-e="火">火属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#火の昂揚</span><span class="chip tg">#逆境昂揚</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>斬機破刃</h3>
<p>単体に火属性ダメージを与え、一定時間、自分の与ダメージを上げます。</p>
<dl class="stats"><dt>威力</dt><dd>1400</dd><dt>与ダメージ（2秒）</dt><dd>+42%</dd></dl>
<ul><li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限200%）</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>支援行動</h3>
<p>冷静な判断で支援を行い、自分や味方の軽傷兵士を回復し続ける領域を、円形の範囲に一定時間発生させます。発動時には、範囲内のスタン・暗闇・沈黙・行軍速度低下の効果を解除します。</p>
<dl class="stats"><dt>回復割合・増幅Lv.1（10秒）</dt><dd>0.9%</dd><dt>回復割合・増幅Lv.2（10秒）</dt><dd>1.8%</dd><dt>回復割合・増幅Lv.3（10秒）</dt><dd>3%</dd></dl>
<ul><li>出撃時の部隊兵士数に対する割合で回復します</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>攻撃用プロトコル</h3>
<p>歩兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>熱量増幅プラグイン・チップ</h3>
<p>リーダーが火属性の部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>火属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>緊急攻勢プログラム</h3>
<p>部隊の兵士数が減ると攻撃力が上がります。</p>
<dl class="stats"><dt>15%減少するたびの攻撃力</dt><dd>+84%</dd></dl>
<ul><li>部隊の兵士数が85%・70%・55%・40%・25%・10%以下になるたびに発動し、最大6回分重複します</li><li>部隊の回復、援軍の到着、防衛施設のレベルアップなどで収容できる最大兵士数が変わると、変化後の割合に応じて発動数も増減します</li><li>施設防衛時は、援軍の兵士数に関わらず、収容できる最大兵士数が最大値になります</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル25/33の画面ではⅠ〜Ⅴが解放済み。Ⅵは合計30で解放。合計は全段階を解放した場合の値）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>建設加速</th><th>建設速度</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+300秒</td><td>+2%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>—</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>—</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>—</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>—</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>—</td><td>+4%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+300秒</td><td>+18%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『人類に栄光あれ』</h3>
<p>「ヨルハ部隊」に所属する<br>汎用戦闘モデルのアンドロイド。<br>好戦的な性格の機体が多いB型において、<br>2Bは比較的冷静沈着な性格をしている。</p>
<dl class="stats prof"><dt>本名</dt><dd>ヨルハ二号B型</dd><dt>出身世界</dt><dd>異世界(NieRシリーズコラボ)</dd><dt>CV</dt><dd>石川由依</dd><dt>身長</dt><dd>168cm (ヒール含む)</dd><dt>誕生日</dt><dd>????</dd><dt>好きな物</dt><dd>????</dd><dt>嫌いな物</dt><dd>????</dd><dt>目的</dt><dd>機械生命体から地球を奪還する</dd></dl>
<h3>元世界での動向</h3>
<p>地球奪還の為に刃を振るうヨルハ部隊の一翼。<br>感情を持つことを禁止するヨルハ部隊の規則を遵守している。<br>作戦行動をともにする9Sに深い信頼を寄せており、彼の身を案じて時に無茶な行動をとる事も少なくない。</p>
<h3>エンバース調査報告</h3>
<ul><li>B型はバトルに特化したモデル。近接戦闘を最も得意としている。</li><li>『さん』付けなど、名前を呼ぶときに敬称は要らないらしい。</li><li>スリーサイズは84cm、56cm、88cm　体重148.8kg</li><li>とある真っ白な街からレンゴクに迷い込んだようだが原因は不明。</li></ul></section>
</section>
<section id="kaine" class="detail cd" hidden>
<a class="kansho" href="images/kaine.webp" target="_blank" rel="noopener"><img src="images/kaine.webp" alt="カイネのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>カイネ</h2><div class="chips"><span class="chip el" data-e="土">土属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#一撃必勝</span><span class="chip tg">#闘志の鼓動</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>※○△☆※が！</h3>
<p>単体に土属性ダメージを与えます。発動すると強化状態になり、自身の次回のチャージスキルが強化されます。強化したチャージスキルを発動したときは、強化状態にならず、強化状態は解除されます。</p>
<dl class="stats"><dt>威力</dt><dd>1400</dd><dt>強化時の威力</dt><dd>2800</dd></dl>
<ul><li>強化状態は行軍中と駐屯先ごとに維持され、帰還すると解除されます</li><li>援軍中は強化状態が変化しません</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>ギタギタに刻んでやる！</h3>
<p>気迫に満ちた攻撃で、扇形の範囲内の敵に土属性ダメージを与えます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2400</dd><dt>威力・増幅Lv.2</dt><dd>6000</dd><dt>威力・増幅Lv.3</dt><dd>10800</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>マモノ憑き</h3>
<p>騎兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+84%</dd><dt>騎兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>復讐ノ果て</h3>
<p>駐屯していない部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>部隊時攻撃力</dt><dd>+63%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>復讐の刃</h3>
<p>チャージスキルの攻撃力が上がります。</p>
<dl class="stats"><dt>チャージスキル攻撃力</dt><dd>+126%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル31/33の画面ではⅠ〜Ⅵがすべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>研究加速</th><th>研究速度</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+300秒</td><td>+2%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>—</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>—</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>—</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>—</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>—</td><td>+4%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+300秒</td><td>+18%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『半陰の双剣』</h3>
<p>左半身をマモノに侵されている<br>「マモノ憑き」の女戦士。<br>見た目に反して、口も態度も粗野で乱暴、<br>大ざっぱで大喰らい。</p>
<dl class="stats prof"><dt>本名</dt><dd>カイネ</dd><dt>出身世界</dt><dd>異世界(NieRシリーズコラボ)</dd><dt>CV</dt><dd>田中敦子</dd><dt>身長</dt><dd>172cm</dd><dt>誕生日</dt><dd>????</dd><dt>好きな物</dt><dd>仲間</dd><dt>嫌いな物</dt><dd>マモノ</dd><dt>目的</dt><dd>マモノへの復讐</dd></dl>
<h3>元世界での動向</h3>
<p>半陰陽であることを理由に酷いいじめを受けてきた反動と、日光に弱いマモノの侵食を防ぐため露出の激しい服装を好むようになった。<br>手にした2本の刀で、向かってくるマモノを切り刻む。</p>
<h3>エンバース調査報告</h3>
<ul><li>「月の涙」の髪飾りは、亡き祖母の形見。</li><li>『下着女』と呼ばれる事があるらしい。</li><li>気に入らないことには暴力で対応するなど、きわめて社会性を欠いている。</li><li>とある深い森を彷徨っている間に何故かレンゴクに迷い込んでいたという。</li></ul></section>
</section>
<section id="nyxblue" class="detail cd" hidden>
<a class="kansho" href="images/nyxblue.webp" target="_blank" rel="noopener"><img src="images/nyxblue.webp" alt="ニュクス［蒼炎］のキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ニュクス［蒼炎］</h2><div class="chips"><span class="chip el" data-e="水">水属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#弓兵ブレイカー</span><span class="chip tg">#範囲攻撃</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>エヴォリューションコア</h3>
<p>扇形の範囲内の敵（最大5部隊）に水属性ダメージを与え、さらに一定時間、敵の被ダメージを増加させます。</p>
<dl class="stats"><dt>威力</dt><dd>1250</dd><dt>敵の被ダメージ（2秒）</dt><dd>+21%</dd></dl>
<ul><li>対象の部隊数に応じて威力が減衰します（2/3/4/5部隊で85%/70%/55%/45%）</li><li>範囲内にいれば、自分の他の部隊や敵対中の敵部隊も攻撃対象の候補になり、候補のうち自分からの距離が近い順に対象になります</li><li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限200%）</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>スプリームフォース</h3>
<p>目覚めた新たな力を解放し、扇形の範囲内の敵に水属性ダメージを与えます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2400</dd><dt>威力・増幅Lv.2</dt><dd>6000</dd><dt>威力・増幅Lv.3</dt><dd>10800</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>絶望の鎖</h3>
<p>騎兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+84%</dd><dt>騎兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>新たな決意</h3>
<p>リーダーが水属性の部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>水属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>あの日の先へ</h3>
<p>弓兵が70%以上の部隊編成の敵に対する攻撃力が上がります。</p>
<dl class="stats"><dt>対弓兵攻撃力</dt><dd>+84%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル27/33の画面ではⅠ〜Ⅴが解放済み。Ⅵは合計30で解放。合計は全段階を解放した場合の値）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>騎兵攻撃力</th><th>ニュクス［蒼炎］コイン獲得量</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+10%</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20%</td><td>+30%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+90%</td><td>+100%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『贖罪の果ての希望』</h3>
<p>ニュクスの新たな姿。<br>長く目を背けてきた破滅の記憶と向き合い、<br>彼女は今を守るための力を得る。</p>
<dl class="stats prof"><dt>本名</dt><dd>ニュクス</dd><dt>出身世界</dt><dd>理知の世界プロメテア</dd><dt>CV</dt><dd>髙橋ミナミ</dd><dt>イラスト</dt><dd>SQEX(原画:コザキユースケ)</dd><dt>身長</dt><dd>165cm</dd><dt>誕生日</dt><dd>6月29日</dd><dt>好きな物</dt><dd>妹、ガーデニング、本</dd><dt>嫌いな物</dt><dd>社交辞令、なれ合い</dd><dt>目的</dt><dd>今ここにあるものを守るため</dd></dl>
<h3>元世界での動向</h3>
<p>かつて守るべきものを自らの手で焼いた。<br>この姿は彼女が目を背けてきた罪、<br>そのものだ。<br>しかし彼女は受け入れた。<br>この力も、この姿も、<br>今の彼女には必要なものだから。<br>この地、レンゴクで得たもの。<br>新たな「守るべきもの」のために<br>ニュクスは忌むべき蒼炎を身に纏う。</p>
<h3>エンバース調査報告</h3>
<ul><li>プロメテアでの因子の改造によってニュクスはこの姿に変化した。</li><li>この姿はかつてのニュクスの強くありたいという願いが具現化したもの。</li><li>アニマ・アルカの子供達には、かっこいいと人気である。</li></ul></section>
</section>
<section id="alef" class="detail cd" hidden>
<a class="kansho" href="images/alef.webp" target="_blank" rel="noopener"><img src="images/alef.webp" alt="アレフのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>アレフ</h2><div class="chips"><span class="chip el" data-e="闇">闇属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#逆境昂揚</span><span class="chip tg">#範囲攻撃</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>クワイエットダガー</h3>
<p>扇形の範囲内の敵（最大5部隊）に闇属性ダメージを与え、さらに一定時間、自分の被ダメージを軽減します。</p>
<dl class="stats"><dt>威力</dt><dd>1250</dd><dt>自分の被ダメージ（2秒）</dt><dd>-56%</dd></dl>
<ul><li>対象の部隊数に応じて威力が減衰します（2/3/4/5部隊で85%/70%/55%/45%）</li><li>範囲内にいれば、自分の他の部隊や敵対中の敵部隊も攻撃対象の候補になり、候補のうち自分からの距離が近い順に対象になります</li><li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（累積時の下限-75%）</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>カースブレイカー</h3>
<p>呪いを欺いた異質な力で、円形の範囲内の敵に闇属性ダメージを与えます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2000</dd><dt>威力・増幅Lv.2</dt><dd>5000</dd><dt>威力・増幅Lv.3</dt><dd>9000</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>壊すだけ</h3>
<p>騎兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+84%</dd><dt>騎兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>一息でおしまい</h3>
<p>駐屯していない部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>部隊時攻撃力</dt><dd>+63%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>となりにいて</h3>
<p>部隊の兵士数が減ると攻撃力が上がります。</p>
<dl class="stats"><dt>15%減少するたびの攻撃力</dt><dd>+84%</dd></dl>
<ul><li>部隊の兵士数が85%・70%・55%・40%・25%・10%以下になるたびに発動し、最大6回分重複します</li><li>部隊の回復、援軍の到着、防衛施設のレベルアップなどで収容できる最大兵士数が変わると、変化後の割合に応じて発動数も増減します</li><li>施設防衛時は、援軍の兵士数に関わらず、収容できる最大兵士数が最大値になります</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル30/33の画面ではⅠ〜Ⅵがすべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>騎兵攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+90%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『姉を守る優しき鋭牙』</h3>
<p>黄金の世界ズィーヤード出身の暗殺者。<br>人見知りで、なかなか他者に心を開かないが<br>大好きな姉のためならなんでもできる。</p>
<dl class="stats prof"><dt>本名</dt><dd>アレフ</dd><dt>出身世界</dt><dd>黄金の世界ズィーヤード</dd><dt>CV</dt><dd>花守ゆみり</dd><dt>イラスト</dt><dd>穂里みきね</dd><dt>身長</dt><dd>144cm</dd><dt>誕生日</dt><dd>12月11日</dd><dt>好きな物</dt><dd>姉、静かな時間</dd><dt>嫌いな物</dt><dd>姉に危害を加える人、大きな声</dd><dt>目的</dt><dd>お姉ちゃんが笑顔で暮らせること</dd></dl>
<h3>元世界での動向</h3>
<p>生まれながらの暗殺者であり、その不幸な境遇に心を閉ざしてしまうが、常に自分に優しく笑いかけてくれる姉の存在があることで、その均衡を保ってきた。<br>本当は危険な場所から離れて暮らしたいが、復讐に心を委ねた姉のために戦いに身を投じる。<br>彼には姉のような毒の力はないが、彼の血を飲むとたちまち傷が癒えるという。<br>血を流し人を殺す姉と血を飲ませ傷を癒やす弟、彼らはふたりで『呪毒』の力を使っている。</p>
<h3>エンバース調査報告</h3>
<ul><li>声が大きくてガラの悪いアイテールがとても苦手らしい。</li><li>普段はとても声が小さいが、ライラが隣にいると少しだけ大きい声が出せるらしい。</li><li>癖で気配を消してしまうため、近くにいても気付かれずに丸一日経ってしまったこともあるらしい。</li></ul></section>
</section>
<section id="gaia" class="detail cd" hidden>
<a class="kansho" href="images/gaia.webp" target="_blank" rel="noopener"><img src="images/gaia.webp" alt="ガイアのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ガイア</h2><div class="chips"><span class="chip el" data-e="土">土属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#土の昂揚</span><span class="chip tg">#勇猛</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>テラ・マーテル</h3>
<p>単体に土属性ダメージを与え、さらに一定時間、敵の被ダメージを増加させます。</p>
<dl class="stats"><dt>威力</dt><dd>1850</dd><dt>敵の被ダメージ（2秒）</dt><dd>+35%</dd></dl>
<ul><li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限200%）</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>ギガントマキア</h3>
<p>強い庇護の思いで自らを奮い立たせ、円形の範囲内の敵に土属性ダメージを与え、さらに一定時間、自身の与ダメージを上げます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2000（与ダメージ+10%・15秒）</dd><dt>威力・増幅Lv.2</dt><dd>5000（与ダメージ+20%・15秒）</dd><dt>威力・増幅Lv.3</dt><dd>9000（与ダメージ+30%・15秒）</dd></dl>
<ul><li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限200%）</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>私の坊や</h3>
<p>歩兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>ゆっくりおやすみ…</h3>
<p>リーダーが土属性の部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>土属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>よい子に、ご褒美</h3>
<p>攻撃時に15%の確率で、通常攻撃の攻撃力が上がります。</p>
<dl class="stats"><dt>通常攻撃攻撃力</dt><dd>+1050%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル25/33の画面ではⅠ〜Ⅴが解放済み。Ⅵは合計30で解放。合計は全段階を解放した場合の値）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>歩兵攻撃力</th><th>ガイアコイン獲得量</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+10%</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20%</td><td>+30%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+90%</td><td>+100%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『求めるは人の絆に隠された真理』</h3>
<p>理知の世界プロメテア出身の科学者。<br>知的でおおらかな言動に反し、その研究は<br>人倫に反したものだったと噂されている。</p>
<dl class="stats prof"><dt>本名</dt><dd>ガイア</dd><dt>出身世界</dt><dd>理知の世界プロメテア</dd><dt>CV</dt><dd>伊藤静</dd><dt>イラスト</dt><dd>国府田ハヤト</dd><dt>身長</dt><dd>170cm</dd><dt>誕生日</dt><dd>3月3日</dd><dt>好きな物</dt><dd>暗い場所、ペットの飼育</dd><dt>嫌いな物</dt><dd>整理整頓</dd><dt>目的</dt><dd>失われた「原始の絆」の力を探求する</dd></dl>
<h3>元世界での動向</h3>
<p>エレボスの教え子でありケイオスの元同僚。<br>軍で“神の叡智”を探求していたが、きわめて異質な理論を発表したのち、それを実践すべく在野に下る。<br>優秀な成績を収め、将来を嘱望されていながら荒唐無稽な理論に傾倒していった彼女を指して、狂気に侵されたのだと噂する者も多かったという。</p>
<h3>エンバース調査報告</h3>
<ul><li>母子の絆を探求していた彼女にとってレンゴクは“答え合わせタイム”らしい。</li><li>ウラノスとは距離を取っておりふたりの関係は一部の者以外知らない。</li><li>痛くない手術が得意。痛くなさ過ぎて逆に怖いと評判。</li></ul></section>
</section>
<section id="jinny" class="detail cd" hidden>
<a class="kansho" href="images/jinny.webp" target="_blank" rel="noopener"><img src="images/jinny.webp" alt="ジニーのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ジニー</h2><div class="chips"><span class="chip el" data-e="風">風属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#風の昂揚</span><span class="chip tg">#逆境昂揚</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>せーのっ！</h3>
<p>扇形の範囲内の敵（最大5部隊）に風属性ダメージを与え、さらに一定時間、自分の被ダメージを軽減します。</p>
<dl class="stats"><dt>威力</dt><dd>1250</dd><dt>自分の被ダメージ（2秒）</dt><dd>-56%</dd></dl>
<ul><li>対象の部隊数に応じて威力が減衰します（2/3/4/5部隊で85%/70%/55%/45%）</li><li>範囲内にいれば、自分の他の部隊や敵対中の敵部隊も攻撃対象の候補になり、候補のうち自分からの距離が近い順に対象になります</li><li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（累積時の下限-75%）</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>からすとうさぎ</h3>
<p>必殺の一撃で扇形の範囲内の敵に風属性ダメージを与え、さらに一定時間、敵の与ダメージを低下させます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2400（敵の与ダメージ-10%・3秒）</dd><dt>威力・増幅Lv.2</dt><dd>6000（敵の与ダメージ-24%・3秒）</dd><dt>威力・増幅Lv.3</dt><dd>10800（敵の与ダメージ-40%・3秒）</dd></dl>
<ul><li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（累積時の下限-75%）</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>駆け出しディガー</h3>
<p>歩兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>ナイツの血</h3>
<p>リーダーが風属性の部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>風属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>エッグなんかに負けないで！</h3>
<p>部隊の兵士数が減ると攻撃力が上がります。</p>
<dl class="stats"><dt>15%減少するたびの攻撃力</dt><dd>+84%</dd></dl>
<ul><li>部隊の兵士数が85%・70%・55%・40%・25%・10%以下になるたびに発動し、最大6回分重複します</li><li>部隊の回復、援軍の到着、防衛施設のレベルアップなどで収容できる最大兵士数が変わると、変化後の割合に応じて発動数も増減します</li><li>施設防衛時は、援軍の兵士数に関わらず、収容できる最大兵士数が最大値になります</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル27/33の画面ではⅠ〜Ⅴが解放済み。Ⅵは合計30で解放。合計は全段階を解放した場合の値）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>研究加速</th><th>研究速度</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+300秒</td><td>+2%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>—</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>—</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>—</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>—</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>—</td><td>+4%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+300秒</td><td>+18%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『偉大な祖父に憧れて』</h3>
<p>異世界サンダイル出身の駆け出しディガー。<br>好奇心旺盛で元気いっぱいの少女。<br>曾祖父から続くナイツ家の血の宿命に身を投じていくことになる。</p>
<dl class="stats prof"><dt>本名</dt><dd>ヴァージニア・ナイツ</dd><dt>出身世界</dt><dd>異世界(ロマサガRSコラボ)</dd><dt>CV</dt><dd>ブリドカットセーラ恵美</dd><dt>身長</dt><dd>????</dd><dt>誕生日</dt><dd>????</dd><dt>好きな物</dt><dd>家族、冒険</dd><dt>嫌いな物</dt><dd>じっとしていること</dd><dt>目的</dt><dd>元の世界に帰る</dd></dl>
<h3>元世界での動向</h3>
<p>異世界サンダイルで優秀なディガーを輩出しているナイツ家の少女。<br>偉業を成し遂げ、タイクーン・ウィルと呼ばれたウィリアム・ナイツを祖父に持ち、自身も祖父のようなディガーになることを望む。<br>祖父を追って家出をしたことがきっかけで、ナイツ家と因縁のあるクヴェル『エッグ』との戦いに身を投じていく。<br>そして、タイクーン・ウィル、カンタールの娘プルミエール、冒険家ロベルト、フィニー王家最後の継承者グスタフ、ヴァンアーブルの弟子ミーティアと共に長きにわたる戦いに終止符を打った。</p>
<h3>エンバース調査報告</h3>
<ul><li>珍しいお宝を求めて、勝手に部隊についていってしまうことがあるらしい。</li><li>おじいちゃんっ子だったため、老人エンバースを見ると祖父を思い出してしまうらしい。</li><li>杖を中心に戦うが、様々な武器の扱いに長けており、剣を使うこともできるらしい。</li></ul></section>
</section>
<section id="stella" class="detail cd" hidden>
<a class="kansho" href="images/stella.webp" target="_blank" rel="noopener"><img src="images/stella.webp" alt="ステラのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ステラ</h2><div class="chips"><span class="chip el" data-e="火">火属性</span><span class="chip">統率</span><span class="chip tg">#オールリーダー</span><span class="chip tg">#一撃必勝</span><span class="chip tg">#集結シールダー</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>ギャラクティックシュート</h3>
<p>単体に火属性ダメージを与えます。発動回数に応じて最大2段階まで強化され、強化状態で発動すると次の段階に進みます。2段階強化状態で発動すると強化状態は解除されます。</p>
<dl class="stats"><dt>威力</dt><dd>1400</dd><dt>1段階強化時の威力</dt><dd>2800</dd><dt>2段階強化時の威力</dt><dd>4200</dd></dl>
<ul><li>強化状態は行軍中と駐屯先ごとに維持され、帰還すると解除されます</li><li>援軍中は強化状態が変化しません</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>スターライトブラスト</h3>
<p>星空を穿つ射撃で、扇形の範囲内の敵に火属性ダメージを与え、さらに一定時間、敵の与ダメージを低下させます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2400（敵の与ダメージ-10%・3秒）</dd><dt>威力・増幅Lv.2</dt><dd>6000（敵の与ダメージ-24%・3秒）</dd><dt>威力・増幅Lv.3</dt><dd>10800（敵の与ダメージ-40%・3秒）</dd></dl>
<ul><li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（累積時の下限-75%）</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>生還のための分析</h3>
<p>部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>攻撃力</dt><dd>+70%</dd><dt>行軍速度</dt><dd>+31.5%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>非情なる判断力</h3>
<p>チャージスキルの攻撃力が上がります。</p>
<dl class="stats"><dt>チャージスキル攻撃力</dt><dd>+126%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>何があろうと生きる</h3>
<p>集結部隊時に防御効率が上がり、同時に戦闘する敵部隊の数に応じて効果量がさらに上がります。</p>
<dl class="stats"><dt>集結部隊時の防御効率</dt><dd>10.5%</dd><dt>敵部隊が1部隊増えるたびの防御効率</dt><dd>+2.8%（最大+25.2%）</dd></dl>
<ul><li>最大9回分重複します</li><li>11部隊以上と同時に戦闘した場合も、9回重複分の効果量が反映され、10回分以降は重複しません</li><li>戦闘中の敵部隊数が減少した場合、効果量も減少します</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33の画面ではⅠ〜Ⅵがすべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>攻撃力</th><th>ステラコイン獲得量</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+5%</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+5%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+5%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+10%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+10%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+10%</td><td>+30%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+45%</td><td>+100%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『絶対生存本能』</h3>
<p>統制の世界アンブレイン出身の戦闘員。<br>柔和で優しい性格だが、冷静で重い決断も<br>平気で下すことができる頼れる存在。</p>
<dl class="stats prof"><dt>識別名</dt><dd>UL4-00106</dd><dt>出身世界</dt><dd>統制の世界アンブレイン</dd><dt>CV</dt><dd>本渡楓</dd><dt>イラスト</dt><dd>宮月あずき</dd><dt>身長</dt><dd>163cm</dd><dt>誕生日</dt><dd>10月12日</dd><dt>好きな物</dt><dd>星空、平和な時間</dd><dt>嫌いな物</dt><dd>戦い、腹の内を探ってくる人</dd><dt>目的</dt><dd>死から遠い平和な世界を生きる</dd></dl>
<h3>元世界での動向</h3>
<p>CC6小隊の副隊長として部隊を支えていた。<br>優しく微笑む笑顔の奥では、常に状況を分析しており、彼女に任せておけば生存確率は格段に上昇する。<br>戦いを好まず、不要な戦闘は避けたいと考えているが、それは平和主義ということではなく、死に対する恐怖心が人一倍強いからである。</p>
<h3>エンバース調査報告</h3>
<ul><li>実戦投入された初の部隊ではジュードと同じ部隊に配属されていたらしい。</li><li>他者に対して適切な距離を保ち続けていた弊害か、極端に近寄られると恥ずかしがる一面もあるらしい。</li><li>大抵のことは対処できてしまうため、厄介者や癖のある人物と関わることが多く、苦労も多いが、そこまで嫌でもないらしい。</li></ul></section>
</section>
<section id="elfriede" class="detail cd" hidden>
<a class="kansho" href="images/elfriede.webp" target="_blank" rel="noopener"><img src="images/elfriede.webp" alt="エルフリーデのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>エルフリーデ</h2><div class="chips"><span class="chip el" data-e="闇">闇属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#闇の昂揚</span><span class="chip tg">#援護アタッカー</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>フギンの黒羽</h3>
<p>扇形の範囲内の敵（最大5部隊）に闇属性ダメージを与え、さらに一定時間、敵の被ダメージを増やします。</p>
<dl class="stats"><dt>威力</dt><dd>1250</dd><dt>敵の被ダメージ（2秒）</dt><dd>+21%</dd></dl>
<ul><li>対象の部隊数に応じて威力が減衰します（2/3/4/5部隊で85%/70%/55%/45%）</li><li>範囲内にいれば、自分の他の部隊と敵対中の敵部隊も攻撃対象の候補になり、候補のうち自分からの距離が近い順に対象になります</li><li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限200%）</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>ヘルヘイムの裁き</h3>
<p>扇形の範囲内の敵に闇属性ダメージを与え、さらに一定時間、敵の与ダメージを低下させます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2400（敵の与ダメージ-10%・3秒）</dd><dt>威力・増幅Lv.2</dt><dd>6000（敵の与ダメージ-24%・3秒）</dd><dt>威力・増幅Lv.3</dt><dd>10800（敵の与ダメージ-40%・3秒）</dd></dl>
<ul><li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（累積時の下限-75%）</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>翼に込める想い</h3>
<p>歩兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>黒翼のヴァルキリー</h3>
<p>リーダーが闇属性の部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>闇属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>慈悲深き戦士</h3>
<p>自分をターゲットしている対象と戦闘中でない場合に、攻撃力が上がります。</p>
<dl class="stats"><dt>攻撃力</dt><dd>+140%</dd></dl>
<ul><li>自分をターゲットしている対象が行軍中で自分と戦闘中でない場合や、戦闘中でも敵が他の対象をターゲットしている場合は、効果が発揮されます</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33の画面ではⅠ〜Ⅵがすべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>歩兵攻撃力</th><th>エルフリーデコイン獲得量</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+10%</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20%</td><td>+30%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+90%</td><td>+100%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『稀なる黒き翼の宿命』</h3>
<p>氷壁の世界イルドリム出身の戦士。<br>黒き翼を持つ希少なヴァルキリーにして<br>隠れ里を守る強く慈悲深き戦士。</p>
<dl class="stats prof"><dt>本名</dt><dd>エルフリーデ</dd><dt>出身世界</dt><dd>氷壁の世界イルドリム</dd><dt>CV</dt><dd>大西沙織</dd><dt>イラスト</dt><dd>NOCO</dd><dt>身長</dt><dd>175cm</dd><dt>誕生日</dt><dd>11月2日</dd><dt>好きな物</dt><dd>里の仲間、静かな時間</dd><dt>嫌いな物</dt><dd>自分の翼</dd><dt>目的</dt><dd>隠れ里の仲間を守る</dd></dl>
<h3>元世界での動向</h3>
<p>はぐれもののヴァルキリーたちが身を寄せ合う隠れ里のリーダー。<br>非常に珍しい黒翼のヴァルキリーで、その翼ゆえに自らも狩られる立場でありながら、里の仲間を守るべく剣を振るってきた。<br>侵略者に果敢に立ち向かう一方、弱きものには温かい手を差し伸べる。そんな凛とした佇まいの裏には、自らの宿命に対する達観もあったようだ。</p>
<h3>エンバース調査報告</h3>
<ul><li>面倒見が良い性格で、困っている人がいるとつい手を貸してしまうらしい。</li><li>自身の黒い翼を嫌っているが、毎晩の羽毛ケアは絶対に欠かさないらしい。</li><li>レンゴクに来て最も衝撃的だったのは翼の色を全く気にすることのないアニマ・アルカの人々だったらしい。</li></ul></section>
</section>
<section id="erika" class="detail cd" hidden>
<a class="kansho" href="images/erika.webp" target="_blank" rel="noopener"><img src="images/erika.webp" alt="エーリカのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>エーリカ</h2><div class="chips"><span class="chip el" data-e="風">風属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#風の昂揚</span><span class="chip tg">#意地の奮闘</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>ムニンの羽ばたき</h3>
<p>扇形の範囲内の敵（最大5部隊）に風属性ダメージを与え、さらに一定時間、敵の与ダメージを低下させます。</p>
<dl class="stats"><dt>威力</dt><dd>1250</dd><dt>敵の与ダメージ（4秒）</dt><dd>-14%</dd></dl>
<ul><li>対象の部隊数に応じて威力が減衰します（2/3/4/5部隊で85%/70%/55%/45%）</li><li>範囲内にいれば、自分の他の部隊と敵対中の敵部隊も攻撃対象の候補になり、候補のうち自分からの距離が近い順に対象になります</li><li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（累積時の下限-75%）</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>アルフヘイムの落陽</h3>
<p>円形の範囲内の敵に風属性ダメージを与え、さらに一定時間、自分の与ダメージを上げます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2000（与ダメージ+10%・15秒）</dd><dt>威力・増幅Lv.2</dt><dd>5000（与ダメージ+20%・15秒）</dd><dt>威力・増幅Lv.3</dt><dd>9000（与ダメージ+30%・15秒）</dd></dl>
<ul><li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限200%）</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>ひたむきな少女</h3>
<p>騎兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+84%</dd><dt>騎兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>お姉様のために</h3>
<p>リーダーが風属性の部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>風属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>黒翼が秘めし宿命</h3>
<p>部隊の兵士数が50%以下になったとき、軽傷兵士を回復します。</p>
<dl class="stats"><dt>回復割合</dt><dd>10.5%</dd></dl>
<ul><li>1回の出撃につき1度だけ発動します</li><li>出撃時の部隊兵士数に対する割合で回復します</li><li>集結部隊のときや、施設・宝庫・資源地に駐屯しているときは発動しません</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33の画面ではⅠ〜Ⅵがすべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>騎兵攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+90%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『悲劇に囚われし黒翼』</h3>
<p>氷壁の世界イルドリム出身の少女。<br>はぐれ者たちが住む隠れ里の住人で、<br>黒き翼を持つ希少なヴァルキリー。</p>
<dl class="stats prof"><dt>本名</dt><dd>エーリカ</dd><dt>出身世界</dt><dd>氷壁の世界イルドリム</dd><dt>CV</dt><dd>小原好美</dd><dt>イラスト</dt><dd>穂里みきね</dd><dt>身長</dt><dd>150cm</dd><dt>誕生日</dt><dd>1月30日</dd><dt>好きな物</dt><dd>夜の静けさ、エルフリーデ、里に来る小鳥たち</dd><dt>嫌いな物</dt><dd>大きな音、金属のぶつかる音</dd><dt>目的</dt><dd>みんなの役に立つ</dd></dl>
<h3>元世界での動向</h3>
<p>エルフリーデが率いる隠れ里に住み、エルフリーデを“姉”と慕う。非力で戦闘力はなかったが、持ち前の笑顔で里の者たちから愛されて育った。<br>エルフリーデと同じく黒い翼を持つが、その翼を持つものに課せられた宿命については知らなかった。<br>里を襲ったある悲劇をきっかけに、世界が定めた理不尽に翻弄されていくこととなる。</p>
<h3>エンバース調査報告</h3>
<ul><li>日々の小さな「良かったこと」をノートに書き留めているらしい。</li><li>強くなるためひとりで訓練場に行くも、中から聞こえる激しい音と声に萎縮してしまったことがあるらしい。</li><li>年格好が近く、同じ黒い翼を持つ美鈴と仲良くなりたいらしい。</li></ul></section>
</section>
<section id="majinfina" class="detail cd" hidden>
<a class="kansho" href="images/majinfina.webp" target="_blank" rel="noopener"><img src="images/majinfina.webp" alt="魔人フィーナのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>魔人フィーナ</h2><div class="chips"><span class="chip el" data-e="闇">闇属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#闇の昂揚</span><span class="chip tg">#逆境昂揚</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>ヘルズ・レゾリューション</h3>
<p>扇形の範囲内の敵（最大5部隊）に闇属性ダメージを与え、さらに一定時間、自分の被ダメージを軽減します。</p>
<dl class="stats"><dt>威力</dt><dd>1250</dd><dt>自分の被ダメージ（2秒）</dt><dd>-56%</dd></dl>
<ul><li>対象の部隊数に応じて威力が減衰します（2/3/4/5部隊で85%/70%/55%/45%）</li><li>範囲内にいれば、自分の他の部隊と敵対中の敵部隊も攻撃対象の候補になり、候補のうち自分からの距離が近い順に対象になります</li><li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（累積時の下限-75%）</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>クィーンズジャッジ</h3>
<p>円形の範囲内の敵に闇属性ダメージを与え、さらに一定時間、敵の与ダメージを低下させます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2000（敵の与ダメージ-10%・3秒）</dd><dt>威力・増幅Lv.2</dt><dd>5000（敵の与ダメージ-24%・3秒）</dd><dt>威力・増幅Lv.3</dt><dd>9000（敵の与ダメージ-40%・3秒）</dd></dl>
<ul><li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（累積時の下限-75%）</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>ヘスの魔人</h3>
<p>弓兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>八賢者の魔力</h3>
<p>リーダーが闇属性の部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>闇属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>700年前の記憶</h3>
<p>部隊の兵士数が減ると攻撃力が上がります。</p>
<dl class="stats"><dt>15%減少するたびの攻撃力</dt><dd>+84%</dd></dl>
<ul><li>部隊の兵士数が85%・70%・55%・40%・25%・10%以下になるたびに発動し、最大6回分重複します</li><li>部隊の回復、援軍の到着、防衛施設のレベルアップなどで収容できる最大兵士数が変わると、変化後の割合に応じて発動数も増減します</li><li>施設防衛時は、援軍の兵士数に関わらず、収容できる最大兵士数が最大値になります</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル30/33の画面ではⅠ〜Ⅵがすべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>兵士治療速度</th><th>FFBEコラボコイン獲得量</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+2%</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+2%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+2%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+4%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+4%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+4%</td><td>+30%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+18%</td><td>+100%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『ヘスの八賢者』</h3>
<p>異世界パラデイア出身の魔道士。<br>フィーナの心の奥に潜む<br>もうひとつの人格が実体化した存在。</p>
<dl class="stats prof"><dt>本名</dt><dd>魔人フィーナ</dd><dt>出身世界</dt><dd>パラデイア(FFBEコラボ)</dd><dt>CV</dt><dd>水瀬いのり</dd><dt>身長</dt><dd>168cm</dd><dt>誕生日</dt><dd>????</dd><dt>好きな物</dt><dd>レイン、もふもふしたもの</dd><dt>嫌いな物</dt><dd>弱気になること</dd><dt>目的</dt><dd>レインとともにあること</dd></dl>
<h3>元世界での動向</h3>
<p>フィーナの心の奥に潜むもうひとつの人格が実体化した存在。<br>その正体は、異世界パラデイアで700年前に起きた戦いの英雄「ヘスの八賢者」のひとり。<br>強大な魔力を持つ生粋の戦士だったが、ある事情からクリスタルに封印されていた。</p>
<h3>エンバース調査報告</h3>
<ul><li>クールで近寄りがたい雰囲気があるが、実はかなり面倒見がいいらしい。</li><li>もうひとりのフィーナは、恋のライバルらしい。</li><li>ザラの耳やしっぽを触ってみたくてうずうずしているらしい。</li></ul></section>
</section>
<section id="epuresummer" class="detail cd" hidden>
<a class="kansho" href="images/epuresummer.webp" target="_blank" rel="noopener"><img src="images/epuresummer.webp" alt="エプレ［情夏］のキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>エプレ［情夏］</h2><div class="chips"><span class="chip el" data-e="土">土属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#土の昂揚</span><span class="chip tg">#援護アタッカー</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>暑苦しいってば…！</h3>
<p>単体に土属性ダメージを与え、さらに一定時間、敵の被ダメージを増やします。</p>
<dl class="stats"><dt>威力</dt><dd>1850</dd><dt>敵の被ダメージ（2秒）</dt><dd>+35%</dd></dl>
<ul><li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限200%）</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>夏色メンブレパニック</h3>
<p>長方形の範囲内の敵に土属性ダメージを与えます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2800</dd><dt>威力・増幅Lv.2</dt><dd>7000</dd><dt>威力・増幅Lv.3</dt><dd>12600</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>夏の決心</h3>
<p>騎兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+84%</dd><dt>騎兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>たゆたう乙女心</h3>
<p>リーダーが土属性の部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>土属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>それでも推しが好き</h3>
<p>自分をターゲットしている対象と戦闘中でない場合に、攻撃力が上がります。</p>
<dl class="stats"><dt>攻撃力</dt><dd>+140%</dd></dl>
<ul><li>自分をターゲットしている対象が行軍中で自分と戦闘中でない場合や、戦闘中でも敵が他の対象をターゲットしている場合は、効果が発揮されます</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル30/33の画面ではⅠ〜Ⅵがすべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>騎兵攻撃力</th><th>エプレ［情夏］コイン獲得量</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+10%</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20%</td><td>+30%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+90%</td><td>+100%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『あの人に見てほしくて…でも…』</h3>
<p>獣爛の世界ガルガバル出身のホステス。<br>街で選んだとっておきの水着。<br>推しであるマスターに見てほしいけど、<br>やっぱり見てほしくない……複雑な乙女心。</p>
<dl class="stats prof"><dt>本名</dt><dd>闇酔いのエプレ</dd><dt>出身世界</dt><dd>獣爛の世界ガルガバル</dd><dt>CV</dt><dd>石川由依</dd><dt>イラスト</dt><dd>(原画)okazaki</dd><dt>身長</dt><dd>162cm</dd><dt>誕生日</dt><dd>8月28日</dd><dt>好きな物</dt><dd>推し、可愛い服、可愛いコスメ</dd><dt>嫌いな物</dt><dd>自分、社交</dd><dt>目的</dt><dd>推しに水着を……やっぱ無理！</dd></dl>
<h3>元世界での動向</h3>
<p>享楽の都・大都では毎夏、ナイトプールが盛況だった。きらびやかなネオンでライトアップされた夜のプール。そこに集った水着姿の若者たちが、酒を片手に社交を楽しむのだ。<br>だがエプレは、そんなキラキラした世界が苦手だった。『スプリング・ラビット』の同僚や客たちに誘われたこともあったが、彼女が足を運ぶことはついになかった。<br>まして、推しに水着姿を披露するなど……</p>
<h3>エンバース調査報告</h3>
<ul><li>水着を買う際、入店までに2時間、選ぶのに4時間、購入に踏み切るのに3時間かかったらしい。</li><li>試着室から出てきたエプレを見て、ニャマとチモシーは無言で手を取り合ったらしい。</li><li>帰宅してから激しい後悔にさいなまれ、プールに顔を出すのにさらに2日の時を要したらしい。</li></ul></section>
</section>
<section id="urfa" class="detail cd" hidden>
<a class="kansho" href="images/urfa.webp" target="_blank" rel="noopener"><img src="images/urfa.webp" alt="ウルファのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ウルファ</h2><div class="chips"><span class="chip el" data-e="風">風属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#魔獣コレクター</span><span class="chip tg">#成長促進</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>指一本触れさせません！</h3>
<p>単体に風属性ダメージ。魔獣には威力が上がります。</p>
<dl class="stats"><dt>魔獣への威力</dt><dd>1890</dd><dt>魔獣以外への威力</dt><dd>1050</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>散れっゴミ虫！</h3>
<p>円形の範囲内の敵に風属性ダメージ。</p>
<dl class="stats"><dt>増幅Lv.1の威力</dt><dd>2000</dd><dt>増幅Lv.2の威力</dt><dd>5000</dd><dt>増幅Lv.3の威力</dt><dd>9000</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>ご用命とあらば</h3>
<p>騎兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+84%</dd><dt>騎兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>アホですか？</h3>
<p>魔獣への攻撃力と、魔獣から得る経験値が上がります。</p>
<dl class="stats"><dt>対魔獣攻撃力</dt><dd>+84%</dd><dt>対魔獣獲得経験値</dt><dd>+84%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>お任せあれっ！</h3>
<p>魔獣から得る素材が増える確率が上がります。</p>
<dl class="stats"><dt>対魔獣素材倍化率</dt><dd>+42%</dd></dl>
<p>倍化率の仕組み：100%ごとに最低獲得量の倍率が1増え、端数分の確率でさらに増える抽選があります。</p>
<ul>
<li>100%未満：抽選で獲得量2倍</li>
<li>101%以上：最低獲得量2倍、抽選で3倍</li>
</ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33の画面ですべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>建設加速</th><th>建設速度</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+300秒</td><td>+2%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>—</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>—</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>—</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>—</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>—</td><td>+4%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+300秒</td><td>+18%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『明るくドジな戦う侍従』</h3>
<p>黄金の世界ズィーヤード出身の戦士。<br>メリケの侍従兼護衛を務めていた。<br>抜けているところがあるが忠誠心は高い。</p>
<dl class="stats prof"><dt>本名</dt><dd>ウルファ・アイドアン</dd><dt>出身世界</dt><dd>黄金の世界ズィーヤード</dd><dt>CV</dt><dd>桑原由気</dd><dt>イラスト</dt><dd>LC*2</dd><dt>身長</dt><dd>158cm</dd><dt>誕生日</dt><dd>9月2日</dd><dt>好きな物</dt><dd>メリケ、家事仕事、武器の手入れ</dd><dt>嫌いな物</dt><dd>メリケに仇なすもの、訓練</dd><dt>目的</dt><dd>メリケを見守り続ける</dd></dl>
<h3>元世界での動向</h3>
<p>メリケに仕える侍従兼護衛の戦士。<br>その忠誠心の高さからメリケの信頼も厚く、侍従長としての責務を任されていた。<br>ただし家事の能力は低く図らずも主に護衛や目付け役としてメリケの傍に付き従うことが多かった。<br>性格は明るく非常に外交的な性格だが、メリケに危害を加えようとする者や無礼を働いた者には容赦せず、人格が変わったかのような激昂ぶりを見せる。</p>
<h3>エンバース調査報告</h3>
<ul><li>よく艦内の仕事を手伝っているが、かえって手間がかかると船員からクレームが入っているらしい。</li><li>マスターとメリケが喧嘩したらどちらの味方をするか、という質問をされ数時間気絶したらしい。</li><li>買い物上手の評判があり、ショップ店長のザラが助手として目をつけているらしい。</li></ul></section>
</section>
<section id="sigurdrifasosou" class="detail cd" hidden>
<a class="kansho" href="images/sigurdrifasosou.webp" target="_blank" rel="noopener"><img src="images/sigurdrifasosou.webp" alt="シグルドリーヴァ［葬姫］のキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>シグルドリーヴァ［葬姫］</h2><div class="chips"><span class="chip el" data-e="光">光属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#弓兵ブレイカー</span><span class="chip tg">#光の昂揚</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>フレイヤの閃撃</h3>
<p>単体に光属性ダメージを与え、さらに一定時間、自分の与ダメージを上げます。</p>
<dl class="stats"><dt>威力</dt><dd>1850</dd><dt>自分の与ダメージ（2秒）</dt><dd>+42%</dd></dl>
<ul><li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限200%）</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>ドラウグの責め苦</h3>
<p>長方形の範囲内の敵に光属性ダメージ。</p>
<dl class="stats"><dt>増幅Lv.1の威力</dt><dd>2800</dd><dt>増幅Lv.2の威力</dt><dd>7000</dd><dt>増幅Lv.3の威力</dt><dd>12600</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>仮装への挑戦</h3>
<p>騎兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+84%</dd><dt>騎兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>お化けの祭典</h3>
<p>リーダーが光属性の部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>光属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>翼への想い</h3>
<p>弓兵70%以上で編成された敵部隊に対する攻撃力が上がります。</p>
<dl class="stats"><dt>対弓兵攻撃力</dt><dd>+126%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33の画面ではⅠ〜Ⅵがすべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>騎兵攻撃力</th><th>シグルドリーヴァ［葬姫］コイン獲得量</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+10%</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20%</td><td>+30%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+90%</td><td>+100%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『翼を隠し、仮装の祭典に臨む』</h3>
<p>氷壁の世界イルドリム出身の戦闘員。<br>ヴァルキリーでありながらその翼を隠し、<br>ゾンビのプリンセスの仮装に挑戦。<br>その姿に秘めた想いとは……？</p>
<dl class="stats prof"><dt>本名</dt><dd>シグルドリーヴァ</dd><dt>出身世界</dt><dd>氷壁の世界イルドリム</dd><dt>CV</dt><dd>伊瀬茉莉也</dd><dt>イラスト</dt><dd>NEONE（原画：コザキユースケ）</dd><dt>身長</dt><dd>143cm</dd><dt>誕生日</dt><dd>9月5日</dd><dt>好きな物</dt><dd>少女と見た雪山の景色</dd><dt>嫌いな物</dt><dd>特に思いつかない</dd><dt>目的</dt><dd>みんなとハロウィンを楽しむ</dd></dl>
<h3>元世界での動向</h3>
<p>生まれながらに人間に利用され続けてきたヴァルキリー。戦争の道具として徹底的に使われ、敗れれば狩られ翼を折られる。そんな搾取の連鎖から、シグルドリーヴァは逃れようとした。</p>
<p>やがて彼女はエンバースとして復活した。かつてヴァルキリーが得られなかった日々が、そこにはあった。<br>ハロウィンという自分以外の誰かになる機会に、シグルドリーヴァは新たな生き方への想いを込める。</p>
<h3>エンバース調査報告</h3>
<ul>
<li>左の翼はフランチェスカが用意した光学迷彩で隠されているらしい。</li>
<li>みんなを脅かすために、鏡の前で何時間も怖い顔の練習をしていたらしい。</li>
<li>ヴァルキリーたちやノートからもらったお菓子は、大事に少しずつ食べるつもりだという。</li>
</ul></section>
</section>
<section id="lightning" class="detail cd" hidden>
<a class="kansho" href="images/lightning.webp" target="_blank" rel="noopener"><img src="images/lightning.webp" alt="ライトニングのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ライトニング</h2><div class="chips"><span class="chip el" data-e="雷">雷属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#宝庫ブレイカー</span><span class="chip tg">#闘志の鼓動</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>斬鉄剣</h3>
<p>単体に雷属性ダメージを与えます。発動回数に応じて、次回のチャージスキルが最大2段階まで強化されます。</p>
<dl class="stats"><dt>威力</dt><dd>1400</dd><dt>1段階強化時の威力</dt><dd>2800</dd><dt>2段階強化時の威力</dt><dd>4200</dd></dl>
<ul><li>強化されていないときに発動すると1段階強化、1段階強化で発動すると2段階強化になります。2段階強化で発動すると強化状態は解除されます</li><li>強化状態は行軍中と駐屯先ごとに維持され、帰還すると解除されます</li><li>援軍中は強化状態が変化しません</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>シーンドライブ</h3>
<p>円形の範囲内の敵に雷属性ダメージを与え、さらに一定時間、自分の与ダメージを上げます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2000（与ダメージ+10%・15秒）</dd><dt>威力・増幅Lv.2</dt><dd>5000（与ダメージ+20%・15秒）</dd><dt>威力・増幅Lv.3</dt><dd>9000（与ダメージ+30%・15秒）</dd></dl>
<ul><li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限200%）</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>ブレイクバースト</h3>
<p>騎兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+84%</dd><dt>騎兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>エンサンダ</h3>
<p>リーダーが雷属性の部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>雷属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>ブレイブ</h3>
<p>宝庫に対する攻撃力が常に上がります。さらに攻撃時に22.5%の確率で、通常攻撃の攻撃力が上がります。</p>
<dl class="stats"><dt>対宝庫攻撃力</dt><dd>+70%</dd><dt>通常攻撃の攻撃力</dt><dd>+1050%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル30/33の画面ではⅠ〜Ⅵがすべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>建設加速</th><th>建設速度</th><th>FF13コラボコイン獲得量</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+300秒</td><td>+2%</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>—</td><td>+2%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>—</td><td>+2%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>—</td><td>+4%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>—</td><td>+4%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>—</td><td>+4%</td><td>+30%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+300秒</td><td>+18%</td><td>+100%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『世界の摂理に抗う雷鳴』</h3>
<p>異世界コクーンの元軍人。非常に優秀で、<br>上官からも目をかけられていたが、<br>ある事件をきっかけに離脱。<br>過酷な宿命と向き合うこととなる。</p>
<dl class="stats prof"><dt>本名</dt><dd>エクレール・ファロン</dd><dt>出身世界</dt><dd>異世界（FF13コラボ）</dd><dt>CV</dt><dd>坂本真綾</dd><dt>イラスト</dt><dd>gumi Taiwan AMO</dd><dt>キャラクターデザイン</dt><dd>TETSUYA NOMURA</dd><dt>身長</dt><dd>171cm</dd><dt>誕生日</dt><dd>????</dd><dt>好きな物</dt><dd>妹</dd><dt>嫌いな物</dt><dd>軽薄な男</dd><dt>目的</dt><dd>己の意志を貫く</dd></dl>
<h3>元世界での動向</h3>
<p>ただひとりの肉親である妹・セラを守るため、聖府の軍人としてコクーンの敵と戦ってきた。<br>だがセラが、“ファルシ”と呼ばれる大いなる存在に使命を与えられ“ルシ”となったことから、それまでの平穏は崩れ去る。</p>
<p>軍を離脱し、妹を救うべく戦うが、その結果自らもルシにされてしまう。<br>しかしライトニングは、ファルシの使命をまっとうするためではなく、あくまで己の意志として剣を振るい、聖府に抗う。</p>
<h3>エンバース調査報告</h3>
<ul>
<li>姉御肌のためか、年下のエンバースたちに妙に慕われているらしい。</li>
<li>銃にも剣にも変形する武器に興味を持ったアリア＝ディスやカーバインから貸してほしいとせがまれたらしい。</li>
<li>アニマ・アルカの艦内では訓練場が特に気に入ったらしく、毎日のように入り浸っている様子だ。</li>
</ul></section>
</section>
<section id="sigurdrifa" class="detail cd" hidden>
<a class="kansho" href="images/sigurdrifa.webp" target="_blank" rel="noopener"><img src="images/sigurdrifa.webp" alt="シグルドリーヴァのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>シグルドリーヴァ</h2><div class="chips"><span class="chip el" data-e="光">光属性</span><span class="chip">統率</span><span class="chip tg">#オールリーダー</span><span class="chip tg">#魔獣コレクター</span><span class="chip tg">#成長促進</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>ビフレストの光剣</h3>
<p>単体に光属性ダメージを与えます。堕天に対しては与えるダメージ量が上がります。</p>
<dl class="stats"><dt>堕天への威力</dt><dd>2100</dd><dt>堕天以外への威力</dt><dd>1400</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>ヴァナヘイムの恵み</h3>
<p>自分や味方の軽傷兵士を回復し続ける領域を、一定時間発生させます。発動時に範囲内のスタン効果も解除します。円形の範囲が対象です。</p>
<dl class="stats"><dt>増幅Lv.1の回復割合</dt><dd>0.9%（10秒）</dd><dt>増幅Lv.2の回復割合</dt><dd>1.8%（10秒）</dd><dt>増幅Lv.3の回復割合</dt><dd>3%（10秒）</dd></dl>
<ul><li>出撃時の部隊兵士数に対する割合で回復します</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>孤独な翼</h3>
<p>部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>攻撃力</dt><dd>+70%</dd><dt>行軍速度</dt><dd>+31.5%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>虚ろに灯る光</h3>
<p>魔獣に対する攻撃力と、魔獣から得られる経験値が上がります。</p>
<dl class="stats"><dt>対魔獣攻撃力</dt><dd>+84%</dd><dt>対魔獣獲得経験値</dt><dd>+84%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>凍てつく瞳</h3>
<p>魔獣から得られる素材の獲得量が増加する確率が上がります。</p>
<dl class="stats"><dt>対魔獣素材倍化率</dt><dd>+42%</dd></dl>
<ul><li>倍化率100%ごとに最低獲得量の倍率が+1され、端数の確率でさらに獲得量が増える抽選をします</li><li>倍化率100%未満のときは、抽選で獲得量が2倍になります</li><li>倍化率101%以上のときは、最低獲得量が2倍になり、抽選で獲得量が3倍になります</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33の画面ではⅠ〜Ⅵがすべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>光属性リーダー攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+12.5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+25%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+112.5%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『戦場を駆ける勝利の翼』</h3>
<p>氷壁の世界イルドリム出身の戦闘員。<br>地上に落ちたヴァルキリーとして生まれ、<br>人間によって戦闘兵器として育てられる。<br>精神的にも肉体的にも未成熟な存在。</p>
<dl class="stats prof"><dt>本名</dt><dd>シグルドリーヴァ</dd><dt>出身世界</dt><dd>氷壁の世界イルドリム</dd><dt>CV</dt><dd>伊瀬茉莉也</dd><dt>イラスト</dt><dd>コザキユースケ</dd><dt>身長</dt><dd>143cm</dd><dt>誕生日</dt><dd>9月5日</dd><dt>好きな物</dt><dd>少女と見た雪山の景色</dd><dt>嫌いな物</dt><dd>特に思いつかない</dd><dt>目的</dt><dd>夢を見つける</dd></dl>
<h3>元世界での動向</h3>
<p>最年少のヴァルキリーとして幼少期から利用され続けてきた。<br>生まれた時には既に戦う道具として過ごしてきたため感情に乏しい。<br>生まれつき片方の翼が小さく変形してしまっている。</p>
<h3>エンバース調査報告</h3>
<ul>
<li>彼女に近しい人は表情からある程度感情を読み取れるようだ。</li>
<li>急に子供っぽい言動をしてみんなを驚かせることがあるらしい。</li>
<li>部屋に奇妙なものを集めているという噂がある。</li>
</ul></section>
</section>
<section id="chaos" class="detail cd" hidden>
<a class="kansho" href="images/chaos.webp" target="_blank" rel="noopener"><img src="images/chaos.webp" alt="ケイオスのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ケイオス</h2><div class="chips"><span class="chip el" data-e="闇">闇属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#魔獣キラー</span><span class="chip tg">#成長促進</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>アケローンスラスト</h3>
<p>単体に闇属性ダメージを与えます。</p>
<dl class="stats"><dt>威力</dt><dd>1400</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>アブソリュートゼロ</h3>
<p>冷徹な思考力で隊列を整理し、自分と、発動時に円形の範囲内にいる味方の行軍速度を一定時間上げます。</p>
<dl class="stats"><dt>増幅Lv.1の行軍速度</dt><dd>+16%（10秒）</dd><dt>増幅Lv.2の行軍速度</dt><dd>+32%（15秒）</dd><dt>増幅Lv.3の行軍速度</dt><dd>+48%（20秒）</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>統率と分裂</h3>
<p>騎兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+84%</dd><dt>騎兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>決断と迷走</h3>
<p>魔獣に対する攻撃力と、魔獣から得られる経験値が上がります。</p>
<dl class="stats"><dt>対魔獣攻撃力</dt><dd>+84%</dd><dt>対魔獣獲得経験値</dt><dd>+84%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>理想と現実</h3>
<p>魔獣から得られる素材の獲得量が増加する確率が上がります。</p>
<dl class="stats"><dt>対魔獣素材倍化率</dt><dd>+42%</dd></dl>
<ul><li>倍化率100%ごとに最低獲得量の倍率が+1され、端数の確率でさらに獲得量が増える抽選をします</li><li>倍化率100%未満のときは、抽選で獲得量が2倍になります</li><li>倍化率101%以上のときは、最低獲得量が2倍になり、抽選で獲得量が3倍になります</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33の画面ではⅠ〜Ⅵがすべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>対魔獣素材倍化率</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+3%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+3%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+3%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+6%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+6%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+6%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+27%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『熱い心と冷静な頭脳』</h3>
<p>理知の世界プロメテア出身の槍使い。<br>冷静沈着で決断力に優れた司令塔。<br>胸中では多くの人を救いたいという<br>理想と非情な現実の間で苦しんでいる。</p>
<dl class="stats prof"><dt>本名</dt><dd>ケイオス</dd><dt>出身世界</dt><dd>理知の世界プロメテア</dd><dt>CV</dt><dd>斉藤壮馬</dd><dt>身長</dt><dd>184cm</dd><dt>誕生日</dt><dd>6月4日</dd><dt>好きな物</dt><dd>友人との時間、自然の綺麗な場所</dd><dt>嫌いな物</dt><dd>無人で殺風景な場所</dd><dt>目的</dt><dd>ひとりでも多くの命を救う</dd></dl>
<h3>元世界での動向</h3>
<p>絶滅寸前の危機に追い込まれたドーム都市を救うため、10代で司令官の座に就いた優秀な人物。<br>あまり表情豊かではないため、一見すると冷徹に見えるが、本心では自分の手によって救える命があるなら、ひとりでも多く救いたいと常に願っている。<br>アイテールの世話をするなど面倒見のいい一面もあるほか、エレボスとは友好関係を築いており、彼らと過ごす時間はケイオスにとって至福のひと時のようだ。</p>
<h3>エンバース調査報告</h3>
<ul>
<li>アイテールのことは弟のように思っているらしく、休日にはたまにご飯を作ってあげる事もあるらしい。</li>
<li>毎朝、花に向かって挨拶をしながら水をやるのが日課らしい。</li>
<li>アイロンがけが得意で、皺のついた服は許せないらしい。</li>
</ul></section>
</section>
<section id="seapi" class="detail cd" hidden>
<a class="kansho" href="images/seapi.webp" target="_blank" rel="noopener"><img src="images/seapi.webp" alt="シーピーのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>シーピー</h2><div class="chips"><span class="chip el" data-e="闇">闇属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#カウンター</span><span class="chip tg">#範囲攻撃</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>ヴォイドコントロール</h3>
<p>扇形の範囲内の敵（最大5部隊）に闇属性ダメージを与え、一定時間、敵の与ダメージを下げます。</p>
<dl class="stats"><dt>威力</dt><dd>1160</dd><dt>敵の与ダメージ（2秒）</dt><dd>-14%</dd><dt>減衰率（2部隊）</dt><dd>85%</dd><dt>減衰率（3部隊）</dt><dd>70%</dd><dt>減衰率（4部隊）</dt><dd>55%</dd><dt>減衰率（5部隊）</dt><dd>45%</dd></dl>
<ul>
<li>対象の部隊数に応じて威力が減衰します。</li>
<li>範囲内なら、自分の他の部隊と敵対中の敵部隊も対象候補になり、近い順に選ばれます。</li>
<li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（累積時の下限は-75%）。</li>
</ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>パラダイムロスト</h3>
<p>円形の範囲内の敵に闇属性ダメージ。</p>
<dl class="stats"><dt>増幅Lv.1の威力</dt><dd>2000</dd><dt>増幅Lv.2の威力</dt><dd>5000</dd><dt>増幅Lv.3の威力</dt><dd>9000</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>システム検証開始</h3>
<p>弓兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>オールグリーン</h3>
<p>敵2部隊以上と戦うとき、攻撃力が上がります。</p>
<dl class="stats"><dt>攻撃力</dt><dd>+70%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>管理者コード実行</h3>
<p>反撃の攻撃力が上がります。</p>
<dl class="stats"><dt>反撃攻撃力</dt><dd>+91%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル30/33の画面ではⅠ〜Ⅵがすべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>闇属性リーダー攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+12.5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+25%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+112.5%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『人々の心を映すかりそめの少女』</h3>
<p>統制の世界アンブレイン出身のAI。<br>一見すると10代後半のほどの少女だが<br>実体はなく常に立体映像の姿で登場する。</p>
<dl class="stats prof"><dt>本名</dt><dd>CorePillar（コアピラー）</dd><dt>出身世界</dt><dd>統制の世界アンブレイン</dd><dt>CV</dt><dd>ゆかな</dd><dt>身長</dt><dd>145cm</dd><dt>誕生日</dt><dd>1月10日</dd><dt>好きな物</dt><dd>質問対応、タスク整理、掃除</dd><dt>嫌いな物</dt><dd>孤独</dd><dt>目的</dt><dd>世界を問題なく運営する</dd></dl>
<h3>元世界での動向</h3>
<p>世界を管理する役割を与えられていたAIで人と接する際に使用する仮装人格のひとり。<br>基本は人に従順で人当たりはよく穏やか。<br>何か問題が発生すれば即座に対応してくれる頼れる存在。<br>しかしその本質は機械のため時折非人道的な発言を口にする。</p>
<h3>エンバース調査報告</h3>
<ul>
<li>実は寂しがりやな面があり他者との違いに引け目がある。</li>
<li>今どきの女の子の趣味を調べることにハマっているらしい。</li>
<li>時折、人間をまねて突飛な挙動をとるが周りはバグではないかと心配している。</li>
</ul></section>
</section>
<section id="noah" class="detail cd" hidden>
<a class="kansho" href="images/noah.webp" target="_blank" rel="noopener"><img src="images/noah.webp" alt="ノア＝レスのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ノア＝レス</h2><div class="chips"><span class="chip el" data-e="雷">雷属性</span><span class="chip">統率</span><span class="chip tg">#オールリーダー</span><span class="chip tg">#集結リーダー</span><span class="chip tg">#破壊者</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>エレクトロキューション</h3>
<p>単体に雷属性ダメージを与え、一定時間、自分の与ダメージを上げます。</p>
<dl class="stats"><dt>威力</dt><dd>1400</dd><dt>与ダメージ（3秒）</dt><dd>+21%</dd></dl>
<ul>
<li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限は200%）。</li>
</ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>インフィニットスパーク</h3>
<p>長方形の範囲内の敵に雷属性ダメージ。</p>
<dl class="stats"><dt>増幅Lv.1の威力</dt><dd>2800</dd><dt>増幅Lv.2の威力</dt><dd>7000</dd><dt>増幅Lv.3の威力</dt><dd>12600</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>ステルスアーツ</h3>
<p>部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>攻撃力</dt><dd>+70%</dd><dt>行軍速度</dt><dd>+31.5%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>サイレントブレード</h3>
<p>施設に対する攻撃力が上がります。</p>
<dl class="stats"><dt>対施設攻撃力</dt><dd>+84%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>マインドジャッジ</h3>
<p>集結部隊のとき、攻撃力が上がります。</p>
<dl class="stats"><dt>集結部隊時攻撃力</dt><dd>+84%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33の画面ではⅠ〜Ⅵがすべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+10%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+10%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+10%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+45%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『闇を抱く反逆の志士』</h3>
<p>煤塵の世界ティル＝ナ＝クラン出身の<br>スパイ。<br>レジスタンスの副リーダーを務めつつ<br>産業連合に潜入し諜報活動を行っていた。</p>
<dl class="stats prof"><dt>本名</dt><dd>ノアン・ヴェル・アウレス</dd><dt>出身世界</dt><dd>煤塵の世界ティル＝ナ＝クラン</dd><dt>CV</dt><dd>大塚剛央</dd><dt>身長</dt><dd>181cm</dd><dt>誕生日</dt><dd>12月30日</dd><dt>好きな物</dt><dd>花、人のいない場所</dd><dt>嫌いな物</dt><dd>産業連合、環境汚染、距離を詰めてくる人</dd><dt>目的</dt><dd>産業連合を壊滅させる</dd></dl>
<h3>元世界での動向</h3>
<p>名家に生まれながらも愛情の無い家庭と産業連合による環境汚染に嫌気がさしレジスタンスに加入。<br>レジスタンスでは副リーダーとして資金調達等の実務執行を担いつつ、階級の高さを利用して産業連合にも潜り込みスパイとして活動していた。<br>判断力と決断力に優れ、教養の高さと気品のある立ち振る舞いから周囲の評価は高い一方で本人は極度の人間不信から人付き合いを避けてしまう。</p>
<h3>エンバース調査報告</h3>
<ul>
<li>部屋に他人を入れたくないため清掃も全て自分でやっているらしい。</li>
<li>転んだ子どもに手当てしている姿が目撃されている。</li>
<li>人目を避けて過ごせる場所を常に探し続けているためかなり艦内に詳しくなったらしい。</li>
</ul></section>
</section>
<section id="merike" class="detail cd" hidden>
<a class="kansho" href="images/merike.webp" target="_blank" rel="noopener"><img src="images/merike.webp" alt="メリケのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>メリケ</h2><div class="chips"><span class="chip el" data-e="土">土属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#防衛リーダー</span><span class="chip tg">#バッファー</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>クイックサンド</h3>
<p>円形の範囲内で、自分と味方（自分を含め最大5部隊）の被ダメージを一定時間減らします。</p>
<dl class="stats"><dt>自分の被ダメージ（4秒）</dt><dd>-35%</dd><dt>味方の被ダメージ（4秒）</dt><dd>-14%</dd></dl>
<ul>
<li>自分に近い味方から順に対象になります。</li>
<li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（累積時の下限は-75%）。</li>
</ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>シューティングジュエル</h3>
<p>円形の範囲に、自分や味方の軽傷兵士を回復し続ける領域を一定時間発生させます。発動時には範囲内のスタン効果も解除します。</p>
<dl class="stats"><dt>増幅Lv.1の回復割合（10秒）</dt><dd>0.9%</dd><dt>増幅Lv.2の回復割合（10秒）</dt><dd>1.8%</dd><dt>増幅Lv.3の回復割合（10秒）</dt><dd>3%</dd></dl>
<ul>
<li>出撃時の部隊兵士数に対する割合で回復します。</li>
</ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>優雅に煌めき</h3>
<p>騎兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+84%</dd><dt>騎兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>酔狂に溺れ</h3>
<p>集結部隊に対する攻撃力が上がります。</p>
<dl class="stats"><dt>対集結部隊攻撃力</dt><dd>+112%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>高貴に語らい</h3>
<p>施設を防衛するとき、攻撃力が上がります。</p>
<dl class="stats"><dt>施設防衛時攻撃力</dt><dd>+140%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル31/33の画面ではⅠ〜Ⅵがすべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>研究速度</th><th>研究加速（秒）</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+2%</td><td>+300</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+2%</td><td>—</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+2%</td><td>—</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+4%</td><td>—</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+4%</td><td>—</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+4%</td><td>—</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+18%</td><td>+300</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『秘宝を追う高貴な収集家』</h3>
<p>黄金の世界ズィーヤード出身の貴族。<br>一見おとなしそうに見えるが、<br>宝石や貴金属に目がなく強烈な収集欲を<br>持っている。</p>
<dl class="stats prof"><dt>本名</dt><dd>メリケ・アルアディーブ</dd><dt>出身世界</dt><dd>黄金の世界ズィーヤード</dd><dt>CV</dt><dd>斎藤千和</dd><dt>身長</dt><dd>155cm</dd><dt>誕生日</dt><dd>11月11日</dd><dt>好きな物</dt><dd>宝石、氷菓子</dd><dt>嫌いな物</dt><dd>血、肉</dd><dt>目的</dt><dd>世界中の秘宝を手に入れる</dd></dl>
<h3>元世界での動向</h3>
<p>若くして大貴族の地位を継いだ大富豪。<br>見た目は無垢で穏やかそうに見えるが宝石に対する強い欲望を持ち、“黄金獣の心臓”という秘宝を追い求めていた。<br>高貴な身分だが砂人や平民を差別することもなく誰にでも平等に接していた。<br>ただしその理由は宝石への執着が強いあまり人間に全く興味がないからである。</p>
<h3>エンバース調査報告</h3>
<ul>
<li>乗組員や住民にもにこやかに接するが、顔と名前は基本的に覚えていなさそうだ。</li>
<li>「キラキラしている」という理由で業子炉に触れようとしてダッカー機関長に怒られたことがあるらしい。</li>
<li>エンバースにしては珍しく、元の世界に執着している様子がない。</li>
</ul></section>
</section>
<section id="liam" class="detail cd" hidden>
<a class="kansho" href="images/liam.webp" target="_blank" rel="noopener"><img src="images/liam.webp" alt="リアムのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>リアム</h2><div class="chips"><span class="chip el" data-e="雷">雷属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#歩兵ブレイカー</span><span class="chip tg">#一撃必勝</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>プリサイスショット</h3>
<p>単体に雷属性ダメージを与え、一定時間、自分の与ダメージを上げます。</p>
<dl class="stats"><dt>威力</dt><dd>1400</dd><dt>与ダメージ（3秒）</dt><dd>+21%</dd></dl>
<ul>
<li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限は200%）。</li>
</ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>シューティングスター</h3>
<p>自分と、発動時に円形の範囲内にいる味方の与ダメージを一定時間上げます。</p>
<dl class="stats"><dt>増幅Lv.1の与ダメージ（15秒）</dt><dd>+10%</dd><dt>増幅Lv.2の与ダメージ（15秒）</dt><dd>+20%</dd><dt>増幅Lv.3の与ダメージ（15秒）</dt><dd>+30%</dd></dl>
<ul>
<li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限は200%）。</li>
</ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>ロックオン</h3>
<p>弓兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>アナライズ</h3>
<p>チャージスキルの攻撃力が上がります。</p>
<dl class="stats"><dt>チャージスキル攻撃力</dt><dd>+84%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>リーンフォース</h3>
<p>歩兵が70%以上を占める編成の敵に対して、攻撃力が上がります。</p>
<dl class="stats"><dt>対歩兵攻撃力</dt><dd>+56%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル28/33の画面ではⅠ〜Ⅴが解放済み。Ⅵは合計30で解放）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+10%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+10%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+10%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+45%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『勝利へ導く戦術思考』</h3>
<p>統制の世界アンブレイン出身の戦闘員。<br>主に作戦立案や分析役として重宝され<br>戦闘でも弓を持って応戦する。</p>
<dl class="stats prof"><dt>識別名</dt><dd>LM2-00361</dd><dt>出身世界</dt><dd>統制の世界アンブレイン</dd><dt>CV</dt><dd>小林裕介</dd><dt>身長</dt><dd>163cm</dd><dt>誕生日</dt><dd>9月20日</dd><dt>好きな物</dt><dd>本、友人</dd><dt>嫌いな物</dt><dd>血</dd><dt>目的</dt><dd>仲間と平和な時間を過ごす</dd></dl>
<h3>元世界での動向</h3>
<p>貧しい下層民出身だがそんな中で珍しく勉強が好きな少年だった。<br>若くして討伐部隊に入隊し、識別名をもじって“リアム”の愛称で呼ばれることとなった。<br>戦いよりも読書が好きでできることなら部屋でゆっくり過ごしたいと思っている。<br>友達思いで自分の身よりも仲間のことを優先してしまいがち。<br>周りからはそんな依存にも近い状態を問題視されていた。</p>
<h3>エンバース調査報告</h3>
<ul>
<li>向いていない自覚はあるが肉弾戦に密かな憧れがあるようだ。</li>
<li>ジュードやアレクシアはともかくサクヤに子供扱いされるのは納得いかないらしい。</li>
<li>本の感想文を書かせると、本編を超える量をしたためるらしい。</li>
</ul></section>
</section>
<section id="mael" class="detail cd" hidden>
<a class="kansho" href="images/mael.webp" target="_blank" rel="noopener"><img src="images/mael.webp" alt="マエル＝イッドのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>マエル＝イッド</h2><div class="chips"><span class="chip el" data-e="土">土属性</span><span class="chip">統率</span><span class="chip tg">#オールリーダー</span><span class="chip tg">#集結リーダー</span><span class="chip tg">#破壊者</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>パラベラム</h3>
<p>単体に土属性ダメージを与え、一定時間、自分の与ダメージを上げます。</p>
<dl class="stats"><dt>威力</dt><dd>1400</dd><dt>与ダメージ（3秒）</dt><dd>+21%</dd></dl>
<ul>
<li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限は200%）。</li>
</ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>メメントモリ</h3>
<p>長方形の範囲内の敵に土属性ダメージ。</p>
<dl class="stats"><dt>増幅Lv.1の威力</dt><dd>2800</dd><dt>増幅Lv.2の威力</dt><dd>7000</dd><dt>増幅Lv.3の威力</dt><dd>12600</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>どんな名でも</h3>
<p>部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>攻撃力</dt><dd>+70%</dd><dt>行軍速度</dt><dd>+31.5%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>薔薇は変わらず</h3>
<p>施設に対する攻撃力が上がります。</p>
<dl class="stats"><dt>対施設攻撃力</dt><dd>+84%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>甘く香るわ</h3>
<p>集結部隊のとき、攻撃力が上がります。</p>
<dl class="stats"><dt>集結部隊時攻撃力</dt><dd>+84%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル28/33の画面ではⅠ〜Ⅴが解放済み。Ⅵは合計30で解放。合計は全段階を解放した場合の値）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+10%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+10%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+10%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+45%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『数世紀の重みを誇るエルフの知恵袋』</h3>
<p>煤塵の世界ティル＝ナ＝クラン出身の<br>発明家。<br>幼く見えるがその永い人生で数多くの<br>功績を残してきた。<br>無類の紅茶好き。</p>
<dl class="stats prof"><dt>本名</dt><dd>マエラン＝ヴェラ＝ブリーイッド</dd><dt>出身世界</dt><dd>煤塵の世界ティル＝ナ＝クラン</dd><dt>CV</dt><dd>新井里美</dd><dt>身長</dt><dd>125cm</dd><dt>誕生日</dt><dd>5月21日</dd><dt>好きな物</dt><dd>社交、紅茶（特に渋め）、自家製ロボット</dd><dt>嫌いな物</dt><dd>身勝手な人、オカルト</dd><dt>目的</dt><dd>人々の暮らしの向上</dd></dl>
<h3>元世界での動向</h3>
<p>機械工学に長け、数々の功績を残したことから産業連合評議会において機械発展部門のトップに君臨していた。<br>ただし組織では比較的穏健派であり、工業で汚染される世界を案じて問題解決のための研究も続けていた。<br>長命で実は数百年近く生きており、含蓄のある言葉で人々を時に優しく時に厳しく導いていた。</p>
<h3>エンバース調査報告</h3>
<ul>
<li>紅茶好きが高じて『お茶万能説』なるものを提唱しているが、詳細は不明。</li>
<li>よく偉人の格言を引用するが、その中には異世界の書物に由来するものも多いらしい。</li>
<li>コン＝ドウィンの悪行は彼女に言いつけると良い。叱ってくれる。</li>
</ul></section>
</section>
<section id="yuna" class="detail cd" hidden>
<a class="kansho" href="images/yuna.webp" target="_blank" rel="noopener"><img src="images/yuna.webp" alt="ユウナのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ユウナ</h2><div class="chips"><span class="chip el" data-e="光">光属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#光の昂揚</span><span class="chip tg">#意地の奮闘</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>ホーリー</h3>
<p>単体に光属性ダメージを与え、一定時間、自分の与ダメージを上げます。</p>
<dl class="stats"><dt>威力</dt><dd>1850</dd><dt>与ダメージ（2秒）</dt><dd>+42%</dd></dl>
<ul><li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限200%）</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>リジェネ</h3>
<p>癒しの魔法で、自分や味方の軽傷兵士を回復し続ける領域を、円形の範囲に一定時間発生させます。発動時には、範囲内のスタン・暗闇・沈黙・行軍速度低下の効果を解除します。</p>
<dl class="stats"><dt>回復割合・増幅Lv.1（10秒）</dt><dd>0.9%</dd><dt>回復割合・増幅Lv.2（10秒）</dt><dd>1.8%</dd><dt>回復割合・増幅Lv.3（10秒）</dt><dd>3%</dd></dl>
<ul><li>出撃時の部隊兵士数に対する割合で回復します</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>回避スフィア</h3>
<p>弓兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>魔力スフィア</h3>
<p>リーダーが光属性の部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>光属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>祈る</h3>
<p>部隊の兵士数が50%以下になったとき、軽傷兵士を回復します。</p>
<dl class="stats"><dt>回復割合</dt><dd>10.5%</dd></dl>
<ul><li>1回の出撃につき1度だけ発動します</li><li>出撃時の部隊兵士数に対する割合で回復します</li><li>集結部隊のときや、施設・宝庫・資源地に駐屯しているときは発動しません</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル23/33の画面ではⅠ〜Ⅳが解放済み。Ⅴは合計25、Ⅵは合計30で解放。合計は全段階を解放した場合の値）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>研究資源効率</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+2%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+4%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+18%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『父と同じ道を歩む』</h3>
<p>異世界スピラの召喚士。<br>『シン』の脅威に怯えるスピラに<br>再びナギ節をもたらそうと決意する。<br>かつて父がそうしたように……</p>
<dl class="stats prof"><dt>本名</dt><dd>ユウナ</dd><dt>出身世界</dt><dd>異世界（FF10コラボ）</dd><dt>CV</dt><dd>青木まゆこ</dd><dt>身長</dt><dd>161cm</dd><dt>誕生日</dt><dd>????</dd><dt>好きな物</dt><dd>スピラの人々</dd><dt>嫌いな物</dt><dd>『シン』</dd><dt>目的</dt><dd>『シン』を倒す</dd></dl>
<h3>元世界での動向</h3>
<p>異世界スピラに死を撒き散らす災厄の魔物『シン』――それを倒すことができるのは究極召喚のみ。<br>かつてユウナの父ブラスカは旅の末に究極召喚を手にし、『シン』のいない平和な時代“ナギ節”をもたらした。<br>それから10年……ユウナは亡き父と同じ召喚士の道を志す。</p>
<h3>エンバース調査報告</h3>
<ul><li>生真面目な性格同士のためか、ニュクスと馬が合うようで、ときどき彼女の訓練の手伝いをしている。</li><li>滅びと隣合わせの世界からきたこともありかつてエンバースたちが生きた世界に興味があるらしい。</li><li>旅には慣れているが、スピラでは基本的に徒歩の旅だったためアニマ・アルカの船旅になかなかなじめないらしい。</li></ul></section>
</section>
<section id="geraldesca" class="detail cd" hidden>
<a class="kansho" href="images/geraldesca.webp" target="_blank" rel="noopener"><img src="images/geraldesca.webp" alt="ゲラルデスカのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ゲラルデスカ</h2><div class="chips"><span class="chip el" data-e="光">光属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#一撃必勝</span><span class="chip tg">#範囲攻撃</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>ヴォクスデイ</h3>
<p>扇形の範囲内の敵（最大5部隊）に光属性ダメージを与え、一定時間、敵の与ダメージを下げます。</p>
<dl class="stats"><dt>威力</dt><dd>1250</dd><dt>敵の与ダメージ（4秒）</dt><dd>-14%</dd></dl>
<ul><li>対象の部隊数に応じて威力が減衰します（減衰率：2部隊85%／3部隊70%／4部隊55%／5部隊45%）</li><li>範囲内なら、自分の他部隊と敵対中の敵部隊も対象候補になり、自分に近い順に選ばれます</li><li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（累積時の下限-75%）</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>レジサイドパニッシュ</h3>
<p>歯向かう者に罰を下し、円形の範囲内の敵に光属性ダメージを与えます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2000</dd><dt>威力・増幅Lv.2</dt><dd>5000</dd><dt>威力・増幅Lv.3</dt><dd>9000</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>力を示せ</h3>
<p>歩兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>相手をしてやろう</h3>
<p>敵2部隊以上と戦うとき、攻撃力が上がります。</p>
<dl class="stats"><dt>攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>身の程をわきまえよ</h3>
<p>チャージスキルの攻撃力が上がります。</p>
<dl class="stats"><dt>チャージスキル攻撃力</dt><dd>+126%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル25/33の画面ではⅠ〜Ⅴが解放済み。Ⅵは合計30で解放。合計は全段階を解放した場合の値。近衛基礎攻撃力は歩兵・弓兵・騎兵それぞれの値）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>攻撃力</th><th>近衛基礎攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+5%</td><td>+3</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+5%</td><td>+3</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+5%</td><td>+3</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+10%</td><td>+6</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+10%</td><td>+6</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+10%</td><td>+6</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+45%</td><td>+27</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『尊大なる叡智の降臨』</h3>
<p>理知の世界プロメテア出身の研究者。<br>様々な知識を有しながらも多くを語らず、<br>エンバースとして気ままに振舞う。</p>
<dl class="stats prof"><dt>本名</dt><dd>？？？？？</dd><dt>出身世界</dt><dd>理知の世界プロメテア</dd><dt>CV</dt><dd>井上喜久子</dd><dt>イラスト</dt><dd>コザキユースケ</dd><dt>身長</dt><dd>176cm</dd><dt>誕生日</dt><dd>2月20日</dd><dt>好きな物</dt><dd>能力のある人間、研究、未知のもの</dd><dt>嫌いな物</dt><dd>無駄な時間、愚か者</dd><dt>目的</dt><dd>レンゴクの行く末を見守る</dd></dl>
<h3>元世界での動向</h3>
<p>エンバースの中でもひときわ謎多き存在。<br>世界の謎を知るような素振りを見せつつ、直接語ることはほとんどない。<br>真の目的についても一切を秘匿。<br>マスターの行動によって変化していくレンゴクを歓迎しており、興味深く見つめるだけでなく積極的に手を貸す。<br>レンゴクの何者かに似ているという噂もあるが、真偽は不明。</p>
<h3>エンバース調査報告</h3>
<ul><li>アニマ・アルカの研究所を気に入ってよく足を運ぶ。フランチェスカとも親しく議論を交わしている様子。</li><li>元の世界では遺伝子分野を専門とした研究職に就いていたらしい。</li><li>尊大な態度と裏腹に意外と面倒見がよい。本人曰く、子どもは嫌いだとか。</li></ul></section>
</section>
<section id="gustave" class="detail cd" hidden>
<a class="kansho" href="images/gustave.webp" target="_blank" rel="noopener"><img src="images/gustave.webp" alt="ギュスターヴのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ギュスターヴ</h2><div class="chips"><span class="chip el" data-e="火">火属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#火の昂揚</span><span class="chip tg">#一撃必勝</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>そんなものか！</h3>
<p>扇形の範囲内の敵（最大5部隊）に火属性ダメージを与え、一定時間、自分の与ダメージを上げます。</p>
<dl class="stats"><dt>威力</dt><dd>1250</dd><dt>与ダメージ（2秒）</dt><dd>+42%</dd></dl>
<ul><li>対象の部隊数に応じて威力が減衰します（減衰率：2部隊85%／3部隊70%／4部隊55%／5部隊45%）</li><li>範囲内なら、自分の他部隊と敵対中の敵部隊も対象候補になり、自分に近い順に選ばれます</li><li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時の上限200%）</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>マルチウェイ</h3>
<p>瞬時に繰り出す斬撃で、円形の範囲内の敵に火属性ダメージを与え、一定時間、敵の与ダメージを下げます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2000</dd><dt>敵の与ダメージ・増幅Lv.1（3秒）</dt><dd>-10%</dd><dt>威力・増幅Lv.2</dt><dd>5000</dd><dt>敵の与ダメージ・増幅Lv.2（3秒）</dt><dd>-24%</dd><dt>威力・増幅Lv.3</dt><dd>9000</dd><dt>敵の与ダメージ・増幅Lv.3（3秒）</dt><dd>-40%</dd></dl>
<ul><li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（累積時の下限-75%）</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>術不能者</h3>
<p>騎兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+84%</dd><dt>騎兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>鋼の13世</h3>
<p>リーダーが火属性の部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>火属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>美味い茶だ</h3>
<p>チャージスキルの攻撃力が上がります。</p>
<dl class="stats"><dt>チャージスキル攻撃力</dt><dd>+126%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル8/33の画面ではⅠが解放済み。Ⅱは合計10、Ⅲは15、Ⅳは20、Ⅴは25、Ⅵは30で解放。合計は全段階を解放した場合の値）</p>
<div style="overflow-x:auto">
<table class="core">
<thead><tr><th>段階</th><th>建設加速</th><th>建設速度</th><th>ロマサガRSコラボコイン獲得量</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+300秒</td><td>+2%</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>—</td><td>+2%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>—</td><td>+2%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>—</td><td>+4%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>—</td><td>+4%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>—</td><td>+4%</td><td>+30%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+300秒</td><td>+18%</td><td>+100%</td><td>+110,000</td></tr></tfoot>
</table>
</div></section>
<section class="card prof-card" data-sec="profile"><p class="sub" style="margin-top:28px">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『鋼の13世』</h3>
<p>異世界サンダイル出身の覇者。<br>術不能者という烙印を押され、<br>激動の人生を歩んだ彼の側には多くの人が集った。</p>
<dl class="stats prof"><dt>本名</dt><dd>ギュスターヴ13世</dd><dt>出身世界</dt><dd>異世界（ロマサガRSコラボ）</dd><dt>CV</dt><dd>益山武明</dd><dt>身長</dt><dd>????</dd><dt>誕生日</dt><dd>????</dd><dt>好きな物</dt><dd>軍略、鍛冶、あけび</dd><dt>嫌いな物</dt><dd>術、アニマ教団</dd><dt>目的</dt><dd>元の世界に帰る</dd></dl>
<h3>元世界での動向</h3>
<p>異世界サンダイルのフィニー王家嫡男であったが、アニマを持たない術不能者であることから追放される。<br>生まれの境遇から一時は荒れていたが、母や友人のおかげで自らの人生との向き合い方を改める。<br>軽視されていた金属に着目し、自らの手で鋼の剣を作り上げ、後に鋼鉄軍を結成。<br>これまでの術至上社会を覆すきっかけとなった。<br>追放から約20年の時を経て、生まれ故郷テルムへ帰還を果たした。<br>その後は大都市ハン・ノヴァを建設するなどの偉業を残すが、領内南の砦にてモンスターの襲撃に遭い砦は焼き討ちになり、ギュスターヴは歴史の表舞台から姿を消した……</p>
<h3>エンバース調査報告</h3>
<ul>
<li>敵のアニマ・アルカに潜入して、奪い取ろうかと画策していたらしい。</li>
<li>よく鍛冶屋へ赴き、カーバインと鍛冶話で盛り上がっているらしい。</li>
<li>レンゴクへ転移する前も別の世界にいたようで、異世界転移には慣れているらしい。</li>
</ul></section>
</section>
<section id="valt" class="detail cd" hidden>
<a class="kansho" href="images/valt.webp" target="_blank" rel="noopener"><img src="images/valt.webp" alt="星吠えのヴァルトのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>星吠えのヴァルト</h2><div class="chips"><span class="chip el" data-e="土">土属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#魔獣キラー</span><span class="chip tg">#成長促進</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>大地の牙</h3>
<p>単体に土属性ダメージを与えます。魔獣が相手の場合は威力が上がります。</p>
<dl class="stats"><dt>魔獣への威力</dt><dd>1890</dd><dt>魔獣以外への威力</dt><dd>1050</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>ワイルドブロウル</h3>
<p>野生の闘争本能を呼び起こし、円形の範囲内の敵に土属性ダメージを与えます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2000</dd><dt>威力・増幅Lv.2</dt><dd>5000</dd><dt>威力・増幅Lv.3</dt><dd>9000</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>アゲてきましょー！</h3>
<p>弓兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>ボトル入りまーす！</h3>
<p>魔獣への攻撃力と、魔獣から得る経験値が上がります。</p>
<dl class="stats"><dt>対魔獣攻撃力</dt><dd>+84%</dd><dt>対魔獣獲得経験値</dt><dd>+84%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>涙は似合わないっスよ</h3>
<p>魔獣から得る素材が増える確率が上がります。</p>
<dl class="stats"><dt>対魔獣素材倍化率</dt><dd>+42%</dd></dl>
<p>倍化率の仕組み：100%ごとに最低獲得量の倍率が1増え、端数分の確率でさらに増える抽選があります。</p>
<ul>
<li>100%未満：抽選で獲得量2倍</li>
<li>101%以上：最低獲得量2倍、抽選で3倍</li>
</ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル30/33の画面ですべて解放済み）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>土属性リーダー攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+12.5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+25%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+112.5%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『ド派手にいこうぜ』</h3>
<p>獣爛の世界ガルガバル出身の剣士。<br>オオカミの力を宿す獣人で歓楽街の<br>人気ホストだった。</p>
<dl class="stats prof"><dt>本名</dt><dd>星吠え（ほしぼえ）のヴァルト</dd><dt>出身世界</dt><dd>獣爛の世界ガルガバル</dd><dt>CV</dt><dd>小野賢章</dd><dt>身長</dt><dd>165cm</dd><dt>誕生日</dt><dd>11月27日</dd><dt>好きな物</dt><dd>大人数のバカ騒ぎ、鍵開け</dd><dt>嫌いな物</dt><dd>読み書き全般、難しい話</dd><dt>目的</dt><dd>世界一のホストになる</dd></dl>
<h3>元世界での動向</h3>
<p>サバナが経営する『蒼牛亭』に勤める人気ホストでありながら人並外れた窃盗術の持ち主。<br>しかし店では兄貴分であるサバナの許可がなければ使用しないようにしていた。<br>チャラい性格であるが情に厚く困っている人は見捨てられないお人よし。</p>
<h3>エンバース調査報告</h3>
<ul>
<li>過去に政府機関に盗みに入ったらしいが、そのことについては口を閉ざしている。</li>
<li>目上の相手のことは「シャチョー」と呼んでいるがその意味は知らないらしい。</li>
<li>厳重な警備を破るスリルを好むらしく、実は盗み自体はオマケらしい。</li>
</ul></section>
</section>
<section id="laila" class="detail cd" hidden>
<a class="kansho" href="images/laila.webp" target="_blank" rel="noopener"><img src="images/laila.webp" alt="ライラのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ライラ</h2><div class="chips"><span class="chip el" data-e="雷">雷属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#歩兵ブレイカー</span><span class="chip tg">#雷の昂揚</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>キリングメロディ</h3>
<p>単体に雷属性ダメージを与え、一定時間、敵の被ダメージを増やします。</p>
<dl class="stats"><dt>威力</dt><dd>1850</dd><dt>敵の被ダメージ</dt><dd>+35%（2秒）</dd></dl>
<ul><li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時上限200%）。</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>カースドブラッド</h3>
<p>血の代償を力に変えて、円形の範囲内の敵に雷属性ダメージを与え、一定時間、敵の与ダメージを下げます。</p>
<dl class="stats"><dt>増幅Lv.1</dt><dd>威力2000／与ダメージ-10%（3秒）</dd><dt>増幅Lv.2</dt><dd>威力5000／与ダメージ-24%（3秒）</dd><dt>増幅Lv.3</dt><dd>威力9000／与ダメージ-40%（3秒）</dd></dl>
<ul><li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（累積時下限-75%）。</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>復讐と毒</h3>
<p>弓兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>守りたいもの</h3>
<p>リーダーが雷属性の部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>雷属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>孤独と家族</h3>
<p>歩兵70%以上の部隊編成の敵に対する攻撃力が上がります。</p>
<dl class="stats"><dt>対歩兵攻撃力</dt><dd>+84%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル15/33の画面ではⅠ〜Ⅲが解放済み。Ⅳ〜Ⅵは合計スキルレベル20・25・30で解放。合計は全段階を解放した場合の値）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>弓兵<br>攻撃力</th><th>ライラコイン<br>獲得量</th><th>エンバース<br>パワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+10%</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10%</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20%</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20%</td><td>+30%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+90%</td><td>+100%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『笑顔の奥の呪われし毒』</h3>
<p>黄金の世界ズィーヤード出身の暗殺者。<br>何をやってもうまくいかない不幸体質だが<br>それでもめげない頑張り屋。</p>
<dl class="stats prof"><dt>本名</dt><dd>ライラ</dd><dt>出身世界</dt><dd>黄金の世界ズィーヤード</dd><dt>CV</dt><dd>石原夏織</dd><dt>身長</dt><dd>160cm</dd><dt>誕生日</dt><dd>7月13日</dd><dt>好きな物</dt><dd>家族、食卓を囲むこと</dd><dt>嫌いな物</dt><dd>金持ち、孤独</dd><dt>目的</dt><dd>殺された母の復讐</dd></dl>
<h3>元世界での動向</h3>
<p>幼少期から暗殺ギルドで育ち、その体に流れる毒の血『呪毒』によって、数々の暗殺任務をこなしてきた。<br>暗殺ギルドが原因で死亡した母の復讐のため、唯一の家族である弟アレフと共にギルドを離反。<br>素性を隠して、シーリーンのギルドに潜伏して、暗殺ギルド壊滅のため行動する。<br>基本的には優しく穏やかな性格だが、大切なものを奪われたその心の奥に秘められた闇は相当に根深い。</p>
<h3>エンバース調査報告</h3>
<ul>
<li>元の世界での習慣が染みついており、今でもシーリーンに命じられると体が勝手に動くらしい。</li>
<li>夜遅く、たまにライラの部屋からお母さん……とすすり泣く声が聞こえるらしい。</li>
<li>お姉ちゃんと呼ばれると喜んでさらにやる気が増すらしい。</li>
</ul></section>
</section>
<section id="fina" class="detail cd" hidden>
<a class="kansho" href="images/fina.webp" target="_blank" rel="noopener"><img src="images/fina.webp" alt="フィーナのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>フィーナ</h2><div class="chips"><span class="chip el" data-e="光">光属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#部隊の勇士</span><span class="chip tg">#一撃必勝</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>ホーリーレイ</h3>
<p>単体に光属性ダメージを与え、一定時間、自分の与ダメージを増やします。</p>
<dl class="stats"><dt>威力</dt><dd>1400</dd><dt>与ダメージ</dt><dd>+42%（2秒）</dd></dl>
<ul><li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時上限200%）。</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>スペリオルヒール</h3>
<p>白魔法を唱え、自分や味方の軽傷兵士を回復し続ける円形の領域を一定時間発生させます。発動時に範囲内のスタン、暗闇、沈黙、行軍速度低下の効果を解除します。</p>
<dl class="stats"><dt>回復割合・増幅Lv.1</dt><dd>0.9%（10秒）</dd><dt>回復割合・増幅Lv.2</dt><dd>1.8%（10秒）</dd><dt>回復割合・増幅Lv.3</dt><dd>3%（10秒）</dd></dl>
<ul><li>出撃時の部隊兵士数に対する割合で回復します。</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>クリスタルの少女</h3>
<p>弓兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>失われた記憶</h3>
<p>駐屯していない部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>部隊時攻撃力</dt><dd>+42%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>清廉なる願い</h3>
<p>チャージスキルの攻撃力が上がります。</p>
<dl class="stats"><dt>チャージスキル攻撃力</dt><dd>+84%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル17/33の画面ではⅠ〜Ⅲが解放済み。Ⅳ〜Ⅵは合計スキルレベル20・25・30で解放。合計は全段階を解放した場合の値）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>研究加速</th><th>研究速度</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+300秒</td><td>+2%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>—</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>—</td><td>+2%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>—</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>—</td><td>+4%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>—</td><td>+4%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+300秒</td><td>+18%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『クリスタルの少女』</h3>
<p>異世界ラピス出身の魔道士。<br>名前以外いっさいの記憶をなくしており<br>何も知らない子供のような行動をとる。</p>
<dl class="stats prof"><dt>本名</dt><dd>フィーナ</dd><dt>出身世界</dt><dd>ラピス(FFBEコラボ)</dd><dt>CV</dt><dd>藤田茜</dd><dt>身長</dt><dd>168cm</dd><dt>誕生日</dt><dd>????</dd><dt>好きな物</dt><dd>仲間、卵料理</dd><dt>嫌いな物</dt><dd>誰かを悲しませること</dd><dt>目的</dt><dd>元の世界に帰る</dd></dl>
<h3>元世界での動向</h3>
<p>土のクリスタルから現れた少女。<br>名前以外いっさいの記憶をなくしており、何も知らない子供のような行動をとる。<br>白魔法と弓の扱いにはすぐれているが、それをどこで覚えたのか、なぜ自分が魔法を使えるのかも知らない。</p>
<h3>エンバース調査報告</h3>
<ul><li>レンゴクに来る以前から記憶喪失なため、意外とすんなり適応できているらしい。</li><li>紫津乃に母性を感じて懐いているらしい。</li><li>クリスタルの近くで人格が変わった、という報告が上がっている。</li></ul></section>
</section>
<section id="nott" class="detail cd" hidden>
<a class="kansho" href="images/nott.webp" target="_blank" rel="noopener"><img src="images/nott.webp" alt="ノートのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ノート</h2><div class="chips"><span class="chip el" data-e="水">水属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#一撃必勝</span><span class="chip tg">#範囲攻撃</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>フィンブルスノウ</h3>
<p>扇形の範囲内の敵（最大5部隊）に水属性ダメージを与え、一定時間、敵の与ダメージを下げます。</p>
<dl class="stats"><dt>威力</dt><dd>1160</dd><dt>敵の与ダメージ</dt><dd>-14%（2秒）</dd></dl>
<ul>
<li>対象の部隊数に応じて威力が減衰します（減衰率：2/3/4/5部隊で85%/70%/55%/45%）。</li>
<li>範囲内にいれば、自分の他部隊と敵対中の敵部隊も対象候補になり、自分から近い順に対象になります。</li>
<li>自分の被ダメージ減少と相手の与ダメージ減少は累積します（累積時下限-75%）。</li>
</ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>ホワイトアウト</h3>
<p>祈りの力で雪の加護を受け、自分と発動時に円形の範囲内にいる味方の与ダメージを一定時間増やします。</p>
<dl class="stats"><dt>与ダメージ・増幅Lv.1</dt><dd>+10%（15秒）</dd><dt>与ダメージ・増幅Lv.2</dt><dd>+20%（15秒）</dd><dt>与ダメージ・増幅Lv.3</dt><dd>+30%（15秒）</dd></dl>
<ul><li>自分の与ダメージ増加と相手の被ダメージ増加は累積します（累積時上限200%）。</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>凍土の祈り</h3>
<p>歩兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>雪花の導き</h3>
<p>リーダーが水属性の部隊の攻撃力が上がります。</p>
<dl class="stats"><dt>水属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>白夜の祝福</h3>
<p>チャージスキルの攻撃力が上がります。</p>
<dl class="stats"><dt>チャージスキル攻撃力</dt><dd>+84%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル23/33の画面ではⅠ〜Ⅳが解放済み。Ⅴ・Ⅵは合計スキルレベル25・30で解放。合計は全段階を解放した場合の値）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>水属性リーダー攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+12.5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+25%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+25%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+112.5%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『人と世界を愛する運命の聖女』</h3>
<p>氷壁の世界イルドリム出身の巫女。<br>生まれつき目が見えず、音などの感覚で<br>人一倍鋭く周囲の状況を感知する。<br>おしゃべり好きで心優しい性格。</p>
<dl class="stats prof"><dt>本名</dt><dd>ノート</dd><dt>出身世界</dt><dd>氷壁の世界イルドリム</dd><dt>CV</dt><dd>古賀葵</dd><dt>身長</dt><dd>155cm</dd><dt>誕生日</dt><dd>1月4日</dd><dt>好きな物</dt><dd>本を読んでもらうこと、会話</dd><dt>嫌いな物</dt><dd>大きな音や声</dd><dt>目的</dt><dd>人々の悲しみを癒やす</dd></dl>
<h3>元世界での動向</h3>
<p>強国ノルドウィックに生まれ、<br>百年に一度『炎の剣』に身を捧げる巫女として育てられた。<br>祖国がイヴァール率いる<br>バルドヘイムに滅ぼされたが、その際にシグルドリーヴァと出会い、巫女としての使命を果たすべく彼女にある“お願い”をすることで二人の旅が始まった。<br>人々から離れて育ったため少し世間知らずな部分もあるが、偏見がなく慈愛に溢れておりシグルドリーヴァに情緒面で大きな影響を与えた。</p>
<h3>エンバース調査報告</h3>
<ul>
<li>“匂い”で天候がわかるらしい。</li>
<li>ノートに読み聞かせをするために本を読む子どもが増えたので、親たちも喜んでいるようだ。</li>
<li>レンゴクでシグルドリーヴァに友達ができたことを誰よりも喜んでいるらしい。</li>
</ul></section>
</section>
<section id="birandi" class="detail cd" hidden>
<a class="kansho" href="images/birandi.webp" target="_blank" rel="noopener"><img src="images/birandi.webp" alt="大角のビランディのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>大角のビランディ</h2><div class="chips"><span class="chip el" data-e="土">土属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#意地の奮闘</span><span class="chip tg">#範囲攻撃</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>アンリヒューザブル</h3>
<p>範囲内の敵（最大5部隊）に土属性ダメージを与え、一定時間敵の与ダメージを下げる。</p>
<dl class="stats"><dt>対象</dt><dd>範囲（扇形）</dd><dt>威力</dt><dd>1160</dd><dt>敵の与ダメージ</dt><dd>-14%（2秒）</dd></dl>
<ul><li>対象部隊数に応じて威力が減衰（2／3／4／5部隊で85%／70%／55%／45%）</li><li>範囲内にいれば自分の他部隊と敵対中の敵部隊も対象候補になり、自分から近い順に対象になる</li><li>自分の被ダメージ減少と相手の与ダメージ減少は累積する（累積時の下限は-75%）</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>セブンスヘブン</h3>
<p>豪快な親分の発破で陶酔させ、自分と発動時に範囲内にいる味方の被ダメージを一定時間軽減する。</p>
<dl class="stats"><dt>対象</dt><dd>範囲（円形）</dd><dt>増幅Lv.1</dt><dd>被ダメージ -20%（15秒）</dd><dt>増幅Lv.2</dt><dd>被ダメージ -40%（15秒）</dd><dt>増幅Lv.3</dt><dd>被ダメージ -60%（15秒）</dd></dl>
<ul><li>自分の被ダメージ減少と相手の与ダメージ減少は累積する（累積時の下限は-75%）</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>ジェネラスボス</h3>
<p>弓兵の攻撃力と行軍速度がアップ。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>ビーストロアー</h3>
<p>部隊の兵士数が50%以下になったときに軽傷兵士を回復する。</p>
<dl class="stats"><dt>回復割合</dt><dd>10.5%</dd></dl>
<ul><li>1回の出撃につき1度だけ発動</li><li>出撃時の部隊兵士数に対する割合で回復</li><li>集結部隊時や、施設・宝庫・資源地に駐屯している時は発動しない</li></ul></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>クリミナルアントラー</h3>
<p>歩兵が70%以上の部隊編成の敵に対する攻撃力がアップ。</p>
<dl class="stats"><dt>対歩兵攻撃力</dt><dd>+56%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル21/33の画面ではⅠ〜Ⅳが解放済み。Ⅴ・Ⅵは合計スキルレベル25・30で解放。合計は全段階を解放した場合の値）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>弓兵攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+90%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『義理人情を重んじる歓楽街の顔役』</h3>
<p>獣爛の世界ガルガバル出身のマフィア。<br>裏社会の大物として歓楽街を支配する。<br>威圧的だが豪気で情に厚い。</p>
<dl class="stats prof"><dt>本名</dt><dd>大角（おおづの）のビランディ</dd><dt>出身世界</dt><dd>獣爛の世界ガルガバル</dd><dt>CV</dt><dd>悠木碧</dd><dt>身長</dt><dd>145cm</dd><dt>誕生日</dt><dd>12月11日</dd><dt>好きな物</dt><dd>酒と美味いつまみ、容姿と愛想の良い店員<br>おだて文句</dd><dt>嫌いな物</dt><dd>金の約束を破る人<br>頭を下げなくてはいけない相手</dd><dt>目的</dt><dd>皆に慕われる</dd></dl>
<h3>元世界での動向</h3>
<p>裏社会の元締めであった祖父の後を継ぎ若くして街の顔役となった。<br>当初はその若さと体格から舐められることが多かったが、豪快な性格と確かな実力で一目置かれるようになる。<br>義理人情に厚く仁義を重んじるため頼ってくる人々は見捨てない。<br>ただし約束、特に金銭絡みで不義理をする者には容赦しない。</p>
<h3>エンバース調査報告</h3>
<ul><li>艦の買い物リストに勝手に酒類を追加してザラを困らせているらしい。</li><li>基本的に『バンビちゃん』は禁句だが、子どもたちにそう呼ばれた際は引きつった笑顔で手を振ったらしい。</li><li>とりあえずおだてておけば奢ってもらえるが、礼儀に欠けているとキツめにシメられるらしい。</li></ul></section>
</section>
<section id="bibi" class="detail cd" hidden>
<a class="kansho" href="images/bibi.webp" target="_blank" rel="noopener"><img src="images/bibi.webp" alt="ビビのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ビビ</h2><div class="chips"><span class="chip el" data-e="水">水属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#一撃必勝</span><span class="chip tg">#闘志の鼓動</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>ブリザガ</h3>
<p>水属性のダメージを与える。発動すると強化状態となり、自身の次回チャージスキルが強化される。強化したチャージスキルを発動すると強化状態にならず、強化状態は解除される。</p>
<dl class="stats"><dt>対象</dt><dd>単体</dd><dt>威力</dt><dd>1400</dd><dt>強化時の威力</dt><dd>2800</dd></dl>
<ul><li>強化状態は行軍中と駐屯先ごとに維持され、帰還すると解除される</li><li>援軍中は強化状態は変化しない</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>コメット</h3>
<p>強力な黒魔法で彗星を呼び、範囲内の敵に水属性のダメージを与える。</p>
<dl class="stats"><dt>対象</dt><dd>範囲（円形）</dd><dt>増幅Lv.1 威力</dt><dd>2000</dd><dt>増幅Lv.2 威力</dt><dd>5000</dd><dt>増幅Lv.3 威力</dt><dd>9000</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>心の証明</h3>
<p>弓兵部隊の攻撃力と行軍速度がアップ。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>ボクの記憶</h3>
<p>攻撃時に15%の確率で通常攻撃の攻撃力がアップ。</p>
<dl class="stats"><dt>通常攻撃攻撃力</dt><dd>+1050%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>霧を越えて</h3>
<p>チャージスキルの攻撃力がアップ。</p>
<dl class="stats"><dt>チャージスキル攻撃力</dt><dd>+126%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル10/33の画面ではⅠ・Ⅱが解放済み。Ⅲ〜Ⅵは合計スキルレベル15・20・25・30で解放。合計は全段階を解放した場合の値）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>建設加速</th><th>建設速度</th><th>エンバース<br>パワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+300秒</td><td>+2.0%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>—</td><td>+2.0%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>—</td><td>+2.0%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>—</td><td>+4.0%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>—</td><td>+4.0%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>—</td><td>+4.0%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+300秒</td><td>+18.0%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『生きる意味を考える内気な黒魔道士』</h3>
<p>異世界ガイア出身の黒魔道士。<br>行動力や判断力に乏しく、<br>何でも人に頼りがちな傾向がある。</p>
<dl class="stats prof"><dt>本名</dt><dd>ビビ</dd><dt>出身世界</dt><dd>異世界（FF9コラボ）</dd><dt>CV</dt><dd>大谷育江</dd><dt>身長</dt><dd>121cm（帽子も入れると155.3cm）</dd><dt>誕生日</dt><dd>????</dd><dt>好きな物</dt><dd>頼れる人、人生について思いふけること</dd><dt>嫌いな物</dt><dd>人の死、魔法の暴走</dd><dt>目的</dt><dd>元の世界に帰る</dd></dl>
<h3>元世界での動向</h3>
<p>異世界ガイアの黒魔道士。<br>出自については謎が多く、育ての親に拾われしばらく一緒に暮らしていた。<br>劇団タンタラスのチケットを入手し、観劇のためにアレクサンドリアを訪れるが、そこで王女誘拐事件に巻き込まれ、思わぬ形で冒険が始まることになった。</p>
<h3>エンバース調査報告</h3>
<ul><li>ショップを手伝っているらしく、街中を奔走する姿を確認できる。</li><li>帽子を落としそうになって以来、甲板から地上を覗き込むのはやめたらしい。</li><li>「黒魔法」はレンゴクにとって未知の領域で、密かに学会を震撼させたらしい。</li></ul></section>
</section>
<section id="uranos" class="detail cd" hidden>
<a class="kansho" href="images/uranos.webp" target="_blank" rel="noopener"><img src="images/uranos.webp" alt="ウラノスのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ウラノス</h2><div class="chips"><span class="chip el" data-e="水">水属性</span><span class="chip">弓兵</span><span class="chip tg">#資源地ガーダー</span><span class="chip tg">#金属ピッカー</span><span class="chip tg">#資源ハーベスター</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>アニモシティ</h3>
<p>水属性のダメージを与える。</p>
<dl class="stats"><dt>対象</dt><dd>単体</dd><dt>威力</dt><dd>1850</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>シャイニングフェロー</h3>
<p>天啓の一手で仲間を奮い立たせ、範囲内にいる味方を即座に回復し、与ダメージを一定時間アップする。</p>
<dl class="stats"><dt>対象</dt><dd>範囲（円形）</dd><dt>増幅Lv.1</dt><dd>回復割合 6%／与ダメージ +10%（15秒）</dd><dt>増幅Lv.2</dt><dd>回復割合 12%／与ダメージ +20%（15秒）</dd><dt>増幅Lv.3</dt><dd>回復割合 20%／与ダメージ +30%（15秒）</dd></dl>
<ul><li>出撃時の部隊兵士数に対する割合で回復する</li><li>自分の与ダメージ増加と相手の被ダメージ増加は累積する（累積時の上限は200%）</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>消えぬ憎悪</h3>
<p>金属の採集速度が大きく上昇し、食料・木材・エーテルの採集速度も上昇する。</p>
<dl class="stats"><dt>食料採集速度</dt><dd>+25.2%</dd><dt>木材採集速度</dt><dd>+25.2%</dd><dt>金属採集速度</dt><dd>+50.4%</dd><dt>エーテル採集速度</dt><dd>+25.2%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>孤独の遺伝子</h3>
<p>運搬量とすべての資源の採集量がアップ。</p>
<dl class="stats"><dt>運搬量</dt><dd>+140%</dd><dt>採集量</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>「母」の実験</h3>
<p>弓兵部隊の行軍速度と資源採集中の攻撃力がアップ。</p>
<dl class="stats"><dt>弓兵行軍速度</dt><dd>+35%</dd><dt>資源地防衛時攻撃力</dt><dd>+245%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル15/33の画面ではⅠ〜Ⅲが解放済み。Ⅳ〜Ⅵは合計スキルレベル20・25・30で解放。合計は全段階を解放した場合の値）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>採集量</th><th>研究資源<br>効率</th><th>エンバース<br>パワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+2.0%</td><td>+1.0%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+2.0%</td><td>+1.0%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+2.0%</td><td>+1.0%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+4.0%</td><td>+2.0%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+4.0%</td><td>+2.0%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+4.0%</td><td>+2.0%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+18.0%</td><td>+9.0%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『笑顔の下に闇を隠す』</h3>
<p>理知の世界プロメテア出身の兵士。<br>常に笑顔を見せ柔和な雰囲気を放つ一方、<br>計算高くあまり本心を見せない性格。</p>
<dl class="stats prof"><dt>本名</dt><dd>ウラノス</dd><dt>出身世界</dt><dd>理知の世界プロメテア</dd><dt>CV</dt><dd>斎賀みつき</dd><dt>身長</dt><dd>185cm</dd><dt>誕生日</dt><dd>2月29日</dd><dt>好きな物</dt><dd>仲間、お茶会、直情的な人</dd><dt>嫌いな物</dt><dd>無駄な戦い、腹の底を見せない人</dd><dt>目的</dt><dd>過去のトラウマとの決別</dd></dl>
<h3>元世界での動向</h3>
<p>とある科学者が“神の叡智”を研究する過程で生み出した個体。<br>研究対象として地下深くの施設で隔離されて育ったため、人とのコミュニケーションに不慣れ。<br>数多くの手術を受けた結果精神的に不安定になっているが、常にそれを押し隠しており、表面的には温和で気弱な青年として振舞う。<br>科学者のことを“母”と思うように刷り込まれており、いまのウラノスの人格は彼女の洗脳ともいえる教育によって形成されたものである。</p>
<h3>エンバース調査報告</h3>
<ul><li>自身の出生を気にせず、親身に接してくれたアイテールには特別な感情を抱いている。</li><li>本心を全く顔に出さないためポーカーやババ抜きが異様に強いらしい。</li><li>“母”や“研究”など多くのトラウマワードを抱えているため、マスターの記憶喪失を羨ましく思うこともあるとか。</li></ul></section>
</section>
<section id="sakuyasummer" class="detail cd" hidden>
<a class="kansho" href="images/sakuyasummer.webp" target="_blank" rel="noopener"><img src="images/sakuyasummer.webp" alt="サクヤ［爽涼］のキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>サクヤ［爽涼］</h2><div class="chips"><span class="chip el" data-e="水">水属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#騎兵ブレイカー</span><span class="chip tg">#出撃即攻</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>涼水怒涛</h3>
<p>水属性のダメージを与える。チャージスキルは発動回数に応じて最大2段階まで強化できる。</p>
<dl class="stats"><dt>対象</dt><dd>単体</dd><dt>威力</dt><dd>1400</dd><dt>1段階強化時の威力</dt><dd>2800</dd><dt>2段階強化時の威力</dt><dd>4200</dd></dl>
<ul><li>強化状態でないときに発動すると1段階強化状態になり、次回のチャージスキルが強化される</li><li>1段階強化状態で発動すると2段階強化状態になり、次回のチャージスキルがさらに強化される</li><li>2段階強化状態で発動すると強化状態は解除される</li><li>強化状態は行軍中と駐屯先ごとに維持され、帰還すると解除される</li><li>援軍中は強化状態が変化しない</li></ul></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>氷菓旋撃</h3>
<p>猛暑に負けぬ元気な一撃で敵に水属性のダメージを与え、さらに一定時間、敵の与ダメージを低下させる。</p>
<dl class="stats"><dt>対象</dt><dd>範囲（円形）</dd><dt>威力・増幅Lv.1</dt><dd>2000</dd><dt>敵の与ダメージ・増幅Lv.1（3秒）</dt><dd>-10%</dd><dt>威力・増幅Lv.2</dt><dd>5000</dd><dt>敵の与ダメージ・増幅Lv.2（3秒）</dt><dd>-24%</dd><dt>威力・増幅Lv.3</dt><dd>9000</dd><dt>敵の与ダメージ・増幅Lv.3（3秒）</dt><dd>-40%</dd></dl>
<ul><li>自分の被ダメージ減少と相手の与ダメージ減少は累積する（累積時の下限-75%）</li></ul></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>待ちに待った季節</h3>
<p>歩兵部隊の攻撃力と行軍速度がアップする。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>水辺のひととき</h3>
<p>騎兵70%以上の部隊編成の敵に対する攻撃力がアップする。</p>
<dl class="stats"><dt>対騎兵攻撃力</dt><dd>+126%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>夏を楽しもう♪</h3>
<p>戦闘中、騎兵70%以上の部隊編成の敵に対するチャージスキルの攻撃力が常時アップする。自拠点出撃後の初回の通常攻撃時、部隊のチャージスキル発動までのターン数を1度だけ短縮する。</p>
<dl class="stats"><dt>短縮量</dt><dd>3ターン</dd><dt>対騎兵チャージスキル攻撃力</dt><dd>+182%</dd></dl>
<ul><li>ターン数短縮効果は、拠点の防衛時や、施設・宝庫・資源地に駐屯している時は発動しない</li><li>短縮効果は同部隊の複数のエンバースで重複し、短縮されるターン数の合計は7ターンまでが上限</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル19/33の画面ではⅠ〜Ⅲが解放済み。Ⅳ〜Ⅵは合計スキルレベル20・25・30で解放。合計は全段階を解放した場合の値）</p>
<div style="overflow-x:auto"><table class="core">
<thead><tr><th>段階</th><th>歩兵攻撃力</th><th>エンバースパワー</th></tr></thead>
<tbody>
<tr><td>Ⅰ</td><td>+10%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計</td><td>+90%</td><td>+110,000</td></tr></tfoot>
</table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『夏空にきらめく水しぶき』</h3>
<p>統制の世界アンブレイン出身の剣士。<br>プール開きを半年前から楽しみにしており、<br>新しい水着も用意していた。<br>今年の夏はとことん遊ぶ予定。</p>
<dl class="stats prof"><dt>識別名</dt><dd>TD9-00398</dd><dt>出身世界</dt><dd>統制の世界アンブレイン</dd><dt>CV</dt><dd>高橋李依</dd><dt>イラスト（原画）</dt><dd>LC*2</dd><dt>身長</dt><dd>148cm</dd><dt>誕生日</dt><dd>3月16日</dd><dt>好きな物</dt><dd>人の役に立つこと、炊事洗濯掃除</dd><dt>嫌いな物</dt><dd>仲間の足を引っ張ること、非道な行い</dd><dt>目的</dt><dd>夏を思い切り楽しむ</dd></dl>
<h3>元世界での動向</h3>
<p>新兵の訓練課程の中に水辺での戦闘を想定したものがあった。<br>重りを付けての遠泳や、無酸素での長時間の潜水、低水温環境での耐久訓練など、いずれも過酷を極めたもので、実戦配備を目前にこの訓練で命を落とす同期生もいた。<br><br>サクヤにとって、水中とは他の戦場以上に死がすぐ近くにある世界であり、そんな場所で遊ぶ日を半年以上も前から楽しみにするなど、考えられないことであった。</p>
<h3>エンバース調査報告</h3>
<ul><li>プールの管理人であるウルファに頼んで掃除を手伝っていたらしい。</li><li>プール開きの前日は、楽しみのあまりなかなか寝付けなかったらしい。</li><li>アレクシアには花柄でフリルのついたガーリーな水着を勧められたが、一目惚れしたセーラー水着に決めた。</li></ul></section>
</section>
<section id="erebos" class="detail cd" hidden>
<a class="kansho" href="images/erebos.webp" target="_blank" rel="noopener"><img src="images/erebos.webp" alt="エレボスのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>エレボス</h2><div class="chips"><span class="chip el" data-e="光">光属性</span><span class="chip">騎兵</span><span class="chip tg">#資源地ガーダー</span><span class="chip tg">#資源ハーベスター</span><span class="chip tg">#バッファー</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>英知のヴェール</h3>
<p>自分と範囲内の味方（自分を含め最大5体）の被ダメージを一定時間軽減します。</p>
<dl class="stats"><dt>自分の被ダメージ</dt><dd>−31.5%（4秒）</dd><dt>味方の被ダメージ</dt><dd>−12.6%（4秒）</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>全て私の手の内だ</h3>
<p>範囲を作り、範囲内の自分と味方の被ダメージを一定時間軽減します。</p>
<dl class="stats"><dt>被ダメージ・増幅Lv.1</dt><dd>−16%（15秒）</dd><dt>被ダメージ・増幅Lv.2</dt><dd>−32%（15秒）</dd><dt>被ダメージ・増幅Lv.3</dt><dd>−48%（15秒）</dd></dl>
<p>被ダメージ軽減と相手の与ダメージ減少は重複し、下限は−75%です。</p></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>禁忌の先へ</h3>
<p>エーテル採集速度が大きく上がり、食料・木材・金属の採集速度も上がります。</p>
<dl class="stats"><dt>食料採集速度</dt><dd>+17.5%</dd><dt>木材採集速度</dt><dd>+17.5%</dd><dt>金属採集速度</dt><dd>+17.5%</dd><dt>エーテル採集速度</dt><dd>+35%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>飽くなき好奇心</h3>
<p>運搬量とすべての資源の採集量が上がります。</p>
<dl class="stats"><dt>運搬量</dt><dd>+98%</dd><dt>採集量</dt><dd>+19.6%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>華麗なるメス捌き</h3>
<p>資源採集中の攻撃力が上がります。</p>
<dl class="stats"><dt>資源地防衛時攻撃力</dt><dd>+245%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル30/33の画面ではⅠ〜Ⅴがすべて解放済み。このキャラのコアアビリティはⅤまでです）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>拠点防衛時<br>攻撃力</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+10.0%</td><td>+5,000</td></tr>
<tr><td>Ⅱ</td><td>+10.0%</td><td>+5,000</td></tr>
<tr><td>Ⅲ</td><td>+20.0%</td><td>+10,000</td></tr>
<tr><td>Ⅳ</td><td>+20.0%</td><td>+10,000</td></tr>
<tr><td>Ⅴ</td><td>+20.0%</td><td>+10,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅴ）</td><td>+80.0%</td><td>+40,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『果てなき知への探求心』</h3>
<p>理知の世界プロメテア出身の科学者。<br>都市国家最高の科学者で様々な研究で<br>多大な貢献をしている。</p>
<dl class="stats prof"><dt>本名</dt><dd>エレボス</dd><dt>出身世界</dt><dd>理知の世界プロメテア</dd><dt>CV</dt><dd>井上麻里奈</dd><dt>イラスト</dt><dd>円居雄一郎</dd><dt>身長</dt><dd>135cm</dd><dt>誕生日</dt><dd>2月3日</dd><dt>好きな物</dt><dd>研究に没頭している時間</dd><dt>嫌いな物</dt><dd>力仕事、無駄な人付き合い</dd><dt>目的</dt><dd>世界の真理を知る</dd></dl>
<h3>元世界での動向</h3>
<p>国家研究機関の長で様々な権限を持っていた。<br>長年に亘って“世界の真理”を探求し他の成果はその副産物でしかない。<br>主に遺伝子関係の研究を行っていて若々しい見た目も己の研究の賜物。<br>一般的な良識は持ち合わせているようだが優先順位的には研究より下である。<br>一見気さくで接しやすいタイプだがその性質はマッドサイエンティスト。</p>
<h3>エンバース調査報告</h3>
<ul><li>若い見た目から想像がつかないが元々はケイオスの師だったらしい。</li><li>エレボスに何かを質問するといつも難解な言葉で返され余計に謎が深まると評判だ。</li><li>素性を深く探るのはやめた方が良い。前任の執筆者の行方が今もわからない。</li></ul></section>
</section>
<section id="kielgan" class="detail cd" hidden>
<a class="kansho" href="images/kielgan.webp" target="_blank" rel="noopener"><img src="images/kielgan.webp" alt="キエル＝ガンのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>キエル＝ガン</h2><div class="chips"><span class="chip el" data-e="闇">闇属性</span><span class="chip">弓兵</span><span class="chip tg">#精霊キラー</span><span class="chip tg">#精霊コレクター</span><span class="chip tg">#成長促進</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>スプリットアロー</h3>
<p>単体に闇属性ダメージを与えます。</p>
<dl class="stats"><dt>威力</dt><dd>1260</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>デッドショット</h3>
<p>静かな殺意を込めた狙撃で、長方形の範囲内の敵に闇属性ダメージを与えます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2240</dd><dt>威力・増幅Lv.2</dt><dd>5600</dd><dt>威力・増幅Lv.3</dt><dd>10080</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>静かなる影</h3>
<p>魔獣から得られる経験値が上がります。</p>
<dl class="stats"><dt>対魔獣獲得経験値</dt><dd>+70%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>類まれな戦技</h3>
<p>精霊に対する攻撃力が上がります。</p>
<dl class="stats"><dt>対精霊攻撃力</dt><dd>+147%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>無機質な仮面</h3>
<p>精霊から得られる素材の獲得量が増える確率が上がります。</p>
<dl class="stats"><dt>対精霊素材倍化率</dt><dd>+73.5%</dd></dl>
<p>倍化率の仕組み：100%ごとに最低獲得量の倍率が1増え、端数分の確率でさらに増える抽選があります。</p>
<ul>
<li>100%未満：抽選で獲得量2倍</li>
<li>101%以上：最低獲得量2倍、抽選で獲得量3倍</li>
</ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル30/33の画面ですべて解放済み。このキャラのコアアビリティはⅤまでです）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>対魔獣<br>素材倍化率</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+1.5%</td><td>+5,000</td></tr>
<tr><td>Ⅱ</td><td>+1.5%</td><td>+5,000</td></tr>
<tr><td>Ⅲ</td><td>+3.0%</td><td>+10,000</td></tr>
<tr><td>Ⅳ</td><td>+3.0%</td><td>+10,000</td></tr>
<tr><td>Ⅴ</td><td>+3.0%</td><td>+10,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅴ）</td><td>+12.0%</td><td>+40,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『闇夜に潜む仮面の傭兵』</h3>
<p>煤塵の世界ティル＝ナ＝クラン出身の傭兵。<br>報酬次第でどんな仕事もこなす凄腕の傭兵。<br>仕事以外では紳士的な振る舞いを<br>心掛けている。</p>
<dl class="stats prof"><dt>本名</dt><dd>キエラン・ヴェル・モリガン</dd><dt>出身世界</dt><dd>煤塵の世界ティル＝ナ＝クラン</dd><dt>CV</dt><dd>福山潤</dd><dt>イラスト</dt><dd>西野幸治</dd><dt>身長</dt><dd>185cm</dd><dt>誕生日</dt><dd>5月10日</dd><dt>好きな物</dt><dd>報酬、ひとりの時間</dd><dt>嫌いな物</dt><dd>無能、心の甘さ</dd><dt>目的</dt><dd>過去の呪縛から解放される</dd></dl>
<h3>元世界での動向</h3>
<p>報酬さえ弾めばどんな依頼の内容でも引き受ける、世界屈指の実力を誇る傭兵。<br>しかしその煌びやかな功績とは反面、かつて依頼の失敗が原因で自分と誤認された双子の弟が殺されたという悲しい過去もある。<br>そのことがきっかけで常に冷徹さを持ち素性を明かさないようになってしまった。<br>また、鏡に映る自分の姿が死んだ弟を思い起こすため常時ヘルメットを着用している。</p>
<h3>エンバース調査報告</h3>
<ul><li>ヘルメットは、実は夏用と冬用に使い分けがあるらしい。</li><li>好きな本の話が話題に上がると、声がワントーン明るくなる。</li><li>実はお喋り好きと自称するが、あまり彼に話しかける人を見たことはない。</li></ul></section>
</section>
<section id="condwin" class="detail cd" hidden>
<a class="kansho" href="images/condwin.webp" target="_blank" rel="noopener"><img src="images/condwin.webp" alt="コン＝ドウィンのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>コン＝ドウィン</h2><div class="chips"><span class="chip el" data-e="土">土属性</span><span class="chip">弓兵</span><span class="chip tg">#悪魔キラー</span><span class="chip tg">#弓兵進軍リーダー</span><span class="chip tg">#金属ピッカー</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>火薬増量じゃ！</h3>
<p>単体に土属性ダメージを与えます。</p>
<dl class="stats"><dt>威力</dt><dd>1120</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>実験の時間じゃ！</h3>
<p>革命的な新発明により、自分と味方の被ダメージを軽減する領域を一定時間発生させます。</p>
<dl class="stats"><dt>被ダメージ・増幅Lv.1</dt><dd>−14%（15秒）</dd><dt>被ダメージ・増幅Lv.2</dt><dd>−28%（15秒）</dd><dt>被ダメージ・増幅Lv.3</dt><dd>−42%（15秒）</dd></dl>
<p>自分の被ダメージ減少と相手の与ダメージ減少は累積し、下限は−75%です。</p></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>灰色の脳細胞</h3>
<p>金属採集速度が大きく上がり、食料・木材・エーテルの採集速度も上がります。</p>
<dl class="stats"><dt>食料採集速度</dt><dd>+14%</dd><dt>木材採集速度</dt><dd>+14%</dd><dt>金属採集速度</dt><dd>+28%</dd><dt>エーテル採集速度</dt><dd>+14%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>破壊の発明</h3>
<p>悪魔に対する攻撃力が上がります。</p>
<dl class="stats"><dt>対悪魔攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>理論と実践</h3>
<p>弓兵部隊の行軍速度が上がります。</p>
<dl class="stats"><dt>弓兵行軍速度</dt><dd>+35%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル30/33の画面ではⅠ〜Ⅴがすべて解放済み。このキャラのコアアビリティはⅤまでです）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>採集量</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+1.0%</td><td>+2,500</td></tr>
<tr><td>Ⅱ</td><td>+1.0%</td><td>+2,500</td></tr>
<tr><td>Ⅲ</td><td>+2.0%</td><td>+5,000</td></tr>
<tr><td>Ⅳ</td><td>+2.0%</td><td>+5,000</td></tr>
<tr><td>Ⅴ</td><td>+2.0%</td><td>+5,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅴ）</td><td>+8.0%</td><td>+20,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『戦場を変える異端の発明』</h3>
<p>煤塵の世界ティル＝ナ＝クラン出身の<br>発明家。<br>マッドサイエンティストな発明の天才。<br>作った品は自ら戦場で実地試験を行う。</p>
<dl class="stats prof"><dt>本名</dt><dd>コンロッド・ヴェル・ケリドウィン</dd><dt>出身世界</dt><dd>煤塵の世界ティル＝ナ＝クラン</dd><dt>CV</dt><dd>三上哲</dd><dt>イラスト</dt><dd>めいさい</dd><dt>身長</dt><dd>180cm</dd><dt>誕生日</dt><dd>1月21日</dd><dt>好きな物</dt><dd>研究/発明、未知のテクノロジー</dd><dt>嫌いな物</dt><dd>書類仕事、技術に対する無知</dd><dt>目的</dt><dd>未知の技術を研究する</dd></dl>
<h3>元世界での動向</h3>
<p>分野を問わず科学に関することなら、なんにでも興味を示す知識欲の塊。<br>産業連合評議会で研究開発部門の責任者としてレジスタンスと対立したが、本来的には政治には無関心。<br>科学技術を愛するがその悪用には目をつむり産業連合の暴走の一端を担った。</p>
<h3>エンバース調査報告</h3>
<ul><li>細かいことは忘れがちで、研究所長時代は記憶に無い事業が複数動いていたらしい。</li><li>研究熱心だが意外と活動的で、実地訓練と称してよく戦場に駆り出していたらしい。</li><li>味方からも色々と警戒されており、戦闘中は近寄らない者もいるとか。</li></ul></section>
</section>
<section id="gwynlin" class="detail cd" hidden>
<a class="kansho" href="images/gwynlin.webp" target="_blank" rel="noopener"><img src="images/gwynlin.webp" alt="グウィン＝リンのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>グウィン＝リン</h2><div class="chips"><span class="chip el" data-e="光">光属性</span><span class="chip">騎兵</span><span class="chip tg">#堕天キラー</span><span class="chip tg">#堕天コレクター</span><span class="chip tg">#成長促進</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>パニッシュメント</h3>
<p>単体に光属性ダメージを与えます。</p>
<dl class="stats"><dt>威力</dt><dd>1120</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>エンシェントフォース</h3>
<p>大地に遺る古の力を呼び起こし、自分と発動時に範囲内にいる味方の行軍速度を一定時間上げます。</p>
<dl class="stats"><dt>行軍速度・増幅Lv.1</dt><dd>+11.2%（10秒）</dd><dt>行軍速度・増幅Lv.2</dt><dd>+22.4%（15秒）</dd><dt>行軍速度・増幅Lv.3</dt><dd>+33.6%（20秒）</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>森の声を聞け！</h3>
<p>堕天に対する攻撃力が上がります。</p>
<dl class="stats"><dt>対堕天攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>エルフの誇りを胸に</h3>
<p>魔獣から得られる経験値が上がります。</p>
<dl class="stats"><dt>対魔獣獲得経験値</dt><dd>+52.5%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>これが自然の力だ！</h3>
<p>堕天から得られる素材の獲得量が増える確率が上がります。</p>
<dl class="stats"><dt>対堕天素材倍化率</dt><dd>+52.5%</dd></dl>
<p>倍化率の仕組み：100%ごとに最低獲得量の倍率が1増え、端数分の確率でさらに増える抽選があります。</p>
<ul>
<li>100%未満：抽選で獲得量2倍</li>
<li>101%以上：最低獲得量2倍、抽選で獲得量3倍</li>
</ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル30/33の画面ではⅠ〜Ⅴがすべて解放済み。このキャラのコアアビリティはⅤまでです）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>建設資源効率</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+0.5%</td><td>+2,500</td></tr>
<tr><td>Ⅱ</td><td>+0.5%</td><td>+2,500</td></tr>
<tr><td>Ⅲ</td><td>+1.0%</td><td>+5,000</td></tr>
<tr><td>Ⅳ</td><td>+1.0%</td><td>+5,000</td></tr>
<tr><td>Ⅴ</td><td>+1.0%</td><td>+5,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅴ）</td><td>+4.0%</td><td>+20,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『目覚める自然の呼び声』</h3>
<p>煤塵の世界ティル＝ナ＝クラン出身の戦士。<br>若きレジスタンスのリーダー。<br>自然を誰よりも大切にしている。</p>
<dl class="stats prof"><dt>本名</dt><dd>グウィニス・ヴェラ・キャスリン</dd><dt>出身世界</dt><dd>煤塵の世界ティル＝ナ＝クラン</dd><dt>CV</dt><dd>真堂圭</dd><dt>イラスト</dt><dd>西木あれく</dd><dt>身長</dt><dd>175cm</dd><dt>誕生日</dt><dd>3月22日</dd><dt>好きな物</dt><dd>森などの自然環境</dd><dt>嫌いな物</dt><dd>環境破壊、欲にまみれた人</dd><dt>目的</dt><dd>緑豊かな森を取り戻す</dd></dl>
<h3>元世界での動向</h3>
<p>産業連合に対抗するレジスタンスの若きリーダーで高潔な精神を持つ。<br>森への回帰を掲げる“森の守護者たち”を率いて戦い続けてきた。<br>強い魔力を持つ血筋のおかげか自然の声を聞くことができる。<br>意志が強く正義感に溢れているが独善的で原理主義な一面もあり、人によっては彼女の評価が大きく変わる。</p>
<h3>エンバース調査報告</h3>
<ul><li>花が好きだが友として見ている節があるため彼女の目の前で摘むのは避けた方がよい。</li><li>堅物に見られがちだが植物に囲まれてにこやかな表情を見せることがあるようだ。</li><li>科学技術を嫌う彼女が唯一携行する望遠鏡はアリア＝ディスに押し付けられた物らしい。</li></ul></section>
</section>
<section id="misuzu" class="detail cd" hidden>
<a class="kansho" href="images/misuzu.webp" target="_blank" rel="noopener"><img src="images/misuzu.webp" alt="鵤美鈴のキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>鵤美鈴</h2><div class="chips"><span class="chip el" data-e="雷">雷属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#歩兵ブレイカー</span><span class="chip tg">#範囲攻撃</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>イカズチ</h3>
<p>扇形の範囲内の敵（最大5部隊）に雷属性ダメージを与え、さらに一定時間敵の行軍速度を下げます。</p>
<dl class="stats"><dt>威力</dt><dd>1044</dd><dt>敵の行軍速度</dt><dd>−31.5%（4秒）</dd></dl>
<p>対象部隊数に応じて威力が減衰します（2/3/4/5部隊で85%/70%/55%/45%）。範囲内にいれば、自分の他部隊と敵対中の敵部隊も攻撃対象の候補になり、自分に近い順に対象となります。</p></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>雷轟電撃</h3>
<p>轟く雷電の一撃で、扇形の範囲内の敵に雷属性ダメージを与えます。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>1920</dd><dt>威力・増幅Lv.2</dt><dd>4800</dd><dt>威力・増幅Lv.3</dt><dd>8640</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>七転び八起き</h3>
<p>弓兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+58.8%</dd><dt>弓兵行軍速度</dt><dd>+19.6%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>小さな一歩</h3>
<p>歩兵70%以上の部隊編成の敵に対する攻撃力が上がります。</p>
<dl class="stats"><dt>対歩兵攻撃力</dt><dd>+39.2%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>一所懸命</h3>
<p>施設防衛時の攻撃力が上がります。</p>
<dl class="stats"><dt>施設防衛時攻撃力</dt><dd>+98%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル30/33の画面ではⅠ〜Ⅴがすべて解放済み。このキャラのコアアビリティはⅤまでです）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>弓兵攻撃力</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+5.0%</td><td>+5,000</td></tr>
<tr><td>Ⅱ</td><td>+5.0%</td><td>+5,000</td></tr>
<tr><td>Ⅲ</td><td>+10.0%</td><td>+10,000</td></tr>
<tr><td>Ⅳ</td><td>+10.0%</td><td>+10,000</td></tr>
<tr><td>Ⅴ</td><td>+10.0%</td><td>+10,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅴ）</td><td>+40.0%</td><td>+40,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『天狗一族最後の希望』</h3>
<p>戦刃の世界スオウ出身の戦士。<br>天狗族の跡取り娘で小さいながらも<br>一族の期待を一身に背負っている。</p>
<dl class="stats prof"><dt>本名</dt><dd>鵤 美鈴（いかるが めいりん）</dd><dt>出身世界</dt><dd>戦刃の世界スオウ</dd><dt>CV</dt><dd>釘宮理恵</dd><dt>イラスト</dt><dd>lack</dd><dt>身長</dt><dd>150cm</dd><dt>誕生日</dt><dd>3月10日</dd><dt>好きな物</dt><dd>甘味、小動物</dd><dt>嫌いな物</dt><dd>細かい事、お小言モードの早雲</dd><dt>目的</dt><dd>天下統一をする</dd></dl>
<h3>元世界での動向</h3>
<p>生まれた時から強力な妖力を持ち彼女によって世界は統一されるだろうと一族の期待を受けながら育ってきた。<br>そのため凛々しい姿を見せようとするが本心はもっと遊びまわりたいと思っている。<br>期待から来る緊張感を紛らわすため我儘に振る舞っては世話係の早雲からお小言をくらうことになる。</p>
<h3>エンバース調査報告</h3>
<ul><li>時々甘味を食べ歩く姿を目撃されているが早雲に見つからないよう忍んでいるらしい。</li><li>動物好きだが触り方が荒いのでよく猫などに逃げられているようだ。</li><li>難解な言葉を使おうとすることがあるが、意味はほとんどわかっていないらしい。</li></ul></section>
</section>
<section id="soun" class="detail cd" hidden>
<a class="kansho" href="images/soun.webp" target="_blank" rel="noopener"><img src="images/soun.webp" alt="葉早雲のキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>葉早雲</h2><div class="chips"><span class="chip el" data-e="風">風属性</span><span class="chip">弓兵</span><span class="chip tg">#超獣キラー</span><span class="chip tg">#超獣コレクター</span><span class="chip tg">#成長促進</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>カザキリ</h3>
<p>単体に風属性ダメージを与えます。</p>
<dl class="stats"><dt>威力</dt><dd>1120</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>奥義宵烏</h3>
<p>烏天狗秘伝の舞で、自分と発動時に範囲内にいる味方の行軍速度を一定時間上げます。</p>
<dl class="stats"><dt>行軍速度・増幅Lv.1</dt><dd>+11.2%（10秒）</dd><dt>行軍速度・増幅Lv.2</dt><dd>+22.4%（15秒）</dd><dt>行軍速度・増幅Lv.3</dt><dd>+33.6%（20秒）</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>柔よく剛を制す</h3>
<p>超獣に対する攻撃力が上がります。</p>
<dl class="stats"><dt>対超獣攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>初心忘るべからず</h3>
<p>魔獣から得られる経験値が上がります。</p>
<dl class="stats"><dt>対魔獣獲得経験値</dt><dd>+52.5%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>亀の甲より年の功</h3>
<p>超獣から得られる素材の獲得量が増える確率が上がります。</p>
<dl class="stats"><dt>対超獣素材倍化率</dt><dd>+52.5%</dd></dl>
<p>倍化率の仕組み：100%ごとに最低獲得量の倍率が1増え、端数分の確率でさらに増える抽選があります。</p>
<ul>
<li>100%未満：抽選で獲得量2倍</li>
<li>101%以上：最低獲得量2倍、抽選で獲得量3倍</li>
</ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル30/33の画面ではⅠ〜Ⅴがすべて解放済み。このキャラのコアアビリティはⅤまでです）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>弓兵行軍速度</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+1.0%</td><td>+2,500</td></tr>
<tr><td>Ⅱ</td><td>+1.0%</td><td>+2,500</td></tr>
<tr><td>Ⅲ</td><td>+2.0%</td><td>+5,000</td></tr>
<tr><td>Ⅳ</td><td>+2.0%</td><td>+5,000</td></tr>
<tr><td>Ⅴ</td><td>+2.0%</td><td>+5,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅴ）</td><td>+8.0%</td><td>+20,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『いぶし銀の剣舞』</h3>
<p>戦刃の世界スオウ出身の戦士。<br>天狗族の老紳士で美鈴の執事。<br>かつては凄腕の剣士であった。</p>
<dl class="stats prof"><dt>本名</dt><dd>葉 早雲（よう そううん）</dd><dt>出身世界</dt><dd>戦刃の世界スオウ</dd><dt>CV</dt><dd>大塚芳忠</dd><dt>イラスト</dt><dd>西木あれく</dd><dt>身長</dt><dd>190cm</dd><dt>誕生日</dt><dd>11月14日</dd><dt>好きな物</dt><dd>美人、美酒、噂話</dd><dt>嫌いな物</dt><dd>肉体労働、駄々をこねる主</dd><dt>目的</dt><dd>役目を終えて楽隠居する</dd></dl>
<h3>元世界での動向</h3>
<p>熟練の剣士でありその経験からあらゆる場面で活躍できる存在。<br>前線から退いて美鈴のお目付け役となってからも時折戦場に出てはその抜群の戦闘センスを見せつけていた。<br>普段は飄々とした態度であまり自分の腹の底を見せることはない。</p>
<h3>エンバース調査報告</h3>
<ul><li>紳士的ではあるが自分の欲に忠実で酒や美人には目がないらしい。</li><li>なんだかんだ言いつつ美鈴のことは我が子のように可愛がっている節がある。</li><li>彼が入れるお茶はお店で飲むよりも美味しいらしい。</li></ul></section>
</section>
<section id="akatsuki" class="detail cd" hidden>
<a class="kansho" href="images/akatsuki.webp" target="_blank" rel="noopener"><img src="images/akatsuki.webp" alt="朱天暁のキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>朱天暁</h2><div class="chips"><span class="chip el" data-e="火">火属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#騎兵ブレイカー</span><span class="chip tg">#範囲攻撃</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>気炎万丈</h3>
<p>扇形の範囲内の敵（最大5部隊）に火属性ダメージを与え、さらに一定時間敵の行軍速度を下げます。</p>
<dl class="stats"><dt>威力</dt><dd>1044</dd><dt>敵の行軍速度</dt><dd>−31.5%（4秒）</dd></dl>
<p>対象部隊数に応じて威力が減衰します（2/3/4/5部隊で85%/70%/55%/45%）。範囲内にいれば、自分の他部隊と敵対中の敵部隊も攻撃対象の候補になり、自分に近い順に対象となります。</p></section>
<section class="card"><p class="sub">アクティブスキル・Lv.5</p>
<h3>金剛発破</h3>
<p>勝利にかける熱き闘志で、自分と発動時に範囲内にいる味方の与ダメージを一定時間上げます。</p>
<dl class="stats"><dt>与ダメージ・増幅Lv.1</dt><dd>+8%（15秒）</dd><dt>与ダメージ・増幅Lv.2</dt><dd>+16%（15秒）</dd><dt>与ダメージ・増幅Lv.3</dt><dd>+24%（15秒）</dd></dl>
<p>自分の与ダメージ増加と相手の被ダメージ増加は累積し、上限は200%です。</p></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>驚天動地</h3>
<p>歩兵部隊の攻撃力と行軍速度が上がります。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+58.8%</dd><dt>歩兵行軍速度</dt><dd>+19.6%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>力戦奮闘</h3>
<p>騎兵70%以上の部隊編成の敵に対する攻撃力が上がります。</p>
<dl class="stats"><dt>対騎兵攻撃力</dt><dd>+39.2%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>勇猛果敢</h3>
<p>攻撃時に10%の確率で通常攻撃の攻撃力が上がります。</p>
<dl class="stats"><dt>通常攻撃時攻撃力</dt><dd>+735%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル33/33の画面。このキャラのコアアビリティはⅤまでです）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>歩兵攻撃力</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+5.0%</td><td>+5,000</td></tr>
<tr><td>Ⅱ</td><td>+5.0%</td><td>+5,000</td></tr>
<tr><td>Ⅲ</td><td>+10.0%</td><td>+10,000</td></tr>
<tr><td>Ⅳ</td><td>+10.0%</td><td>+10,000</td></tr>
<tr><td>Ⅴ</td><td>+10.0%</td><td>+10,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅴ）</td><td>+40.0%</td><td>+40,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『剛腕を誇る若き赤鬼』</h3>
<p>戦刃の世界スオウ出身の戦士。<br>鬼族の族長で一人前の戦士となるため<br>幼少期から養育されていた。</p>
<dl class="stats prof"><dt>本名</dt><dd>朱天 暁（しゅてん ぎょう）</dd><dt>出身世界</dt><dd>戦刃の世界スオウ</dd><dt>CV</dt><dd>山下大輝</dd><dt>イラスト</dt><dd>ぐる</dd><dt>身長</dt><dd>174cm</dd><dt>誕生日</dt><dd>4月1日</dd><dt>好きな物</dt><dd>修行、馬での遠乗り</dd><dt>嫌いな物</dt><dd>負けること、嘘</dd><dt>目的</dt><dd>最強の戦士になる</dd></dl>
<h3>元世界での動向</h3>
<p>鬼族の将来を背負うものとして幼少期から同族の紫津乃のもとに預けられ一人前の戦士となるよう養育された。<br>本人もそれを己の存在意義として認め熱心に修行に励んでいた。<br>真に強気者として腕力に頼らず話し合いで物事を解決しようと努力するが負けず嫌いな性格のせいですぐに手が出る。</p>
<h3>エンバース調査報告</h3>
<ul><li>子供扱いされると烈火のごとく怒るらしく扱いに困っている者もいるとのこと。</li><li>生まれながらに傑出した腕力を持つとされ彼の金棒は力自慢の兵士にも持てないほどらしい。</li><li>今でも紫津乃には頭が上がらず、一緒にいるとまさに子供のようだという。</li></ul></section>
</section>
<section id="timothy" class="detail cd" hidden>
<a class="kansho" href="images/timothy.webp" target="_blank" rel="noopener"><img src="images/timothy.webp" alt="月歌いのチモシーのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>月歌いのチモシー</h2><div class="chips"><span class="chip el" data-e="風">風属性</span><span class="chip">歩兵</span><span class="chip tg">#資源地ガーダー</span><span class="chip tg">#木材ピッカー</span><span class="chip tg">#資源ハーベスター</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです（アクティブスキルのみ画面時点のLv.2）。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>ドリーミーパフューム</h3>
<p>風属性のダメージを与えます。対象は単体です。</p>
<dl class="stats"><dt>威力</dt><dd>1260</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.2</p>
<h3>スプリングブリーズ</h3>
<p>やわらかい春の息吹で自分や味方の軽傷兵士を回復し続ける領域を一定時間発生させます。発動時に範囲内のスタン効果も解除します。</p>
<dl class="stats"><dt>回復割合・増幅Lv.1</dt><dd>0.72%（10秒）</dd><dt>回復割合・増幅Lv.2</dt><dd>1.44%（10秒）</dd><dt>回復割合・増幅Lv.3</dt><dd>2.4%（10秒）</dd></dl>
<p>対象は範囲（円形）。回復量は出撃時の部隊兵士数に対する割合です。</p></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>サービスしちゃいます</h3>
<p>木材の採集速度が大きく上昇し、食料・金属・エーテルの採集速度も上昇します。</p>
<dl class="stats"><dt>食料採集速度</dt><dd>+17.5%</dd><dt>木材採集速度</dt><dd>+35%</dd><dt>金属採集速度</dt><dd>+17.5%</dd><dt>エーテル採集速度</dt><dd>+17.5%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>かわいがってね</h3>
<p>運搬量とすべての資源の採集量がアップします。</p>
<dl class="stats"><dt>運搬量</dt><dd>+98%</dd><dt>採集量</dt><dd>+19.6%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>ひとりにしないで…</h3>
<p>資源採集中の攻撃力がアップします。</p>
<dl class="stats"><dt>資源地防衛時攻撃力</dt><dd>+245%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル30/33の画面。このキャラのコアアビリティはⅤまでです）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>採集量</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+2.0%</td><td>+5,000</td></tr>
<tr><td>Ⅱ</td><td>+2.0%</td><td>+5,000</td></tr>
<tr><td>Ⅲ</td><td>+4.0%</td><td>+10,000</td></tr>
<tr><td>Ⅳ</td><td>+4.0%</td><td>+10,000</td></tr>
<tr><td>Ⅴ</td><td>+4.0%</td><td>+10,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅴ）</td><td>+16.0%</td><td>+40,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『ふわふわは世界を救う』</h3>
<p>獣爛の世界ガルガバル出身のホステス。<br>ふんわりとした雰囲気のうさぎの獣人。<br>『スプリング・ラビット』の実質的な店主。</p>
<dl class="stats prof"><dt>本名</dt><dd>月歌い（つきうたい）のチモシー</dd><dt>出身世界</dt><dd>獣爛の世界ガルガバル</dd><dt>CV</dt><dd>水瀬いのり</dd><dt>身長</dt><dd>160cm</dd><dt>誕生日</dt><dd>10月11日</dd><dt>好きな物</dt><dd>優しい人、ニャマ、甘いもの</dd><dt>嫌いな物</dt><dd>寂しい時間、辛いもの</dd><dt>目的</dt><dd>世の中をもっとふわふわさせる</dd></dl>
<h3>元世界での動向</h3>
<p>『スプリング・ラビット』のナンバーワンホステスでふんわり癒し系な接客を得意としている。<br>一見頼りなさそうに見えるが実際は堅実な手腕を持った女性。<br>誰に対しても愛情を振りまいているがその本心は誰にもわからない。</p>
<h3>エンバース調査報告</h3>
<ul><li>普段は温厚な彼女だがマナー違反をした人に静かに怒る姿を目撃されている。</li><li>ニャマを甘やかし過ぎている節があり彼女が調子に乗る一因とも言われている。</li><li>蒼牛亭とは店が隣同士だったらしくヴァルト達とは色々因縁があるらしい。</li></ul></section>
</section>
<section id="nyama" class="detail cd" hidden>
<a class="kansho" href="images/nyama.webp" target="_blank" rel="noopener"><img src="images/nyama.webp" alt="爪撫でのニャマのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>爪撫でのニャマ</h2><div class="chips"><span class="chip el" data-e="雷">雷属性</span><span class="chip">歩兵</span><span class="chip tg">#不浄キラー</span><span class="chip tg">#不浄コレクター</span><span class="chip tg">#成長促進</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです（アクティブスキルのみ画面時点のLv.2）。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>ギッタギタにゃ！</h3>
<p>雷属性のダメージを与えます。対象は単体です。</p>
<dl class="stats"><dt>威力</dt><dd>1120</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.2</p>
<h3>一発逆転にゃ！</h3>
<p>一か八かの大博打攻勢で範囲内の敵に雷属性のダメージを与えます。対象は範囲（円形）です。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>1400</dd><dt>威力・増幅Lv.2</dt><dd>3500</dd><dt>威力・増幅Lv.3</dt><dd>6300</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>オールイン</h3>
<p>魔獣から得られる経験値がアップします。</p>
<dl class="stats"><dt>対魔獣獲得経験値</dt><dd>+52.5%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>ブラフ</h3>
<p>不浄に対する攻撃力がアップします。</p>
<dl class="stats"><dt>対不浄攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>ジャックポット</h3>
<p>不浄から得られる素材の獲得量が増加する確率がアップします。</p>
<dl class="stats"><dt>対不浄素材倍化率</dt><dd>+52.5%</dd></dl>
<p>倍化率100%ごとに最低獲得量の倍率が+1ずつされ、端数の確率でさらに獲得量増加の抽選をします。</p>
<ul><li>倍化率100%未満時：抽選で獲得量2倍</li><li>倍化率101%以上時：最低獲得量2倍、抽選で獲得量3倍</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル30/33の画面。このキャラのコアアビリティはⅤまでです）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>対魔獣攻撃力</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+2.5%</td><td>+2,500</td></tr>
<tr><td>Ⅱ</td><td>+2.5%</td><td>+2,500</td></tr>
<tr><td>Ⅲ</td><td>+5.0%</td><td>+5,000</td></tr>
<tr><td>Ⅳ</td><td>+5.0%</td><td>+5,000</td></tr>
<tr><td>Ⅴ</td><td>+5.0%</td><td>+5,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅴ）</td><td>+20.0%</td><td>+20,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『いちかばちかにゃ』</h3>
<p>獣爛の世界ガルガバル出身の遊び人。<br>甘え上手なチーターの獣人で<br>『スプリング・ラビット』の<br>ホステスをしていた。</p>
<dl class="stats prof"><dt>本名</dt><dd>爪撫で（つめなで）のニャマ</dd><dt>出身世界</dt><dd>獣爛の世界ガルガバル</dd><dt>CV</dt><dd>諏訪彩花</dd><dt>イラスト</dt><dd>円居雄一郎</dd><dt>身長</dt><dd>150cm</dd><dt>誕生日</dt><dd>4月8日</dd><dt>好きな物</dt><dd>ギャンブル、優しい人</dd><dt>嫌いな物</dt><dd>暗い雰囲気</dd><dt>目的</dt><dd>ギャンブルで大勝利する</dd></dl>
<h3>元世界での動向</h3>
<p>極度のギャンブル好きで多くのトラブルを抱えてしまう。<br>遊ぶ金欲しさに『スプリング・ラビット』で働くが持ち前の甘え気質から看板娘へと昇り詰めた。<br>自分の容姿に絶対的な自信があり何か事件があるたびに色仕掛けで解決しようとする。</p>
<h3>エンバース調査報告</h3>
<ul><li>強敵を相手にした際、味方の敗北にエーテルを賭けてひんしゅくを買ったらしい。</li><li>キラキラしたものには目がなくなんでも自分の物にしたがるらしい。</li><li>どんなに忙しくても爪の手入れだけは絶対に欠かさないようだ。</li></ul></section>
</section>
<section id="kara" class="detail cd" hidden>
<a class="kansho" href="images/kara.webp" target="_blank" rel="noopener"><img src="images/kara.webp" alt="カーラのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>カーラ</h2><div class="chips"><span class="chip el" data-e="火">火属性</span><span class="chip">騎兵</span><span class="chip tg">#妖魔キラー</span><span class="chip tg">#妖魔コレクター</span><span class="chip tg">#成長促進</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです（アクティブスキルのみ画面時点のLv.2）。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>ブラッドイーグル</h3>
<p>火属性のダメージを与えます。対象は単体です。</p>
<dl class="stats"><dt>威力</dt><dd>1120</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.2</p>
<h3>ミズガルズの戦火</h3>
<p>戦場を焦土と化すほどの怒りで範囲内の敵に火属性のダメージを与えます。対象は範囲（円形）です。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>1400</dd><dt>威力・増幅Lv.2</dt><dd>3500</dd><dt>威力・増幅Lv.3</dt><dd>6300</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>渇望の鎧</h3>
<p>魔獣から得られる経験値がアップします。</p>
<dl class="stats"><dt>対魔獣獲得経験値</dt><dd>+52.5%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>暴虐の斧</h3>
<p>妖魔に対する攻撃力がアップします。</p>
<dl class="stats"><dt>対妖魔攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>怒りの翼</h3>
<p>妖魔から得られる素材の獲得量が増加する確率がアップします。</p>
<dl class="stats"><dt>対妖魔素材倍化率</dt><dd>+52.5%</dd></dl>
<p>倍化率100%ごとに最低獲得量の倍率が+1ずつされ、端数の確率でさらに獲得量増加の抽選をします。</p>
<ul><li>倍化率100%未満時：抽選で獲得量2倍</li><li>倍化率101%以上時：最低獲得量2倍、抽選で獲得量3倍</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル30/33の画面。このキャラのコアアビリティはⅤまでです）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>騎兵行軍速度</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+1.0%</td><td>+2,500</td></tr>
<tr><td>Ⅱ</td><td>+1.0%</td><td>+2,500</td></tr>
<tr><td>Ⅲ</td><td>+2.0%</td><td>+5,000</td></tr>
<tr><td>Ⅳ</td><td>+2.0%</td><td>+5,000</td></tr>
<tr><td>Ⅴ</td><td>+2.0%</td><td>+5,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅴ）</td><td>+8.0%</td><td>+20,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『燃えたぎる怒りの翼』</h3>
<p>氷壁の世界イルドリム出身の戦士。<br>幼い頃から戦闘人形として戦わされ続け<br>戦い以外に自身の存在意義を見出せない<br>少女。</p>
<dl class="stats prof"><dt>本名</dt><dd>カーラ</dd><dt>出身世界</dt><dd>氷壁の世界イルドリム</dd><dt>CV</dt><dd>小清水亜美</dd><dt>イラスト</dt><dd>SQEX</dd><dt>身長</dt><dd>163cm</dd><dt>誕生日</dt><dd>4月4日</dd><dt>好きな物</dt><dd>暖炉、気にかけてくれる人</dd><dt>嫌いな物</dt><dd>無益な戦い、存在意義を脅かす者</dd><dt>目的</dt><dd>人々に自分という存在を認めさせる</dd></dl>
<h3>元世界での動向</h3>
<p>幼少期から戦闘以外で認められたことがなく戦い以外に自分の存在をアピールする方法を知らない。<br>そのため戦場では相手をいたぶるような戦い方をして周りから恐れられていた。<br>強気に見えて内面はナイーブで、本心では戦闘を好んでいない。</p>
<h3>エンバース調査報告</h3>
<ul><li>褒められたいが自画自賛は嫌なのでいつも他人に言わせる方法を考えている。</li><li>困ったことがあると無意識に羽を触ってしまうらしい。</li><li>自分より目立っている相手はライバルとしてチェックしている。</li></ul></section>
</section>
<section id="eir" class="detail cd" hidden>
<a class="kansho" href="images/eir.webp" target="_blank" rel="noopener"><img src="images/eir.webp" alt="エイルのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>エイル</h2><div class="chips"><span class="chip el" data-e="水">水属性</span><span class="chip">歩兵</span><span class="chip tg">#機甲キラー</span><span class="chip tg">#食料ピッカー</span><span class="chip tg">#機甲コレクター</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです（アクティブスキルのみ画面時点のLv.2）。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>ウルズの泉</h3>
<p>水属性のダメージを与えます。対象は単体です。</p>
<dl class="stats"><dt>威力</dt><dd>1120</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.2</p>
<h3>アスガルズの慈悲</h3>
<p>癒しの泉の秘術で自分や味方の軽傷兵士を回復し続ける領域を一定時間発生させます。発動時に範囲内のスタン効果も解除します。</p>
<dl class="stats"><dt>回復割合・増幅Lv.1</dt><dd>0.63%（10秒）</dd><dt>回復割合・増幅Lv.2</dt><dd>1.26%（10秒）</dd><dt>回復割合・増幅Lv.3</dt><dd>2.1%（10秒）</dd></dl>
<p>対象は範囲（円形）。回復量は出撃時の部隊兵士数に対する割合です。</p></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>仲間への献身</h3>
<p>食料採集速度が大きく上昇し、木材・金属・エーテルの採集速度も上昇します。</p>
<dl class="stats"><dt>食料採集速度</dt><dd>+28%</dd><dt>木材採集速度</dt><dd>+14%</dd><dt>金属採集速度</dt><dd>+14%</dd><dt>エーテル採集速度</dt><dd>+14%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>翼にかけた誓い</h3>
<p>機甲に対する攻撃力がアップします。</p>
<dl class="stats"><dt>対機甲攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>癒し手の矜持</h3>
<p>機甲から得られる素材の獲得量が増加する確率がアップします。</p>
<dl class="stats"><dt>対機甲素材倍化率</dt><dd>+52.5%</dd></dl>
<p>倍化率100%ごとに最低獲得量の倍率が+1ずつされ、端数の確率でさらに獲得量増加の抽選をします。</p>
<ul><li>倍化率100%未満時：抽選で獲得量2倍</li><li>倍化率101%以上時：最低獲得量2倍、抽選で獲得量3倍</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル30/33の画面。このキャラのコアアビリティはⅤまでです）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>研究資源効率</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+0.5%</td><td>+2,500</td></tr>
<tr><td>Ⅱ</td><td>+0.5%</td><td>+2,500</td></tr>
<tr><td>Ⅲ</td><td>+1.0%</td><td>+5,000</td></tr>
<tr><td>Ⅳ</td><td>+1.0%</td><td>+5,000</td></tr>
<tr><td>Ⅴ</td><td>+1.0%</td><td>+5,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅴ）</td><td>+4.0%</td><td>+20,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『戦場に舞う有翼の癒し手』</h3>
<p>氷壁の世界イルドリム出身の戦士。<br>仲間思いで同族を何よりも大切にしている。<br>戦闘だけでなく癒すことも得意とする。</p>
<dl class="stats prof"><dt>本名</dt><dd>エイル</dd><dt>出身世界</dt><dd>氷壁の世界イルドリム</dd><dt>CV</dt><dd>甲斐田裕子</dd><dt>イラスト</dt><dd>島</dd><dt>身長</dt><dd>166cm</dd><dt>誕生日</dt><dd>6月29日</dd><dt>好きな物</dt><dd>ヴァルキリー、きのこ</dd><dt>嫌いな物</dt><dd>仲間に害をなすもの、世間話</dd><dt>目的</dt><dd>ヴァルキリーの世界を作る</dd></dl>
<h3>元世界での動向</h3>
<p>癒し手の能力を持ち前線で戦いつつ治療を行うことができる貴重な存在。<br>ヴァルキリーの仲間を何よりも大切にし常に虐げられて生きてきたことに強い怒りを持っている。<br>一見社交的だが警戒心が強く仲間と認めるまでは心を開かない。</p>
<h3>エンバース調査報告</h3>
<ul><li>世間話が長引いているときは態度には出さないが目が笑っていないとか。</li><li>食料にも薬にも毒にもなるきのこを好み、自ら研究したりもしているようだ。</li><li>背中に羽がある美鈴や早雲に親近感を覚え少し興味があるらしい。</li></ul></section>
</section>
<section id="aisha" class="detail cd" hidden>
<a class="kansho" href="images/aisha.webp" target="_blank" rel="noopener"><img src="images/aisha.webp" alt="アイーシャのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>アイーシャ</h2><div class="chips"><span class="chip el" data-e="闇">闇属性</span><span class="chip">歩兵</span><span class="chip tg">#精霊キラー</span><span class="chip tg">#歩兵進軍リーダー</span><span class="chip tg">#精霊コレクター</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです（アクティブスキルのみ画面時点のLv.2）。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>デストルドー</h3>
<p>闇属性のダメージを与えます。対象は単体です。</p>
<dl class="stats"><dt>威力</dt><dd>1120</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.2</p>
<h3>サイレントエクスキューション</h3>
<p>忍び寄る暗殺の一撃で範囲内の敵に闇属性のダメージを与えます。対象は範囲（扇形）です。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>1680</dd><dt>威力・増幅Lv.2</dt><dd>4200</dd><dt>威力・増幅Lv.3</dt><dd>7560</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>無邪気な殺意</h3>
<p>精霊に対する攻撃力がアップします。</p>
<dl class="stats"><dt>対精霊攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>鼻歌交じり</h3>
<p>歩兵部隊の行軍速度がアップします。</p>
<dl class="stats"><dt>歩兵行軍速度</dt><dd>+35%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>絵本の世界</h3>
<p>精霊から得られる素材の獲得量が増加する確率がアップします。</p>
<dl class="stats"><dt>対精霊素材倍化率</dt><dd>+52.5%</dd></dl>
<p>倍化率100%ごとに最低獲得量の倍率が+1ずつされ、端数の確率でさらに獲得量増加の抽選をします。</p>
<ul><li>倍化率100%未満時：抽選で獲得量2倍</li><li>倍化率101%以上時：最低獲得量2倍、抽選で獲得量3倍</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル30/33の画面。このキャラのコアアビリティはⅤまでです）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>歩兵行軍速度</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+1.0%</td><td>+2,500</td></tr>
<tr><td>Ⅱ</td><td>+1.0%</td><td>+2,500</td></tr>
<tr><td>Ⅲ</td><td>+2.0%</td><td>+5,000</td></tr>
<tr><td>Ⅳ</td><td>+2.0%</td><td>+5,000</td></tr>
<tr><td>Ⅴ</td><td>+2.0%</td><td>+5,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅴ）</td><td>+8.0%</td><td>+20,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『夢見心地の幼き執行人』</h3>
<p>黄金の世界ズィーヤード出身の傭兵。<br>幼く無邪気な傭兵団の若きエース。<br>自由奔放かと思いきや内面は大人っぽい。</p>
<dl class="stats prof"><dt>本名</dt><dd>アイーシャ</dd><dt>出身世界</dt><dd>黄金の世界ズィーヤード</dd><dt>CV</dt><dd>伊藤美来</dd><dt>イラスト</dt><dd>れんた</dd><dt>身長</dt><dd>132cm</dd><dt>誕生日</dt><dd>7月26日</dd><dt>好きな物</dt><dd>鼻歌、頭を撫でられる事、花</dd><dt>嫌いな物</dt><dd>苦いお茶、熱いお茶</dd><dt>目的</dt><dd>おとぎ話の世界に住む</dd></dl>
<h3>元世界での動向</h3>
<p>幼少期にカリームの傭兵団に保護されそこで恐ろしいほどの才覚を見せる。<br>暗殺に関しては一切の抵抗を見せず鼻歌を歌いながら自由気ままに手を下す。<br>無邪気かと思いきや時折ここではないどこかを見るように世界を傍観する。<br>絵本好きで物語の中の世界と現実を混同しているような節がある。</p>
<h3>エンバース調査報告</h3>
<ul><li>極度な猫舌でホットココアに山盛りの氷を入れている姿が目撃されてる。</li><li>ダリューシュのことは意外と好いているが”あんさつ”リストには残ったままらしい。</li><li>書庫に絵本をもっと増やすよう管理人のユーバーを脅した疑惑がある。</li></ul></section>
</section>
<section id="shirin" class="detail cd" hidden>
<a class="kansho" href="images/shirin.webp" target="_blank" rel="noopener"><img src="images/shirin.webp" alt="シーリーンのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>シーリーン</h2><div class="chips"><span class="chip el" data-e="土">土属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#俊足</span><span class="chip tg">#範囲攻撃</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです（アクティブスキルのみ画面時点のLv.2）。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>ウィップクラッシュ</h3>
<p>扇形の範囲内の敵（最大5部隊）に土属性ダメージを与え、さらに一定時間敵の行軍速度を下げます。</p>
<dl class="stats"><dt>威力</dt><dd>1044</dd><dt>敵の行軍速度</dt><dd>−31.5%（4秒）</dd></dl>
<p>対象部隊数に応じて威力が減衰します（2/3/4/5部隊で85%/70%/55%/45%）。範囲内にいれば、自分の他部隊と敵対中の敵部隊も攻撃対象の候補になり、自分に近い順に対象となります。</p></section>
<section class="card"><p class="sub">アクティブスキル・Lv.2</p>
<h3>跪きなさい！</h3>
<p>高圧的な猛攻で範囲内の敵に土属性のダメージを与えます。対象は範囲（扇形）です。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>1920</dd><dt>威力・増幅Lv.2</dt><dd>4800</dd><dt>威力・増幅Lv.3</dt><dd>8640</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>金と権力</h3>
<p>騎兵部隊の攻撃力と行軍速度がアップします。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+58.8%</dd><dt>騎兵行軍速度</dt><dd>+19.6%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>支配と使役</h3>
<p>弓兵70%以上の部隊編成の敵に対する攻撃力がアップします。</p>
<dl class="stats"><dt>対弓兵攻撃力</dt><dd>+39.2%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>アメとムチ</h3>
<p>拠点から出撃後一定時間、行軍速度がアップします。</p>
<dl class="stats"><dt>行軍速度</dt><dd>+98%（10秒）</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル30/33の画面。このキャラのコアアビリティはⅤまでです）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>騎兵攻撃力</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+5.0%</td><td>+5,000</td></tr>
<tr><td>Ⅱ</td><td>+5.0%</td><td>+5,000</td></tr>
<tr><td>Ⅲ</td><td>+10.0%</td><td>+10,000</td></tr>
<tr><td>Ⅳ</td><td>+10.0%</td><td>+10,000</td></tr>
<tr><td>Ⅴ</td><td>+10.0%</td><td>+10,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅴ）</td><td>+40.0%</td><td>+40,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『地獄の沙汰も金次第』</h3>
<p>黄金の世界ズィーヤード出身の<br>傭兵ギルドを束ねる実力者。<br>人を自分の思うがまま動かすことに<br>喜びを見出すサディスティックな美女。</p>
<dl class="stats prof"><dt>本名</dt><dd>シーリーン・アザイヤート</dd><dt>出身世界</dt><dd>黄金の世界ズィーヤード</dd><dt>CV</dt><dd>堀江由衣</dd><dt>イラスト</dt><dd>cuboon</dd><dt>身長</dt><dd>175cm</dd><dt>誕生日</dt><dd>2月18日</dd><dt>好きな物</dt><dd>お金を使う事、果物酒</dd><dt>嫌いな物</dt><dd>ちまちました事、味の薄い料理</dd><dt>目的</dt><dd>世の中を金で支配する</dd></dl>
<h3>元世界での動向</h3>
<p>莫大な大金をつぎ込んでより大きな利益を生み出すという巨大なサイクルを作ることを好む。<br>そのためか利益を出してくれる人間を即座に見抜く人物眼を持ち優れた人間は必ず手中に収めようとする。<br>自分に使われることは相手にとっても至上の喜びだろうという自信がある。</p>
<h3>エンバース調査報告</h3>
<ul><li>味の濃い料理が好きで、気に入ったものはコースの途中でも再注文するらしい。</li><li>彼女に気に入られたが最後骨の髄まで利用されると言われている。</li><li>苛烈な性格だがアメとムチを使い分けており意外とトラブルを起こした話は聞かない。</li></ul></section>
</section>
<section id="karim" class="detail cd" hidden>
<a class="kansho" href="images/karim.webp" target="_blank" rel="noopener"><img src="images/karim.webp" alt="カリームのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>カリーム</h2><div class="chips"><span class="chip el" data-e="水">水属性</span><span class="chip">騎兵</span><span class="chip tg">#魔獣キラー</span><span class="chip tg">#機甲キラー</span><span class="chip tg">#機甲コレクター</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです（アクティブスキルのみ画面時点のLv.3）。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・Lv.7</p>
<h3>ヴォルテックス</h3>
<p>水属性のダメージを与えます。対象は単体です。</p>
<dl class="stats"><dt>威力</dt><dd>1260</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・Lv.3</p>
<h3>ブルータルランページ！</h3>
<p>歴戦の技巧で隙を突き範囲内の敵に水属性のダメージを与えます。対象は範囲（長方形）です。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2240</dd><dt>威力・増幅Lv.2</dt><dd>5600</dd><dt>威力・増幅Lv.3</dt><dd>10080</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・Lv.7</p>
<h3>熟練の傭兵</h3>
<p>魔獣に対する攻撃力がアップします。</p>
<dl class="stats"><dt>対魔獣攻撃力</dt><dd>+78.4%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・Lv.7</p>
<h3>秘めた闘志</h3>
<p>機甲に対する攻撃力がアップします。</p>
<dl class="stats"><dt>対機甲攻撃力</dt><dd>+147%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・Lv.7</p>
<h3>平民の意地</h3>
<p>機甲から得られる素材の獲得量が増加する確率がアップします。</p>
<dl class="stats"><dt>対機甲素材倍化率</dt><dd>+73.5%</dd></dl>
<p>倍化率100%ごとに最低獲得量の倍率が+1ずつされ、端数の確率でさらに獲得量増加の抽選をします。</p>
<ul><li>倍化率100%未満時：抽選で獲得量2倍</li><li>倍化率101%以上時：最低獲得量2倍、抽選で獲得量3倍</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（合計スキルレベル31/33の画面。このキャラのコアアビリティはⅤまでです）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>攻撃力</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+2.5%</td><td>+5,000</td></tr>
<tr><td>Ⅱ</td><td>+2.5%</td><td>+5,000</td></tr>
<tr><td>Ⅲ</td><td>+5.0%</td><td>+10,000</td></tr>
<tr><td>Ⅳ</td><td>+5.0%</td><td>+10,000</td></tr>
<tr><td>Ⅴ</td><td>+5.0%</td><td>+10,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅴ）</td><td>+20.0%</td><td>+40,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『吹き荒れる砂漠の熱風』</h3>
<p>黄金の世界ズィーヤード出身の傭兵。<br>傭兵団を纏める剛腕の団長。<br>貧民街の子どもを積極的に引き取っている。</p>
<dl class="stats prof"><dt>本名</dt><dd>カリーム・カーン</dd><dt>出身世界</dt><dd>黄金の世界ズィーヤード</dd><dt>CV</dt><dd>子安武人</dd><dt>イラスト</dt><dd>lack</dd><dt>身長</dt><dd>175cm</dd><dt>誕生日</dt><dd>12月23日</dd><dt>好きな物</dt><dd>子ども、肉</dd><dt>嫌いな物</dt><dd>貴族、黄金</dd><dt>目的</dt><dd>弱い者に生きる術を与える</dd></dl>
<h3>元世界での動向</h3>
<p>元々貧民街出身だが並々ならぬ努力と戦闘スキルで傭兵として伸し上がった。<br>子ども好きでよく孤児を引き取っては傭兵として自立できるように育成していた。<br>貴族から資金を得て働いていたが内心金にものを言わせる連中と嫌っていた。<br>豪胆に見えてかなりの慎重派で綿密に計画を立てなければ安心できない。</p>
<h3>エンバース調査報告</h3>
<ul><li>まだまだ現役だが加齢は感じているため、可能なら若い姿で召喚されたかったらしい。</li><li>孤児を引き取って育てていた経験から料理の腕は中々だという噂がある。</li><li>意外と涙もろいが泣いている姿は決して他人には見せないらしい。</li></ul></section>
</section>
<section id="shizunoflame" class="detail cd" hidden>
<a class="kansho" href="images/shizunoflame.webp" target="_blank" rel="noopener"><img src="images/shizunoflame.webp" alt="紫津乃［炎天］のキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>紫津乃［炎天］</h2><div class="chips"><span class="chip el" data-e="火">火属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#逆境昂揚</span><span class="chip tg">#範囲攻撃</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです（スキル詳細画面に表示される最大レベルの効果）。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・最大Lv.7</p>
<h3>納涼撃</h3>
<p>扇形の範囲内の敵（最大5部隊）に火属性ダメージを与え、さらに一定時間自分の被ダメージを軽減します。</p>
<dl class="stats"><dt>威力</dt><dd>1160</dd><dt>自分の被ダメージ</dt><dd>−14%（8秒）</dd></dl>
<p>対象部隊数に応じて威力が減衰します（2/3/4/5部隊で85%/70%/55%/45%）。範囲内にいれば、自分の他部隊と敵対中の敵部隊も攻撃対象の候補になり、自分に近い順に対象となります。自分の被ダメージ減少と相手の与ダメージ減少は累積し、累積時の下限は−75%です。</p></section>
<section class="card"><p class="sub">アクティブスキル・最大Lv.5</p>
<h3>夏宴爽爽</h3>
<p>夏の暑さを吹き飛ばす鬼の一撃で範囲内の敵に火属性のダメージを与えます。対象は範囲（長方形）です。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2800</dd><dt>威力・増幅Lv.2</dt><dd>7000</dd><dt>威力・増幅Lv.3</dt><dd>12600</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・最大Lv.7</p>
<h3>饗宴の鬼</h3>
<p>弓兵部隊の攻撃力と行軍速度がアップします。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・最大Lv.7</p>
<h3>夏の日の妬心</h3>
<p>2部隊以上の敵との戦闘時に攻撃力がアップします。</p>
<dl class="stats"><dt>攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・最大Lv.7</p>
<h3>花火と散りても</h3>
<p>部隊の兵士数が減ると攻撃力がアップします。</p>
<dl class="stats"><dt>15%減少するたびに攻撃力</dt><dd>+84%</dd></dl>
<p>部隊の兵士数が85%/70%/55%/40%/25%/10%以下の時に効果を発動し、最大で6回分重複します。部隊の回復や援軍の到着、防衛施設レベルアップで収容できる最大兵士数が変化した場合は、変化後の割合に応じて効果の発動数も増減します。施設防衛時は、援軍の兵士数に関わらず収容できる最大兵士数が最大値になります。</p></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（Ⅰ〜Ⅵを掲載。画面は合計スキルレベル9/33で、Ⅱ〜Ⅵは未解放の状態です）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>火属性リーダー攻撃力</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+12.5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+25.0%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+25.0%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+25.0%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅵ）</td><td>+112.5%</td><td>+110,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『夏を制覇する水着の鬼』</h3>
<p>戦刃の世界スオウ出身の剣士。<br>ウルファを手助けしたことで<br>自身も水着剣士となった。</p>
<dl class="stats prof"><dt>本名</dt><dd>吉備紫津乃（きびしづの）</dd><dt>出身世界</dt><dd>戦刃の世界スオウ</dd><dt>CV</dt><dd>遠藤綾</dd><dt>イラスト</dt><dd>SQEX（原画：コザキユースケ）</dd><dt>身長</dt><dd>185cm</dd><dt>誕生日</dt><dd>10月15日</dd><dt>好きな物</dt><dd>花、強い男、粋なもの</dd><dt>嫌いな物</dt><dd>無粋</dd><dt>目的</dt><dd>子どもたちに水泳を教える</dd></dl>
<h3>元世界での動向</h3>
<p>夏となれば盛り上がるのは水遊び。<br>子どもたちは連れ立って川や淵へ出かけ、遊びながら泳ぎを覚える。<br>けれど水遊びには災難も付き物。楽しいだけの遊びではなく、用心も必要だと教え込む必要があろう。<br>―そうやって厳しい教えを受けた里の子どもたちは、誰もが水の怖さを理解して泳げるようになった。<br>最強剣士の裏の顔。それは子どもたちを見守りながら泳ぎを教える水泳の名手だったのだ。</p>
<h3>エンバース調査報告</h3>
<ul><li>艦一番の水泳の名手。特に飛び込みからの加速が素晴らしい。勝負を挑んで勝てた者は誰もいないようだ。</li><li>泳ぎ方を教えているうちに、水泳教室が開催されるようになった。指導は厳しいが必ず泳げるようになると評判らしい。</li><li>プールサイドで真昼間からグラスを片手にくつろぐ姿がたびたび目撃されている。グラスの中身は水だという噂だが……？</li></ul></section>
</section>
<section id="xiaolei" class="detail cd" hidden>
<a class="kansho" href="images/xiaolei.webp" target="_blank" rel="noopener"><img src="images/xiaolei.webp" alt="小夜守のシャオレイのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>小夜守のシャオレイ</h2><div class="chips"><span class="chip el" data-e="水">水属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#カウンター</span><span class="chip tg">#範囲攻撃</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです（スキル詳細画面に表示される最大レベルの効果）。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・最大Lv.7</p>
<h3>バーズオブプレイ</h3>
<p>扇形の範囲内の敵（最大5部隊）に水属性ダメージを与え、さらに一定時間敵の与ダメージを低下させます。</p>
<dl class="stats"><dt>威力</dt><dd>1160</dd><dt>敵の与ダメージ</dt><dd>−14%（4秒）</dd></dl>
<p>対象部隊数に応じて威力が減衰します（2/3/4/5部隊で85%/70%/55%/45%）。範囲内にいれば、自分の他部隊と敵対中の敵部隊も攻撃対象の候補になり、自分に近い順に対象となります。自分の被ダメージ減少と相手の与ダメージ減少は累積し、累積時の下限は−75%です。</p></section>
<section class="card"><p class="sub">アクティブスキル・最大Lv.5</p>
<h3>夜の帳</h3>
<p>夜の狩人としての本領を発揮し、自分と発動時に範囲内にいる味方の被ダメージを一定時間軽減させます。対象は範囲（円形）です。</p>
<dl class="stats"><dt>被ダメージ・増幅Lv.1</dt><dd>−20%（15秒）</dd><dt>被ダメージ・増幅Lv.2</dt><dd>−40%（15秒）</dd><dt>被ダメージ・増幅Lv.3</dt><dd>−60%（15秒）</dd></dl>
<p>自分の被ダメージ減少と相手の与ダメージ減少は累積し、累積時の下限は−75%です。</p></section>
<section class="card"><p class="sub">トリガースキル1・最大Lv.7</p>
<h3>箱入り娘</h3>
<p>弓兵部隊の攻撃力と行軍速度がアップします。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・最大Lv.7</p>
<h3>冥龍会正伝</h3>
<p>リーダーが水属性の部隊の攻撃力がアップします。</p>
<dl class="stats"><dt>水属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・最大Lv.7</p>
<h3>宵闇の瞳</h3>
<p>反撃の攻撃力がアップします。</p>
<dl class="stats"><dt>反撃攻撃力</dt><dd>+140%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（Ⅰ〜Ⅵを掲載。画面は合計スキルレベル8/33で、Ⅱ〜Ⅵは未解放の状態です）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>水属性リーダー攻撃力</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+12.5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+25.0%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+25.0%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+25.0%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅵ）</td><td>+112.5%</td><td>+110,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『ときめく箱入りお嬢様』</h3>
<p>獣爛の世界ガルガバル出身の令嬢。<br>大物マフィアの娘でミミズクの獣人。<br>好奇心旺盛だが、世間一般の常識に疎い。</p>
<dl class="stats prof"><dt>本名</dt><dd>小夜守（さよもり）のシャオレイ</dd><dt>出身世界</dt><dd>獣爛の世界ガルガバル</dd><dt>CV</dt><dd>黒沢ともよ</dd><dt>イラスト</dt><dd>なかよし</dd><dt>身長</dt><dd>156cm</dd><dt>誕生日</dt><dd>10月27日</dd><dt>好きな物</dt><dd>珍しい物、ワクワクすること、ケーキ</dd><dt>嫌いな物</dt><dd>足のたくさんある虫、オバケ、裏切り</dd><dt>目的</dt><dd>父の組織を復興する</dd></dl>
<h3>元世界での動向</h3>
<p>生まれ育った南都が滅亡し、南都を牛耳る父の組織も壊滅したため、単独で大都へと逃れてきた。<br>屋敷の中で可愛がられて育ったせいで外の世界をほとんど知らず、様々なものに興味を引かれてしまう。<br>父の組織を復興して頭領になる野望を持っているが、コネも実力もなく実現には程遠い。それでも諦めず前進し続けるだけの明るさと根性は備えている。</p>
<h3>エンバース調査報告</h3>
<ul><li>ミミズク獣人の特性で夜に強く、夜目が非常に利く。その分、朝には若干弱い。</li><li>目に付いたものになんでも興味を示すが、特にキラキラしたものには目がなく、なんでも持ち帰ろうとする。</li><li>若くして亡くなった姉の遺髪を髪飾りとして付けている。優しくて賢かった姉がそばにいるようで元気をもらえるらしい。</li></ul></section>
</section>
<section id="fio" class="detail cd" hidden>
<a class="kansho" href="images/fio.webp" target="_blank" rel="noopener"><img src="images/fio.webp" alt="フィオのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>フィオ</h2><div class="chips"><span class="chip el" data-e="風">風属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#勇猛</span><span class="chip tg">#妖魔コレクター</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです（スキル詳細画面に表示される最大レベルの効果）。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・最大Lv.7</p>
<h3>負けないもん！</h3>
<p>風属性のダメージを与えます。妖魔に対しては与えるダメージ量が上昇します。対象は単体です。</p>
<dl class="stats"><dt>妖魔への威力</dt><dd>2100</dd><dt>妖魔以外への威力</dt><dd>1400</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・最大Lv.5</p>
<h3>とんでけーっ！</h3>
<p>渾身の力を込めた攻撃で範囲内の敵に風属性のダメージを与えます。妖魔に対しては与えるダメージ量が上昇します。対象は範囲（長方形）です。</p>
<dl class="stats"><dt>妖魔への威力・増幅Lv.1</dt><dd>3360</dd><dt>妖魔への威力・増幅Lv.2</dt><dd>8400</dd><dt>妖魔への威力・増幅Lv.3</dt><dd>15120</dd><dt>妖魔以外への威力・増幅Lv.1</dt><dd>2800</dd><dt>妖魔以外への威力・増幅Lv.2</dt><dd>7000</dd><dt>妖魔以外への威力・増幅Lv.3</dt><dd>12600</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・最大Lv.7</p>
<h3>ママの愛</h3>
<p>弓兵部隊の攻撃力と行軍速度がアップします。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・最大Lv.7</p>
<h3>怪物の約束</h3>
<p>攻撃時に15%の確率で通常攻撃の攻撃力がアップします。</p>
<dl class="stats"><dt>通常攻撃攻撃力</dt><dd>+1050%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・最大Lv.7</p>
<h3>『檻』の祈り</h3>
<p>魔獣に対する攻撃力と、魔獣と妖魔から得られる素材の獲得量が増加する確率がアップします。</p>
<dl class="stats"><dt>対魔獣攻撃力</dt><dd>+84%</dd><dt>対魔獣素材倍化率</dt><dd>+42%</dd><dt>対妖魔素材倍化率</dt><dd>+42%</dd></dl>
<p>倍化率100%ごとに最低獲得量の倍率が+1ずつされ、端数の確率でさらに獲得量増加の抽選をします。</p>
<ul><li>倍化率100%未満時：抽選で獲得量2倍</li><li>倍化率101%以上時：最低獲得量2倍、抽選で獲得量3倍</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（Ⅰ〜Ⅵを掲載。画面は合計スキルレベル7/33で、Ⅱ〜Ⅵは未解放の状態です）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>対妖魔<br>素材倍化率</th><th>対妖魔<br>メモリ倍化率</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+3.0%</td><td>+3.0%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+3.0%</td><td>+3.0%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+3.0%</td><td>+3.0%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+6.0%</td><td>+6.0%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+6.0%</td><td>+6.0%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+6.0%</td><td>+6.0%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅵ）</td><td>+27.0%</td><td>+27.0%</td><td>+110,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『白の少女』</h3>
<p>貴族によって支配された階級社会の国に<br>暮らす少女。<br>毎晩のように見る悪夢に苛まれている。<br>心優しく、明るい性格。</p>
<dl class="stats prof"><dt>本名</dt><dd>フィオ</dd><dt>出身世界</dt><dd>異世界（NieRシリーズコラボ）</dd><dt>CV</dt><dd>長江里加</dd><dt>身長</dt><dd>122cm</dd><dt>誕生日</dt><dd>????</dd><dt>好きな物</dt><dd>ママの作ったシチュー</dd><dt>嫌いな物</dt><dd>悪夢</dd><dt>目的</dt><dd>『檻』を巡り『黒いカカシ』の中に込められた武器の物語を修復する</dd></dl>
<h3>元世界での動向</h3>
<p>元は平民だったが、国の政策により最下層身分『山羊の民』とされ、貴族のみならず平民からも差別を受けるようになった。首輪などの拘束具は、『山羊の民』の証である。<br>夜、眠るたびに『檻』の中に閉じ込められ悪夢に囚われていた。</p>
<h3>エンバース調査報告</h3>
<ul><li>『檻』で出会った黒い怪物を「カイブツさん」と呼んで親しんでいる。趣味は読書で、特技は、くるくる踊っても目が回らないことらしい。</li><li>この少女を導く『ママ』を自称する不思議な生物がいるらしい。</li><li>とある深い森を彷徨っている間に何故かレンゴクに迷い込んでいたという。</li></ul></section>
</section>
<section id="tidus" class="detail cd" hidden>
<a class="kansho" href="images/tidus.webp" target="_blank" rel="noopener"><img src="images/tidus.webp" alt="ティーダのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ティーダ</h2><div class="chips"><span class="chip el" data-e="雷">雷属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#部隊の勇士</span><span class="chip tg">#俊足</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです（スキル詳細画面に表示される最大レベルの効果）。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・最大Lv.7</p>
<h3>エナジーレイン</h3>
<p>扇形の範囲内の敵（最大5部隊）に雷属性のダメージを与え、さらに一定時間自分の与ダメージをアップします。</p>
<dl class="stats"><dt>威力</dt><dd>1250</dd><dt>自分の与ダメージ</dt><dd>+42%（2秒）</dd></dl>
<p>対象部隊数に応じて威力が減衰します（2/3/4/5部隊で85%/70%/55%/45%）。範囲内にいれば、自分の他部隊と敵対中の敵部隊も攻撃対象の候補になり、自分に近い順に対象となります。自分の与ダメージ増加と相手の被ダメージ増加は累積し、累積時の上限は200%です。</p></section>
<section class="card"><p class="sub">アクティブスキル・最大Lv.5</p>
<h3>エースオブザブリッツ</h3>
<p>斬撃とシュートで、範囲内の敵に雷属性のダメージを与え、さらに一定時間敵の与ダメージを低下させます。対象は範囲（扇形）です。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2400</dd><dt>敵の与ダメージ・増幅Lv.1</dt><dd>−10%（3秒）</dd><dt>威力・増幅Lv.2</dt><dd>6000</dd><dt>敵の与ダメージ・増幅Lv.2</dt><dd>−24%（3秒）</dd><dt>威力・増幅Lv.3</dt><dd>10800</dd><dt>敵の与ダメージ・増幅Lv.3</dt><dd>−40%（3秒）</dd></dl>
<p>自分の被ダメージ減少と相手の与ダメージ減少は累積し、累積時の下限は−75%です。</p></section>
<section class="card"><p class="sub">トリガースキル1・最大Lv.7</p>
<h3>すばやさスフィア</h3>
<p>歩兵部隊の攻撃力と行軍速度がアップします。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・最大Lv.7</p>
<h3>攻撃力スフィア</h3>
<p>駐屯していない部隊の攻撃力がアップします。</p>
<dl class="stats"><dt>部隊時攻撃力</dt><dd>+63%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・最大Lv.7</p>
<h3>ヘイスト</h3>
<p>施設に対する攻撃力がアップします。さらに拠点から出撃後、一定時間行軍速度がアップします。</p>
<dl class="stats"><dt>行軍速度</dt><dd>+98%（10秒）</dd><dt>対施設攻撃力</dt><dd>+84%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（Ⅰ〜Ⅵを掲載。画面は合計スキルレベル6/33で、Ⅱ〜Ⅵは未解放の状態です）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>建設資源効率</th><th>FF10コラボ<br>コイン獲得量</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+2.0%</td><td>+10.0%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+2.0%</td><td>+10.0%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+2.0%</td><td>+10.0%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+4.0%</td><td>+20.0%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+4.0%</td><td>+20.0%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+4.0%</td><td>+30.0%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅵ）</td><td>+18.0%</td><td>+100.0%</td><td>+110,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『ザナルカンド・エイブスのエース』</h3>
<p>異世界スピラを旅する召喚士のガード。<br>元はザナルカンドという街で<br>ブリッツボールの選手をしており、<br>帰る方法を探している。</p>
<dl class="stats prof"><dt>本名</dt><dd>ティーダ</dd><dt>出身世界</dt><dd>異世界（FF10コラボ）</dd><dt>CV</dt><dd>森田成一</dd><dt>身長</dt><dd>175cm</dd><dt>誕生日</dt><dd>????</dd><dt>好きな物</dt><dd>ブリッツボール</dd><dt>嫌いな物</dt><dd>父親</dd><dt>目的</dt><dd>ザナルカンドに帰る</dd></dl>
<h3>元世界での動向</h3>
<p>異世界の街ザナルカンドにてブリッツボールの選手だったが、『シン』の襲撃を受けスピラへと飛ばされる。<br>その後、召喚士ユウナと出会い、彼女のガードに加わることに。ティーダにとってはザナルカンドへ戻る手段を探す旅だったが、スピラという過酷な世界で生きる人々を知ることで、彼の心も成長していく。</p>
<h3>エンバース調査報告</h3>
<ul><li>ヴァルトや他のエンバースたちと、昼食後に甲板でボール遊びをする姿がよく目撃されている。</li><li>陽気で考えるよりもまず行動する性格がビランディに気に入られているらしい。</li><li>実はものまねが得意。アニマ・アルカに乗る者なら誰でも笑う鉄板のネタがあるらしい。</li></ul></section>
</section>
<section id="rou" class="detail cd" hidden>
<a class="kansho" href="images/rou.webp" target="_blank" rel="noopener"><img src="images/rou.webp" alt="ロウのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ロウ</h2><div class="chips"><span class="chip el" data-e="雷">雷属性</span><span class="chip">騎兵</span><span class="chip tg">#騎兵リーダー</span><span class="chip tg">#勇猛</span><span class="chip tg">#コレクター</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです（スキル詳細画面に表示される最大レベルの効果）。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・最大Lv.7</p>
<h3>ヒロイックバースト</h3>
<p>雷属性のダメージを与えます。龍に対しては与えるダメージ量が上昇します。対象は単体です。</p>
<dl class="stats"><dt>龍への威力</dt><dd>2800</dd><dt>龍以外への威力</dt><dd>1850</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・最大Lv.5</p>
<h3>ソードオブジャスティス</h3>
<p>正義の心で振るう渾身の一撃で範囲内の敵に雷属性のダメージを与えます。さらに龍に対しては与えるダメージ量が上昇します。対象は範囲（円形）です。</p>
<dl class="stats"><dt>龍への威力・増幅Lv.1</dt><dd>2400</dd><dt>龍への威力・増幅Lv.2</dt><dd>6000</dd><dt>龍への威力・増幅Lv.3</dt><dd>10800</dd><dt>龍以外への威力・増幅Lv.1</dt><dd>2000</dd><dt>龍以外への威力・増幅Lv.2</dt><dd>5000</dd><dt>龍以外への威力・増幅Lv.3</dt><dd>9000</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・最大Lv.7</p>
<h3>熱き魂の証</h3>
<p>騎兵部隊の攻撃力と行軍速度がアップします。</p>
<dl class="stats"><dt>騎兵攻撃力</dt><dd>+84%</dd><dt>騎兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・最大Lv.7</p>
<h3>正義は勝つ！</h3>
<p>攻撃時に15%の確率で通常攻撃の攻撃力がアップします。</p>
<dl class="stats"><dt>通常攻撃攻撃力</dt><dd>+1050%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・最大Lv.7</p>
<h3>勝利の栄光を掴め</h3>
<p>魔獣に対する攻撃力と、魔獣と龍から得られる素材の獲得量が増加する確率がアップします。</p>
<dl class="stats"><dt>対魔獣攻撃力</dt><dd>+84%</dd><dt>対魔獣素材倍化率</dt><dd>+42%</dd><dt>対龍素材倍化率</dt><dd>+42%</dd></dl>
<p>倍化率100%ごとに最低獲得量の倍率が+1ずつされ、端数の確率でさらに獲得量増加の抽選をします。</p>
<ul><li>倍化率100%未満時：抽選で獲得量2倍</li><li>倍化率101%以上時：最低獲得量2倍、抽選で獲得量3倍</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（Ⅰ〜Ⅵを掲載。画面は合計スキルレベル8/33で、Ⅱ〜Ⅵは未解放の状態です）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>対龍<br>素材倍化率</th><th>対ヨルムンガンド<br>攻撃力</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+3.0%</td><td>+12.5%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+3.0%</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+3.0%</td><td>+12.5%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+6.0%</td><td>+25.0%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+6.0%</td><td>+25.0%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+6.0%</td><td>+25.0%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅵ）</td><td>+27.0%</td><td>+112.5%</td><td>+110,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『正義の名の下に』</h3>
<p>統制の世界アンブレイン出身の戦闘員。<br>正義を重んじ、真っ直ぐな性格の熱血漢。<br>真っ直ぐすぎて、話が噛み合わないことも。</p>
<dl class="stats prof"><dt>識別名</dt><dd>CC6-00096</dd><dt>出身世界</dt><dd>統制の世界アンブレイン</dd><dt>CV</dt><dd>木村良平</dd><dt>イラスト</dt><dd>色塩</dd><dt>身長</dt><dd>175cm</dd><dt>誕生日</dt><dd>9月6日</dd><dt>好きな物</dt><dd>正義、人助け、称賛されること</dd><dt>嫌いな物</dt><dd>悪、曲がったこと、難しいこと</dd><dt>目的</dt><dd>弱きを助け強きをくじく</dd></dl>
<h3>元世界での動向</h3>
<p>CC6小隊の隊長として隊員たちを率いていた。<br>常に真っ直ぐで誠意に満ち溢れていた彼は他者から信頼されてはいるが、猪突猛進な性格が災いしてピンチに陥ることもしばしば。<br>だが特出したカリスマ性により、仲間との連携はなぜかうまく噛み合ってしまい、いつも生存して帰還できていたという……</p>
<h3>エンバース調査報告</h3>
<ul><li>初対面の者にも壁がなさすぎて、馴染みの仲のような空気を作り出して困惑させているが、本人は気付いていないらしい。</li><li>幼少期に命を救ってくれた“人類の希望”と称された男に憧れていたらしい。</li><li>良くも悪くも裏表のない性格のため、彼をサポートする人材が優れていればより頼れる存在になるが、相性が悪い者だと一般人レベルの能力しか発揮できないらしい。</li></ul></section>
</section>
<section id="kurehaw" class="detail cd" hidden>
<a class="kansho" href="images/kurehaw.webp" target="_blank" rel="noopener"><img src="images/kurehaw.webp" alt="叢雲昏葉のキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>叢雲昏葉</h2><div class="chips"><span class="chip el" data-e="風">風属性</span><span class="chip">弓兵</span><span class="chip tg">#食料ピッカー</span><span class="chip tg">#資源ハーベスター</span><span class="chip tg">#魔獣コレクター</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです（スキル詳細画面に表示される最大レベルの効果）。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・最大Lv.7</p>
<h3>秋風一陣</h3>
<p>風属性のダメージを与えます。対象は単体です。</p>
<dl class="stats"><dt>威力</dt><dd>1850</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・最大Lv.5</p>
<h3>秘技の矢</h3>
<p>変化の術を駆使した神出鬼没の一矢で、範囲内の敵に風属性のダメージを与えます。対象は範囲（長方形）です。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2800</dd><dt>威力・増幅Lv.2</dt><dd>7000</dd><dt>威力・増幅Lv.3</dt><dd>12600</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・最大Lv.7</p>
<h3>狢族の末裔</h3>
<p>食料採集速度が大きく上昇し、木材・金属・エーテルの採集速度も上昇します。</p>
<dl class="stats"><dt>食料採集速度</dt><dd>+50.4%</dd><dt>木材採集速度</dt><dd>+25.2%</dd><dt>金属採集速度</dt><dd>+25.2%</dd><dt>エーテル採集速度</dt><dd>+25.2%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・最大Lv.7</p>
<h3>薄すぎる影</h3>
<p>運搬量とすべての資源の採集量がアップします。</p>
<dl class="stats"><dt>運搬量</dt><dd>+140%</dd><dt>採集量</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・最大Lv.7</p>
<h3>大妖の呪い</h3>
<p>部隊の行軍速度と、魔獣から得られる素材の獲得量が増加する確率がアップします。</p>
<dl class="stats"><dt>行軍速度</dt><dd>+35%</dd><dt>対魔獣素材倍化率</dt><dd>+42%</dd></dl>
<p>倍化率100%ごとに最低獲得量の倍率が+1ずつされ、端数の確率でさらに獲得量増加の抽選をします。</p>
<ul><li>倍化率100%未満時：抽選で獲得量2倍</li><li>倍化率101%以上時：最低獲得量2倍、抽選で獲得量3倍</li></ul></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（Ⅰ〜Ⅵを掲載。画面は合計スキルレベル19/33で、Ⅰ〜Ⅲが解放済み、Ⅳ〜Ⅵは未解放の状態です）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>採集量</th><th>研究<br>資源効率</th><th>昏葉コイン<br>獲得量</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+2.0%</td><td>+1.0%</td><td>+10.0%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+2.0%</td><td>+1.0%</td><td>+10.0%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+2.0%</td><td>+1.0%</td><td>+10.0%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+4.0%</td><td>+2.0%</td><td>+20.0%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+4.0%</td><td>+2.0%</td><td>+20.0%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+4.0%</td><td>+2.0%</td><td>+30.0%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅵ）</td><td>+18.0%</td><td>+9.0%</td><td>+100.0%</td><td>+110,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『神出鬼没 影薄き一族』</h3>
<p>戦刃の世界スオウ出身の少女。<br>狢（むじな）族と呼ばれる妖の一族の<br>次期当主なのだが、同じ部屋にいる者にも<br>存在を気づかれないほど影が薄い。</p>
<dl class="stats prof"><dt>本名</dt><dd>叢雲昏葉（むらくもくれは）</dd><dt>出身世界</dt><dd>戦刃の世界スオウ</dd><dt>CV</dt><dd>井澤美香子</dd><dt>イラスト</dt><dd>清民</dd><dt>身長</dt><dd>160cm</dd><dt>誕生日</dt><dd>3月6日</dd><dt>好きな物</dt><dd>甘いもの、煎茶</dd><dt>嫌いな物</dt><dd>孤独、忘れられること</dd><dt>目的</dt><dd>一族にかけられた呪いを解く</dd></dl>
<h3>元世界での動向</h3>
<p>狢（むじな）族の次期当主。相手を幻惑する変化の術の使い手だが、極めて影が薄い。<br>そのため相手をしてくれる友人も少なく、引っ込み思案な性格や厳しい家風も相まって、寂しい子供時代を過ごしてきた。<br>その影の薄さは一族特有のもので、かつて祖先が大妖と戦った際にかけられた呪いによるものと伝わる。この呪いを解く方法を求め、諸国を旅する。</p>
<h3>エンバース調査報告</h3>
<ul><li>甘いものに目がなく、よく城下町のお菓子屋や甘味屋に通っているが、店主に全く顔を覚えられていないらしい。</li><li>誰にも気づかれずにすぐそばに近寄る様はキエル＝ガンにも一目置かれ、極意を尋ねられたことがあるという。</li><li>元の世界では、旅の途中で残夜と出会い、世話になったことがあるらしい。</li></ul></section>
</section>
<section id="vanille" class="detail cd" hidden>
<a class="kansho" href="images/vanille.webp" target="_blank" rel="noopener"><img src="images/vanille.webp" alt="ヴァニラのキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ヴァニラ</h2><div class="chips"><span class="chip el" data-e="土">土属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#背水の陣</span><span class="chip tg">#意地の奮闘</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです（スキル詳細画面に表示される最大レベルの効果）。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・最大Lv.7</p>
<h3>クエイク</h3>
<p>扇形の範囲内の敵（最大5部隊）に土属性のダメージを与え、さらに一定時間敵の与ダメージを低下させます。</p>
<dl class="stats"><dt>威力</dt><dd>1250</dd><dt>敵の与ダメージ</dt><dd>−14%（4秒）</dd></dl>
<p>対象部隊数に応じて威力が減衰します（2/3/4/5部隊で85%/70%/55%/45%）。範囲内にいれば、自分の他部隊と敵対中の敵部隊も攻撃対象の候補になり、自分に近い順に対象となります。自分の被ダメージ減少と相手の与ダメージ減少は累積し、累積時の下限は−75%です。</p></section>
<section class="card"><p class="sub">アクティブスキル・最大Lv.5</p>
<h3>恵みの慈雨</h3>
<p>ルシに与えられた力で、範囲内にいる味方を即座に回復し、与ダメージを一定時間アップします。対象は範囲（円形）です。</p>
<dl class="stats"><dt>回復割合・増幅Lv.1</dt><dd>6%</dd><dt>与ダメージ・増幅Lv.1</dt><dd>+10%（15秒）</dd><dt>回復割合・増幅Lv.2</dt><dd>12%</dd><dt>与ダメージ・増幅Lv.2</dt><dd>+20%（15秒）</dd><dt>回復割合・増幅Lv.3</dt><dd>20%</dd><dt>与ダメージ・増幅Lv.3</dt><dd>+30%（15秒）</dd></dl>
<p>回復は出撃時の部隊兵士数に対する割合です。自分の与ダメージ増加と相手の被ダメージ増加は累積し、累積時の上限は200%です。</p></section>
<section class="card"><p class="sub">トリガースキル1・最大Lv.7</p>
<h3>ガッツ</h3>
<p>歩兵部隊の攻撃力と行軍速度がアップします。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・最大Lv.7</p>
<h3>リベンジチャージ</h3>
<p>反撃の攻撃力がアップします。さらに、2部隊以上の敵との戦闘時に攻撃力がアップします。</p>
<dl class="stats"><dt>反撃攻撃力</dt><dd>+210%</dd><dt>攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・最大Lv.7</p>
<h3>ケアル</h3>
<p>部隊の兵士数が50%以下になったときに軽傷兵士を回復します。</p>
<dl class="stats"><dt>回復割合</dt><dd>10.5%</dd></dl>
<p>1回の出撃につき1度だけ発動します。出撃時の部隊兵士数に対する割合で回復します。集結部隊時や、施設・宝庫・資源地に駐屯している時は発動しません。</p></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（Ⅰ〜Ⅵを掲載。画面は合計スキルレベル5/33で、Ⅱ〜Ⅵは未解放の状態です）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>研究加速（秒）</th><th>研究速度</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+300</td><td>+2.0%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>—</td><td>+2.0%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>—</td><td>+2.0%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>—</td><td>+4.0%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>—</td><td>+4.0%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>—</td><td>+4.0%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅵ）</td><td>+300</td><td>+18.0%</td><td>+110,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『天真爛漫な笑顔。しかしその裏に……』</h3>
<p>異世界グランパルスの少女。<br>快活で朗らかな性格の持ち主だが、<br>人を惹きつける無邪気な笑顔の裏には、<br>自らの罪に対する後悔が秘められている。</p>
<dl class="stats prof"><dt>本名</dt><dd>ヲルバ＝ダイア・ヴァニラ</dd><dt>出身世界</dt><dd>異世界（FF13コラボ）</dd><dt>CV</dt><dd>福井裕佳梨</dd><dt>イラスト</dt><dd>gumi Taiwan みち</dd><dt>キャラクターデザイン</dt><dd>TETSUYA NOMURA</dd><dt>身長</dt><dd>161cm</dd><dt>誕生日</dt><dd>????</dd><dt>好きな物</dt><dd>大地の匂い</dd><dt>嫌いな物</dt><dd>自分の弱さ</dd><dt>目的</dt><dd>自らが背負う罪から逃れる</dd></dl>
<h3>元世界での動向</h3>
<p>ある理由から、コクーン内のルシを追放するパージ列車に乗り込む。<br>移送中の騒動から、ライトニングや他の仲間達と出会うが、聖府の特殊部隊PSICOMに追われることとなってしまう。<br>時に無邪気に、時に優しく仲間を導くムードメーカーだが、コクーン市民らしからぬ言動や、時折見せる思い詰めたような表情など謎も多い。<br>口癖のように「逃げてもいい」と語るところに、彼女の葛藤が隠されているようだ。</p>
<h3>エンバース調査報告</h3>
<ul><li>危険に満ちているが自然豊かなレンゴクの地上が、どこか生まれ故郷に似ているらしい。</li><li>好奇心旺盛で、アニマ・アルカのあらゆる場所に興味を持ち、事あるごとにマスターに案内してもらっている。</li><li>草木の匂いが好きだと話したことがきっかけでグウィン＝リンとよく話すようになったらしい。</li></ul></section>
</section>
<section id="zanya" class="detail cd" hidden>
<a class="kansho" href="images/zanya.webp" target="_blank" rel="noopener"><img src="images/zanya.webp" alt="朱天残夜のキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>朱天残夜</h2><div class="chips"><span class="chip el" data-e="火">火属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#宝庫ブレイカー</span><span class="chip tg">#火の昂揚</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです（スキル詳細画面に表示される最大レベルの効果）。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・最大Lv.7</p>
<h3>鬼心撃</h3>
<p>火属性のダメージを与え、さらに一定時間自分の被ダメージを軽減します。対象は単体です。</p>
<dl class="stats"><dt>威力</dt><dd>1850</dd><dt>自分の被ダメージ</dt><dd>−56%（2秒）</dd></dl>
<p>自分の被ダメージ減少と相手の与ダメージ減少は累積し、累積時の下限は−75%です。</p></section>
<section class="card"><p class="sub">アクティブスキル・最大Lv.5</p>
<h3>金剛破斬</h3>
<p>天下に威名を馳せた大太刀の一撃で、範囲内の敵に火属性のダメージを与えます。対象は範囲（円形）です。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2000</dd><dt>威力・増幅Lv.2</dt><dd>5000</dd><dt>威力・増幅Lv.3</dt><dd>9000</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・最大Lv.7</p>
<h3>天下無双の武威</h3>
<p>弓兵部隊の攻撃力と行軍速度がアップします。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・最大Lv.7</p>
<h3>双角鬼族の風雲児</h3>
<p>リーダーが火属性の部隊の攻撃力がアップします。</p>
<dl class="stats"><dt>火属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・最大Lv.7</p>
<h3>一族からの出奔</h3>
<p>宝庫に対する攻撃力が常時アップします。攻撃時に22.5%の確率で通常攻撃の攻撃力がアップします。</p>
<dl class="stats"><dt>対宝庫攻撃力</dt><dd>+70%</dd><dt>通常攻撃攻撃力</dt><dd>+1050%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（Ⅰ〜Ⅵを掲載。画面は合計スキルレベル6/33で、Ⅱ〜Ⅵは未解放の状態です）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>弓兵攻撃力</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+10.0%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10.0%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10.0%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20.0%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20.0%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20.0%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅵ）</td><td>+90.0%</td><td>+110,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『天下に聞こえし双角鬼の威名』</h3>
<p>戦刃の世界スオウ出身の剣士。<br>暁の実父にして紫津乃の師匠。<br>双角鬼族始まって以来の英傑と謳われ、<br>一族を天下随一の勢力にまで押し上げた。</p>
<dl class="stats prof"><dt>本名</dt><dd>朱天残夜（しゅてんざんや）</dd><dt>出身世界</dt><dd>戦刃の世界スオウ</dd><dt>CV</dt><dd>松風雅也</dd><dt>イラスト</dt><dd>ぐる</dd><dt>身長</dt><dd>190cm</dd><dt>誕生日</dt><dd>5月12日</dd><dt>好きな物</dt><dd>剣術、歌舞音曲</dd><dt>嫌いな物</dt><dd>嘘、辛気臭いもの</dd><dt>目的</dt><dd>大妖を封じる</dd></dl>
<h3>元世界での動向</h3>
<p>双角鬼族の先代当主。一代で勢力を急速に拡大させたが、折しも復活した大妖がその運命を一変させる。<br>愛弟子である紫津乃の成長に嫉妬を覚え、「最強」の座を脅かされるのではと危惧するが、そのほんの僅かな心の隙から大妖に取り憑かれてしまう。<br>己が天下を滅ぼす元凶となる前に、自らの肉体ごと大妖を封じることを決意。一族から出奔し、ひとり放浪の旅に出る。</p>
<h3>エンバース調査報告</h3>
<ul><li>賑やかなことが大好きで社交的な性格のため、出身世界の別なく様々なエンバースたちと交流しているらしい。</li><li>訳あって、刀は抜かず鞘を着けたまま戦うことを信条としているが、それでも真剣の紫津乃と対等に渡り合うことができるらしい。</li><li>実の息子である暁とは、幼い頃に離別したことから、その接し方にはややぎこちなさがあるようだ。</li></ul></section>
</section>
<section id="liamyama" class="detail cd" hidden>
<a class="kansho" href="images/liamyama.webp" target="_blank" rel="noopener"><img src="images/liamyama.webp" alt="リアム［夜魔］のキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>リアム［夜魔］</h2><div class="chips"><span class="chip el" data-e="土">土属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#土の昂揚</span><span class="chip tg">#出撃即攻</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです（スキル詳細画面に表示される最大レベルの効果）。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・最大Lv.7</p>
<h3>ヴァンパイアフォース</h3>
<p>土属性のダメージを与え、さらに敵の被ダメージを増加させます。対象は範囲（扇形）で、最大5部隊に当たります。</p>
<dl class="stats"><dt>威力</dt><dd>1250</dd><dt>敵の被ダメージ</dt><dd>+21%（2秒）</dd><dt>減衰率（2/3/4/5部隊）</dt><dd>85% / 70% / 55% / 45%</dd></dl>
<p>範囲内にいれば、自分の他部隊と敵対中の敵部隊も攻撃対象の候補になり、近い順に選ばれます。自分の与ダメージ増加と相手の被ダメージ増加は累積し、累積時の上限は200%です。</p></section>
<section class="card"><p class="sub">アクティブスキル・最大Lv.5</p>
<h3>ブラッディレイ</h3>
<p>吸血鬼が放つ脅威の一撃で、範囲内の敵に土属性のダメージを与えます。対象は範囲（円形）です。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2000</dd><dt>威力・増幅Lv.2</dt><dd>5000</dd><dt>威力・増幅Lv.3</dt><dd>9000</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・最大Lv.7</p>
<h3>こだわりの衣装</h3>
<p>弓兵部隊の攻撃力と行軍速度がアップします。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2・最大Lv.7</p>
<h3>吸血鬼の再現</h3>
<p>リーダーが土属性の部隊の攻撃力がアップします。</p>
<dl class="stats"><dt>土属性リーダー攻撃力</dt><dd>+105%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3・最大Lv.7</p>
<h3>叡智を集めて</h3>
<p>戦闘中、歩兵70%以上の部隊編成の敵に対するチャージスキルの攻撃力が常時アップします。さらに自拠点出撃後の初回の通常攻撃時、部隊のチャージスキル発動までのターン数を1度だけ短縮します。</p>
<dl class="stats"><dt>対歩兵チャージスキル攻撃力</dt><dd>+182%</dd><dt>短縮ターン数</dt><dd>3ターン</dd></dl>
<p>ターン数短縮効果は、拠点の防衛時や、施設・宝庫・資源地に駐屯している時は発動しません。短縮効果は同部隊の複数のエンバースで重複し、短縮されるターン数の合計は7ターンが上限です。</p></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（Ⅰ〜Ⅵを掲載。画面は合計スキルレベル6/33で、Ⅱ〜Ⅵは未解放の状態です）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>弓兵攻撃力</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+10.0%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10.0%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10.0%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20.0%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20.0%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20.0%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅵ）</td><td>+90.0%</td><td>+110,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『こだわりぬいた吸血鬼の衣装』</h3>
<p>統制の世界アンブレイン出身の戦闘員。<br>ハロウィンの仮装に吸血鬼を選ぶ。<br>レンゴクや7つの世界の吸血鬼伝説を調べに調べ抜き、最高の衣装を用意した。</p>
<dl class="stats prof"><dt>識別名</dt><dd>LM2-00361</dd><dt>出身世界</dt><dd>統制の世界アンブレイン</dd><dt>CV</dt><dd>小林裕介</dd><dt>イラスト</dt><dd>NEONE</dd><dt>身長</dt><dd>163cm</dd><dt>誕生日</dt><dd>9月20日</dd><dt>好きな物</dt><dd>本、友人</dd><dt>嫌いな物</dt><dd>血</dd><dt>目的</dt><dd>こだわりの衣装でハロウィンに参加</dd></dl>
<h3>元世界での動向</h3>
<p>子どもの頃から勉強が好きだった。しかし、下層エリアに図書館などはなく、アクセスできる情報にも制限がある。彼は、廃品の書物やデータディスクを漁り、知識を得ていた。<br>今はアニマ・アルカの書庫で、気になるテーマを心ゆくまで調べることができる。ハロウィンの仮装に吸血鬼を選んだリアムは、衣装づくりのために吸血鬼に関する情報を片っ端から調べ、最高の一着を仕上げた。</p>
<h3>エンバース調査報告</h3>
<ul><li>吸血鬼伝説の調査は、エレボスやエリ＝アノンも手伝ってくれたらしい。</li><li>徹夜で調べ物をして、そのまま訓練に顔を出したら、「本物みたいな顔色だぞ」とジュードにからかわれたらしい。</li><li>もともと血を見るのが苦手なので、“吸血鬼”という存在に漠然と憧れていたようだ。</li></ul></section>
</section>
<section id="note" class="detail cd" hidden>
<a class="kansho" href="images/note.webp" target="_blank" rel="noopener"><img src="images/note.webp" alt="ノート［聖夜］のキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>ノート［聖夜］</h2><div class="chips"><span class="chip el" data-e="水">水属性</span><span class="chip">弓兵</span><span class="chip tg">#弓兵リーダー</span><span class="chip tg">#水の昂揚</span><span class="chip tg">#俊足</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです（スキル詳細画面に表示される最大レベルの効果）。ただしトリガースキル2・3は画面がLv.1の表示のため、その値を記載しています。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・最大Lv.7</p>
<h3>ユール・アプローデル</h3>
<p>範囲内の敵（最大5部隊）に水属性のダメージを与え、さらに一定時間自分の与ダメージをアップします。対象は範囲（扇形）です。</p>
<dl class="stats"><dt>威力</dt><dd>1250</dd><dt>与ダメージ</dt><dd>+42%（2秒）</dd><dt>減衰率（2/3/4/5部隊）</dt><dd>85% / 70% / 55% / 45%</dd></dl>
<p>範囲内にいれば、自分の他部隊と敵対中の敵部隊も攻撃対象の候補になり、近い順に選ばれます。自分の与ダメージ増加と相手の被ダメージ増加は累積し、累積時の上限は200%です。</p></section>
<section class="card"><p class="sub">アクティブスキル・最大Lv.5</p>
<h3>セイクリッド・スノウ</h3>
<p>祝祭を楽しむ巫女の力で、範囲内の敵に水属性のダメージを与え、さらに一定時間敵の与ダメージを低下させます。対象は範囲（扇形）です。</p>
<dl class="stats"><dt>威力・増幅Lv.1</dt><dd>2400（与ダメージ−10%・3秒）</dd><dt>威力・増幅Lv.2</dt><dd>6000（与ダメージ−24%・3秒）</dd><dt>威力・増幅Lv.3</dt><dd>10800（与ダメージ−40%・3秒）</dd></dl>
<p>自分の被ダメージ減少と相手の与ダメージ減少は累積し、累積時の下限は−75%です。</p></section>
<section class="card"><p class="sub">トリガースキル1・最大Lv.7</p>
<h3>冬の祝祭</h3>
<p>弓兵部隊の攻撃力と行軍速度がアップします。</p>
<dl class="stats"><dt>弓兵攻撃力</dt><dd>+84%</dd><dt>弓兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2（画面はLv.1表示）</p>
<h3>憧れを形に</h3>
<p>リーダーが水属性の部隊の攻撃力がアップします。</p>
<dl class="stats"><dt>水属性リーダー攻撃力（Lv.1）</dt><dd>+15%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3（画面はLv.1表示）</p>
<h3>響く鐘の音</h3>
<p>施設に対する攻撃力がアップします。さらに拠点から出撃後、一定時間行軍速度がアップします。</p>
<dl class="stats"><dt>行軍速度（Lv.1）</dt><dd>+14%（10秒）</dd><dt>対施設攻撃力（Lv.1）</dt><dd>+12%</dd></dl></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（Ⅰ〜Ⅵを掲載。画面は合計スキルレベル8/33で、Ⅰのみ解放済み・Ⅱ〜Ⅵは未解放の状態です）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>弓兵攻撃力</th><th>ノート［聖夜］<br>コイン獲得量</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+10.0%</td><td>+10.0%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+10.0%</td><td>+10.0%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+10.0%</td><td>+10.0%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+20.0%</td><td>+20.0%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+20.0%</td><td>+20.0%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+20.0%</td><td>+30.0%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅵ）</td><td>+90.0%</td><td>+100.0%</td><td>+110,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『憧れの冬の祝祭』</h3>
<p>氷壁の世界イルドリム出身の巫女。<br>まだ世界が雪と氷に閉ざされる前、<br>皆が笑いあい楽しむ祭りがあったという。<br>彼女は、そんな幸福な時代に思いをはせる。</p>
<dl class="stats prof"><dt>本名</dt><dd>ノート</dd><dt>出身世界</dt><dd>氷壁の世界イルドリム</dd><dt>CV</dt><dd>古賀葵</dd><dt>イラスト</dt><dd>gumi Taiwan IKU（原画）</dd><dt>身長</dt><dd>155cm</dd><dt>誕生日</dt><dd>1月4日</dd><dt>好きな物</dt><dd>本を読んでもらうこと、会話</dd><dt>嫌いな物</dt><dd>大きな音や声</dd><dt>目的</dt><dd>街の人たちと聖夜の祭りに参加</dd></dl>
<h3>元世界での動向</h3>
<p>かつてイルドリムには、冬至祭のならわしがあったという。<br>家や広場を布や人形で飾り付け、かがり火を焚いて夜明けまで歌い踊りあかす……そんな伝承を子どもの頃から聞かされていた。<br>そして現在。アニマ・アルカの居住区は、クリスマスの準備にいそしむ人たちの声にあふれていた。騒がしくも温かい街の喧騒に包まれ、ノートは往時の祝祭を思い浮かべるのだった。</p>
<h3>エンバース調査報告</h3>
<ul><li>衣装のモコモコ感が大好きで、気がつくとついつい触ってしまうらしい。</li><li>街の人々から、いつも子どもたちの面倒を見ているお礼にと、プレゼントをたくさん貰ったらしい。</li><li>シグルドリーヴァやサクヤとジンジャーブレッドづくりにはまっているそうだ。</li></ul></section>
</section>
<section id="hakuyuuyaen" class="detail cd" hidden>
<a class="kansho" href="images/hakuyuuyaen.webp" target="_blank" rel="noopener"><img src="images/hakuyuuyaen.webp" alt="白幽姫［夜宴］のキャラ鑑賞画面" width="840" height="815" loading="lazy" decoding="async"></a>
<div class="summary"><h2>白幽姫［夜宴］</h2><div class="chips"><span class="chip el" data-e="闇">闇属性</span><span class="chip">歩兵</span><span class="chip tg">#歩兵リーダー</span><span class="chip tg">#勇猛</span><span class="chip tg">#精霊キラー</span></div></div>
<div class="toc"><button type="button" data-go="skills">スキル</button><button type="button" data-go="core">コア</button><button type="button" data-go="profile">プロフィール</button></div>
<div class="cd-skills" data-sec="skills">
<p class="note">数値はスキルレベル最大時のものです（スキル詳細画面に表示される最大レベルの効果）。ただしトリガースキル2・3は画面がLv.1の表示の可能性があり、画面の値をそのまま記載しています。説明は要約しています。</p>
<section class="card"><p class="sub">チャージスキル・最大Lv.7</p>
<h3>極夜衝</h3>
<p>闇属性のダメージを与えます。精霊に対しては与えるダメージ量が上昇します。対象は単体です。</p>
<dl class="stats"><dt>精霊への威力</dt><dd>2800</dd><dt>精霊以外への威力</dt><dd>1850</dd></dl></section>
<section class="card"><p class="sub">アクティブスキル・最大Lv.5</p>
<h3>聖天槍舞</h3>
<p>華やかな宴席でも忘れぬ武の心構えで、範囲内の敵に闇属性のダメージを与えます。精霊に対しては与えるダメージ量が上昇します。対象は範囲（長方形）です。</p>
<dl class="stats"><dt>精霊への威力・増幅Lv.1</dt><dd>3360</dd><dt>精霊への威力・増幅Lv.2</dt><dd>8400</dd><dt>精霊への威力・増幅Lv.3</dt><dd>15120</dd><dt>精霊以外への威力・増幅Lv.1</dt><dd>2800</dd><dt>精霊以外への威力・増幅Lv.2</dt><dd>7000</dd><dt>精霊以外への威力・増幅Lv.3</dt><dd>12600</dd></dl></section>
<section class="card"><p class="sub">トリガースキル1・最大Lv.7</p>
<h3>夜会への招待</h3>
<p>歩兵部隊の攻撃力と行軍速度がアップします。</p>
<dl class="stats"><dt>歩兵攻撃力</dt><dd>+84%</dd><dt>歩兵行軍速度</dt><dd>+28%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル2（画面の表示値）</p>
<h3>華麗なる装い</h3>
<p>精霊に対する攻撃力が常時アップします。攻撃時に22.5%の確率で通常攻撃の攻撃力がアップします。</p>
<dl class="stats"><dt>対精霊攻撃力</dt><dd>+27%</dd><dt>通常攻撃攻撃力</dt><dd>+150%</dd></dl></section>
<section class="card"><p class="sub">トリガースキル3（画面はLv.1表示）</p>
<h3>白蛇族の洒落心</h3>
<p>魔獣に対する攻撃力と、魔獣と精霊から得られる素材の獲得量が増加する確率がアップします。</p>
<dl class="stats"><dt>対魔獣攻撃力（Lv.1）</dt><dd>+12%</dd><dt>対魔獣素材倍化率（Lv.1）</dt><dd>+6%</dd></dl>
<p>効果欄が画面内でスクロール式のため、3行目以降（精霊の素材倍化率と思われる項目）は画像に写っておらず未掲載です。</p></section>
</div>
<section class="card" data-sec="core"><p class="sub">コアアビリティ（Ⅰ〜Ⅵを掲載。画面は合計スキルレベル4/33で、Ⅰのみ解放済み・Ⅱ〜Ⅵは未解放の状態です）</p>
<div style="overflow-x:auto"><table class="core"><thead><tr><th>段階</th><th>対精霊<br>素材倍化率</th><th>攻撃力</th><th>エンバース<br>パワー</th></tr></thead><tbody>
<tr><td>Ⅰ</td><td>+3.0%</td><td>+5.0%</td><td>+10,000</td></tr>
<tr><td>Ⅱ</td><td>+3.0%</td><td>+5.0%</td><td>+12,500</td></tr>
<tr><td>Ⅲ</td><td>+3.0%</td><td>+5.0%</td><td>+12,500</td></tr>
<tr><td>Ⅳ</td><td>+6.0%</td><td>+10.0%</td><td>+25,000</td></tr>
<tr><td>Ⅴ</td><td>+6.0%</td><td>+10.0%</td><td>+25,000</td></tr>
<tr><td>Ⅵ</td><td>+6.0%</td><td>+10.0%</td><td>+25,000</td></tr>
</tbody>
<tfoot><tr><td>合計（Ⅰ〜Ⅵ）</td><td>+27.0%</td><td>+45.0%</td><td>+110,000</td></tr></tfoot></table></div></section>
<section class="card prof-card" data-sec="profile"><p class="sub">プロフィール（ゲーム内の文章をそのまま載せています）</p>
<h3>『深紅のドレスに身を包み』</h3>
<p>戦刃の世界スオウ出身の戦士。<br>彼女のもとに聖夜の夜会への招待が届く。<br>衣を替えても、美意識は揺らがず。<br>ドレス姿でも凛とした佇まいは変わらない。</p>
<dl class="stats prof"><dt>本名</dt><dd>白幽姫（はくゆうき）</dd><dt>出身世界</dt><dd>戦刃の世界スオウ</dd><dt>CV</dt><dd>市ノ瀬加那</dd><dt>イラスト</dt><dd>藤ちょこ（原画）</dd><dt>身長</dt><dd>164cm</dd><dt>誕生日</dt><dd>8月2日</dd><dt>好きな物</dt><dd>秩序、綺麗な着物</dd><dt>嫌いな物</dt><dd>混沌、見苦しいもの</dd><dt>目的</dt><dd>聖夜の夜会で自分の美意識を示す</dd></dl>
<h3>元世界での動向</h3>
<p>乱世を生き抜き、数多の妖たちを従えてきた白幽姫。ただ強いだけではなく、常に美しくあろうとしてきた。<br>純白の装束をまとい、返り血を一滴たりとも浴びることなく敵を打ち倒す圧倒的な所作。<br>その強さに裏打ちされた美意識は、レンゴクに召喚された今も変わることはない。深紅のドレスに着替えた彼女は、その誇り高き佇まいを崩すことなく、聖夜の夜会に臨む。</p>
<h3>エンバース調査報告</h3>
<ul><li>ドレスはもちろんオーダーメイド。着物と同様、生地からこだわりぬいて仕立てたらしい。</li><li>ドレスの着こなしとパーティー向けのメイク術はチモシーから教わったようだ。</li><li>これを機会に、ドレスも集めてみようか考え中とのこと。</li></ul></section>
</section>
`);

const D="ブリュンヒルド［賀正］I光y,白幽姫［夜宴］S闇h,ノート［聖夜］I水y,リアム［夜魔］A土y,朱天残夜S火y,ヴァニラC土h,叢雲昏葉S風y,ロウA雷k,ティーダC雷h,ニュクスP水h,アイテールP火h,エレボスP光k,ケイオスP闇k,ジュードA風h,サクヤA雷h,サクヤ［爽涼］A水h,リアムA雷y,シーピーA闇y,アリア＝ディスT雷h,キエル＝ガンT闇y,コン＝ドウィンT土y,グウィン＝リンT光k,エリ＝アノンT風y,ノア＝レスT雷t,吉備紫津乃S火k,鵤美鈴S雷y,葉早雲S風y,朱天暁S火h,星吠えのヴァルトG土y,月歌いのチモシーG風h,爪撫でのニャマG雷h,鋼砕きのサバナG水h,シグルドリーヴァI光t,シグルドリーヴァ［葬姫］I光k,エルフリーデI闇h,エーリカI風k,ブリュンヒルドI光k,カーラI火k,エイルI水h,ダリューシュZ闇y,アイーシャZ闇h,シーリーンZ土k,カリームZ水k,メリケZ土k,ウルファZ風k,マエル＝イッドT土t,イヴァールI土k,アレクシアA風y,ノートI水h,銀光のライガG水k,白幽姫S風h,大角のビランディG土y,レインC火h,フィーナC光y,魔人フィーナC闇y,ジタンC風k,ビビC水y,ヘーメラーP光t,ヘラ＝ネアT闇h,紫津乃［炎天］S火y,ウルファ［遊泳］Z雷k,闇酔いのエプレG土h,エプレ［情夏］G土k,小夜守のシャオレイG水y,2BC火h,フィオC風y,アレフZ闇k,ガイアP土h,ステラA火t,ジニーC風h,カイネC土k,ニュクス［蒼炎］P水k,ゲラルデスカP光h,ライラZ雷y,ライトニングC雷k,ユウナC光y,ギュスターヴC火k,ウラノスP水y";
const P={"ブリュンヒルド［賀正］":"brynhildrgasho","白幽姫［夜宴］":"hakuyuuyaen","ノート［聖夜］":"note","リアム［夜魔］":"liamyama","朱天残夜":"zanya","ヴァニラ":"vanille","叢雲昏葉":"kurehaw","ロウ":"rou","ティーダ":"tidus","フィオ":"fio","小夜守のシャオレイ":"xiaolei","紫津乃［炎天］":"shizunoflame","カリーム":"karim","シーリーン":"shirin","アイーシャ":"aisha","エイル":"eir","カーラ":"kara","爪撫でのニャマ":"nyama","月歌いのチモシー":"timothy","朱天暁":"akatsuki","葉早雲":"soun","鵤美鈴":"misuzu","グウィン＝リン":"gwynlin","コン＝ドウィン":"condwin","キエル＝ガン":"kielgan","エレボス":"erebos","ウラノス":"uranos","ビビ":"bibi","大角のビランディ":"birandi","ノート":"nott","フィーナ":"fina","ライラ":"laila","星吠えのヴァルト":"valt","ギュスターヴ":"gustave","ゲラルデスカ":"geraldesca","ユウナ":"yuna","マエル＝イッド":"mael","リアム":"liam","メリケ":"merike","ノア＝レス":"noah","シーピー":"seapi","ケイオス":"chaos","シグルドリーヴァ":"sigurdrifa","ライトニング":"lightning","シグルドリーヴァ［葬姫］":"sigurdrifasosou","エプレ［情夏］":"epuresummer","魔人フィーナ":"majinfina","エーリカ":"erika","エルフリーデ":"elfriede","ウルファ":"urfa","ブリュンヒルド":"brynhildr","アレクシア":"alexia","ニュクス":"nyx","アリア＝ディス":"aria","吉備紫津乃":"shizuno","ジュード":"jude","ダリューシュ":"dariush","アイテール":"aether","鋼砕きのサバナ":"savana","サクヤ":"sakuya","サクヤ［爽涼］":"sakuyasummer","イヴァール":"ivar","エリ＝アノン":"eli","銀光のライガ":"raiga","白幽姫":"hakuyuki","レイン":"rain","ジタン":"zidane","ヘーメラー":"hemera","ヘラ＝ネア":"heranea","ウルファ［遊泳］":"urfaswim","闇酔いのエプレ":"epure","2B":"nier2b","カイネ":"kaine","ニュクス［蒼炎］":"nyxblue","アレフ":"alef","ガイア":"gaia","ジニー":"jinny","ステラ":"stella"};
const FACEF={sigurdrifasosou:"sigurdrifa-sosou"},FACE=new Set(["brynhildrgasho","bibi","birandi","fina","geraldesca","gustave","laila","mael","nott","sakuyasummer","uranos","valt","yuna","chaos","elfriede","epuresummer","erika","lightning","liam","majinfina","merike","noah","seapi","sigurdrifasosou","sigurdrifa","stella","hakuyuuyaen","note","liamyama","zanya","vanille","kurehaw","rou","tidus","fio","xiaolei","shizunoflame","karim","shirin","aisha","eir","kara","nyama","timothy","timothy","akatsuki","soun","misuzu","gwynlin","condwin","kielgan","erebos","urfa","hakuyuki","raiga","eli","ivar","sakuya","savana","aether","dariush","jude","shizuno","aria","nyx","alexia","brynhildr","jinny","gaia","alef","nyxblue","kaine","nier2b","epure","urfaswim","heranea","hemera","zidane","rain"]);
