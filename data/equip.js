// 装備のページとデータ
document.currentScript.insertAdjacentHTML("beforebegin",String.raw`
<section id="equip" hidden>
<h2>装備</h2>
<p class="sub">ゲーム内の「装備製作」画面のレシピから掲載しています。アイコンか名前を押すと詳細が開きます。</p>
<div id="eqparts" role="group" aria-label="装備部位" style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0"></div>
<p id="eqempty" class="sub" hidden>この部位の装備は準備中です。</p>
<ul class="grid eqlist"><li data-part="武器"><a class="eqcard" href="#equip-rookie" style="display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none;color:inherit;width:100%"><img src="images/eq-rookie-g6.webp" alt="ルーキーダガー" width="96" height="96" loading="lazy" style="display:block;border-radius:8px"><b style="display:block;text-align:center;font-family:var(--disp)">ルーキーダガー</b><span style="display:block;text-align:center;font-size:.8rem;color:var(--sub)">武器</span><span style="display:block;text-align:center;font-size:.8rem;color:var(--sub)">GRADE 1〜6</span></a></li><li data-part="武器"><a class="eqcard" href="#equip-oboro" style="display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none;color:inherit;width:100%"><img src="images/eq-oboro-g6.webp" alt="朧の短弓" width="96" height="96" loading="lazy" style="display:block;border-radius:8px"><b style="display:block;text-align:center;font-family:var(--disp)">朧の短弓</b><span style="display:block;text-align:center;font-size:.8rem;color:var(--sub)">武器</span><span style="display:block;text-align:center;font-size:.8rem;color:var(--sub)">GRADE 1〜6</span></a></li><li data-part="武器"><a class="eqcard" href="#equip-grudge" style="display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none;color:inherit;width:100%"><img src="images/eq-grudge-g6.webp" alt="グラッジホールダー" width="96" height="96" loading="lazy" style="display:block;border-radius:8px"><b style="display:block;text-align:center;font-family:var(--disp)">グラッジホールダー</b><span style="display:block;text-align:center;font-size:.8rem;color:var(--sub)">武器</span><span style="display:block;text-align:center;font-size:.8rem;color:var(--sub)">GRADE 1〜6</span></a></li><li data-part="武器"><a class="eqcard" href="#equip-claw" style="display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none;color:inherit;width:100%"><img src="images/eq-claw-g6.webp" alt="エンバースクロー" width="96" height="96" loading="lazy" style="display:block;border-radius:8px"><b style="display:block;text-align:center;font-family:var(--disp)">エンバースクロー</b><span style="display:block;text-align:center;font-size:.8rem;color:var(--sub)">武器・unique</span><span style="display:block;text-align:center;font-size:.8rem;color:var(--sub)">GRADE 1〜6</span></a></li><li data-part="頭部"><a class="eqcard" href="#equip-frost" style="display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none;color:inherit;width:100%"><img src="images/eq-frost-g6.webp" alt="霜天柊" width="96" height="96" loading="lazy" style="display:block;border-radius:8px"><b style="display:block;text-align:center;font-family:var(--disp)">霜天柊</b><span style="display:block;text-align:center;font-size:.8rem;color:var(--sub)">頭部</span><span style="display:block;text-align:center;font-size:.8rem;color:var(--sub)">GRADE 1〜6</span></a></li><li data-part="身体"><a class="eqcard" href="#equip-rain" style="display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none;color:inherit;width:100%"><img src="images/eq-rain-g6.webp" alt="レインの服(FFBE)" width="96" height="96" loading="lazy" style="display:block;border-radius:8px"><b style="display:block;text-align:center;font-family:var(--disp)">レインの服(FFBE)</b><span style="display:block;text-align:center;font-size:.8rem;color:var(--sub)">身体</span><span style="display:block;text-align:center;font-size:.8rem;color:var(--sub)">GRADE 1〜6</span></a></li><li data-part="脚部"><a class="eqcard" href="#equip-princess" style="display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none;color:inherit;width:100%"><img src="images/eq-princess-g5.webp" alt="プリンセスステップ(聖剣伝説)" width="96" height="96" loading="lazy" style="display:block;border-radius:8px"><b style="display:block;text-align:center;font-family:var(--disp)">プリンセスステップ(聖剣伝説)</b><span style="display:block;text-align:center;font-size:.8rem;color:var(--sub)">脚部</span><span style="display:block;text-align:center;font-size:.8rem;color:var(--sub)">GRADE 1〜5</span></a></li><li data-part="装飾"><a class="eqcard" href="#equip-bag" style="display:flex;flex-direction:column;align-items:center;gap:6px;text-decoration:none;color:inherit;width:100%"><img src="images/eq-bag-g6.webp" alt="ビーチ痛バッグ" width="96" height="96" loading="lazy" style="display:block;border-radius:8px"><b style="display:block;text-align:center;font-family:var(--disp)">ビーチ痛バッグ</b><span style="display:block;text-align:center;font-size:.8rem;color:var(--sub)">装飾</span><span style="display:block;text-align:center;font-size:.8rem;color:var(--sub)">GRADE 1〜6</span></a></li></ul>
<p id="eqcount" class="sub" style="margin-top:24px"></p>
</section>
<section id="equip-claw" class="detail" hidden>
<p><a href="#equip">← 装備一覧に戻る</a></p>
<div class="eqhead" style="display:flex;flex-direction:row;align-items:center;gap:16px"><img id="eqbig" src="images/eq-claw-g1.webp" alt="" width="120" height="120" style="display:block;flex:none;border-radius:8px"><div class="eqname" style="min-width:0;flex:1"><h2 style="margin:0 0 4px">エンバースクロー</h2><p class="sub" style="margin:0">装備部位：武器　／　unique</p></div></div>
<p class="eqdesc" style="margin:10px 0 0;padding:10px 12px;background:var(--card,#fffdf7);border:1px solid var(--line,#d8cbae);border-radius:8px;font-size:14px;line-height:1.8">艦上の鍛冶性能確認のために作成される武器。あくまで機能試験の副産物のため実用性は控えめ。『アニマ・アルカからの贈り物』とも呼ばれる記念品。</p>
<div id="eqsel" role="group" aria-label="GRADE選択" style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0"></div>
<dl class="stats" id="eqdl"></dl>
<p class="sub">下部の「合計」は、GRADE 1〜6のレシピをすべて順に製作した場合の合計です。</p>
<h3 style="margin-top:20px">GRADE別一覧</h3>
<div id="eqcards" style="display:flex;flex-direction:column;gap:10px"></div>
<ul style="margin:16px 0 0;padding-left:1.2em;font-size:13px;line-height:1.8;color:var(--muted,#6b6b6b)">
<li>必要数はレシピ画面の「所持数/必要数」表示の数です。</li>
<li>サブアビリティの枠数：GRADE 1〜4は1枠、GRADE 5・6は2枠。</li>
<li>サブアビリティの内容は、製作するまで「？」と表示されるため未確認です。</li>
</ul>
</section>
<section id="equip-frost" class="detail" hidden data-eq="frost">
<p><a href="#equip">← 装備一覧に戻る</a></p>
<div class="eqhead" style="display:flex;flex-direction:row;align-items:center;gap:16px"><img class="eqbig" src="images/eq-frost-g1.webp" alt="" width="120" height="120" style="display:block;flex:none;border-radius:8px"><div class="eqname" style="min-width:0;flex:1"><h2 style="margin:0 0 4px">霜天柊</h2><p class="sub" style="margin:0">装備部位：頭部</p></div></div>
<div class="eqsel" role="group" aria-label="GRADE選択" style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0"></div>
<dl class="stats eqdl"></dl>
<p class="sub">下部の「合計」は、GRADE 1〜6のレシピをすべて順に製作した場合の合計です。</p>
<h3 style="margin-top:20px">GRADE別一覧</h3>
<div class="eqcards" style="display:flex;flex-direction:column;gap:10px"></div>
<ul style="margin:16px 0 0;padding-left:1.2em;font-size:13px;line-height:1.8;color:var(--muted,#6b6b6b)">
<li>必要数はレシピ画面の「所持数/必要数」表示の数です。</li>
<li>サブアビリティの枠数：GRADE 1〜4は1枠、GRADE 5・6は2枠。</li>
<li>サブアビリティの内容は、製作するまで「？」と表示されるため未確認です。</li>
</ul>
</section>
<section id="equip-rain" class="detail" hidden data-eq="rain">
<p><a href="#equip">← 装備一覧に戻る</a></p>
<div class="eqhead" style="display:flex;flex-direction:row;align-items:center;gap:16px"><img class="eqbig" src="images/eq-rain-g1.webp" alt="" width="120" height="120" style="display:block;flex:none;border-radius:8px"><div class="eqname" style="min-width:0;flex:1"><h2 style="margin:0 0 4px">レインの服(FFBE)</h2><p class="sub" style="margin:0">装備部位：身体</p></div></div>
<div class="eqsel" role="group" aria-label="GRADE選択" style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0"></div>
<dl class="stats eqdl"></dl>
<p class="sub">下部の「合計」は、GRADE 1〜6のレシピをすべて順に製作した場合の合計です。</p>
<h3 style="margin-top:20px">GRADE別一覧</h3>
<div class="eqcards" style="display:flex;flex-direction:column;gap:10px"></div>
<ul style="margin:16px 0 0;padding-left:1.2em;font-size:13px;line-height:1.8;color:var(--muted,#6b6b6b)">
<li>必要数はレシピ画面の「所持数/必要数」表示の数です。</li>
<li>サブアビリティの枠数：GRADE 1〜4は1枠、GRADE 5・6は2枠。</li>
<li>サブアビリティの内容は、製作するまで「？」と表示されるため未確認です。</li>
</ul>
</section>
<section id="equip-princess" class="detail" hidden data-eq="princess">
<p><a href="#equip">← 装備一覧に戻る</a></p>
<div class="eqhead" style="display:flex;flex-direction:row;align-items:center;gap:16px"><img class="eqbig" src="images/eq-princess-g1.webp" alt="" width="120" height="120" style="display:block;flex:none;border-radius:8px"><div class="eqname" style="min-width:0;flex:1"><h2 style="margin:0 0 4px">プリンセスステップ(聖剣伝説)</h2><p class="sub" style="margin:0">装備部位：脚部</p></div></div>
<div class="eqsel" role="group" aria-label="GRADE選択" style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0"></div>
<dl class="stats eqdl"></dl>
<p class="sub">下部の「合計」は、GRADE 1〜5のレシピをすべて順に製作した場合の合計です。</p>
<h3 style="margin-top:20px">GRADE別一覧</h3>
<div class="eqcards" style="display:flex;flex-direction:column;gap:10px"></div>
<ul style="margin:16px 0 0;padding-left:1.2em;font-size:13px;line-height:1.8;color:var(--muted,#6b6b6b)">
<li>必要数はレシピ画面の「所持数/必要数」表示の数です。</li>
<li>サブアビリティの枠数：GRADE 1〜4は1枠、GRADE 5は2枠。</li>
<li>サブアビリティの内容は、製作するまで「？」と表示されるため未確認です。</li>
</ul>
</section>
<section id="equip-bag" class="detail" hidden data-eq="bag">
<p><a href="#equip">← 装備一覧に戻る</a></p>
<div class="eqhead" style="display:flex;flex-direction:row;align-items:center;gap:16px"><img class="eqbig" src="images/eq-bag-g1.webp" alt="" width="120" height="120" style="display:block;flex:none;border-radius:8px"><div class="eqname" style="min-width:0;flex:1"><h2 style="margin:0 0 4px">ビーチ痛バッグ</h2><p class="sub" style="margin:0">装備部位：装飾</p></div></div>
<div class="eqsel" role="group" aria-label="GRADE選択" style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0"></div>
<dl class="stats eqdl"></dl>
<p class="sub">下部の「合計」は、GRADE 1〜6のレシピをすべて順に製作した場合の合計です。</p>
<h3 style="margin-top:20px">GRADE別一覧</h3>
<div class="eqcards" style="display:flex;flex-direction:column;gap:10px"></div>
<ul style="margin:16px 0 0;padding-left:1.2em;font-size:13px;line-height:1.8;color:var(--muted,#6b6b6b)">
<li>必要数はレシピ画面の「所持数/必要数」表示の数です。</li>
<li>サブアビリティの枠数：GRADE 1〜4は1枠、GRADE 5・6は2枠。</li>
<li>サブアビリティの内容は、製作するまで「？」と表示されるため未確認です。</li>
</ul>
</section>
<section id="equip-grudge" class="detail" hidden data-eq="grudge">
<p><a href="#equip">← 装備一覧に戻る</a></p>
<div class="eqhead" style="display:flex;flex-direction:row;align-items:center;gap:16px"><img class="eqbig" src="images/eq-grudge-g1.webp" alt="" width="120" height="120" style="display:block;flex:none;border-radius:8px"><div class="eqname" style="min-width:0;flex:1"><h2 style="margin:0 0 4px">グラッジホールダー</h2><p class="sub" style="margin:0">装備部位：武器</p></div></div>
<p class="eqdesc" style="margin:10px 0 0;padding:10px 12px;background:var(--card,#fffdf7);border:1px solid var(--line,#d8cbae);border-radius:8px;font-size:14px;line-height:1.8">青く冷たい恨みがこもったフック状の武器。憎しみにあてられて自然と握る手に力が入る。抑えられた恨みは長く静かに残り続ける。</p>
<div class="eqsel" role="group" aria-label="GRADE選択" style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0"></div>
<dl class="stats eqdl"></dl>
<p class="sub">下部の「合計」は、GRADE 1〜6のレシピをすべて順に製作した場合の合計です。</p>
<h3 style="margin-top:20px">GRADE別一覧</h3>
<div class="eqcards" style="display:flex;flex-direction:column;gap:10px"></div>
<ul style="margin:16px 0 0;padding-left:1.2em;font-size:13px;line-height:1.8;color:var(--muted,#6b6b6b)">
<li>必要数はレシピ画面の「所持数/必要数」表示の数です。</li>
<li>サブアビリティの枠数：GRADE 1〜4は1枠、GRADE 5・6は2枠。</li>
<li>サブアビリティの内容は、製作するまで「？」と表示されるため未確認です。</li>
</ul>
</section>
<section id="equip-oboro" class="detail" hidden data-eq="oboro">
<p><a href="#equip">← 装備一覧に戻る</a></p>
<div class="eqhead" style="display:flex;flex-direction:row;align-items:center;gap:16px"><img class="eqbig" src="images/eq-oboro-g1.webp" alt="" width="120" height="120" style="display:block;flex:none;border-radius:8px"><div class="eqname" style="min-width:0;flex:1"><h2 style="margin:0 0 4px">朧の短弓</h2><p class="sub" style="margin:0">装備部位：武器</p></div></div>
<p class="eqdesc" style="margin:10px 0 0;padding:10px 12px;background:var(--card,#fffdf7);border:1px solid var(--line,#d8cbae);border-radius:8px;font-size:14px;line-height:1.8">狢族に代々伝わる短弓を模した弓。昏葉のような神出鬼没の攻撃が可能になるらしい。……だが、謎の副作用で影が薄くなるという報告も。</p>
<div class="eqsel" role="group" aria-label="GRADE選択" style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0"></div>
<dl class="stats eqdl"></dl>
<p class="sub">下部の「合計」は、GRADE 1〜6のレシピをすべて順に製作した場合の合計です。</p>
<h3 style="margin-top:20px">GRADE別一覧</h3>
<div class="eqcards" style="display:flex;flex-direction:column;gap:10px"></div>
<ul style="margin:16px 0 0;padding-left:1.2em;font-size:13px;line-height:1.8;color:var(--muted,#6b6b6b)">
<li>必要数はレシピ画面の「所持数/必要数」表示の数です。</li>
<li>サブアビリティの枠数：GRADE 1〜4は1枠、GRADE 5・6は2枠。</li>
<li>サブアビリティの内容は、製作するまで「？」と表示されるため未確認です。</li>
</ul>
</section>
<section id="equip-rookie" class="detail" hidden data-eq="rookie">
<p><a href="#equip">← 装備一覧に戻る</a></p>
<div class="eqhead" style="display:flex;flex-direction:row;align-items:center;gap:16px"><img class="eqbig" src="images/eq-rookie-g1.webp" alt="" width="120" height="120" style="display:block;flex:none;border-radius:8px"><div class="eqname" style="min-width:0;flex:1"><h2 style="margin:0 0 4px">ルーキーダガー</h2><p class="sub" style="margin:0">装備部位：武器</p></div></div>
<p class="eqdesc" style="margin:10px 0 0;padding:10px 12px;background:var(--card,#fffdf7);border:1px solid var(--line,#d8cbae);border-radius:8px;font-size:14px;line-height:1.8">基本素材を用いて作られた短剣。安価な割に切れ味も良く初心者人気が高い。軽い戦闘においても十分な威力を持つ。</p>
<div class="eqsel" role="group" aria-label="GRADE選択" style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0"></div>
<dl class="stats eqdl"></dl>
<p class="sub">下部の「合計」は、GRADE 1〜6のレシピをすべて順に製作した場合の合計です。</p>
<h3 style="margin-top:20px">GRADE別一覧</h3>
<div class="eqcards" style="display:flex;flex-direction:column;gap:10px"></div>
<ul style="margin:16px 0 0;padding-left:1.2em;font-size:13px;line-height:1.8;color:var(--muted,#6b6b6b)">
<li>必要数はレシピ画面の「所持数/必要数」表示の数です。</li>
<li>サブアビリティの枠数：GRADE 1〜4は1枠、GRADE 5・6は2枠。</li>
<li>サブアビリティの内容は、製作するまで「？」と表示されるため未確認です。</li>
</ul>
</section>
`);

const EQ=[{"g": 1, "p": "800", "a": "+3.0%", "t": "+4.0%", "sub": 1, "m1": 1, "m2": 1, "m3": null}, {"g": 2, "p": "1,000", "a": "+3.7%", "t": "+5.0%", "sub": 1, "m1": 1, "m2": 1, "m3": "883"}, {"g": 3, "p": "1,200", "a": "+4.5%", "t": "+6.0%", "sub": 1, "m1": 1, "m2": 1, "m3": "1,765"}, {"g": 4, "p": "1,400", "a": "+5.2%", "t": "+7.0%", "sub": 1, "m1": 1, "m2": 1, "m3": "2,648"}, {"g": 5, "p": "1,600", "a": "+6.0%", "t": "+8.0%", "sub": 2, "m1": 2, "m2": 2, "m3": "3,530"}, {"g": 6, "p": "1,800", "a": "+6.7%", "t": "+9.0%", "sub": 2, "m1": 2, "m2": 2, "m3": "4,412"}];
const EQD=[{"key": "frost", "n": "霜天柊", "part": "頭部", "gr": [{"p": "10,000", "main": [["対精霊攻撃力", "+70.0%"], ["対精霊素材倍化率", "+6.5%"], ["闇属性リーダー攻撃力", "+11.5%"]], "mats": [["lime", 102], ["wax", 51], ["adamant", 13], ["bp-silver", 10]], "gold": "411,765", "sub": 1}, {"p": "12,500", "main": [["対精霊攻撃力", "+87.5%"], ["対精霊素材倍化率", "+8.1%"], ["闇属性リーダー攻撃力", "+14.3%"]], "mats": [["lime", 31], ["wax", 16], ["adamant", 4], ["bp-silver", 3]], "gold": "123,530", "sub": 1}, {"p": "15,000", "main": [["対精霊攻撃力", "+105.0%"], ["対精霊素材倍化率", "+9.7%"], ["闇属性リーダー攻撃力", "+17.2%"]], "mats": [["lime", 62], ["wax", 31], ["adamant", 8], ["bp-silver", 6]], "gold": "247,059", "sub": 1}, {"p": "17,500", "main": [["対精霊攻撃力", "+122.5%"], ["対精霊素材倍化率", "+11.3%"], ["闇属性リーダー攻撃力", "+20.1%"]], "mats": [["lime", 92], ["wax", 46], ["adamant", 12], ["bp-silver", 9]], "gold": "370,589", "sub": 1}, {"p": "20,000", "main": [["対精霊攻撃力", "+140.0%"], ["対精霊素材倍化率", "+13.0%"], ["闇属性リーダー攻撃力", "+23.0%"]], "mats": [["lime", 123], ["wax", 62], ["adamant", 16], ["bp-silver", 12], ["enrich-sprout", 1]], "gold": "494,118", "sub": 2}, {"p": "22,500", "main": [["対精霊攻撃力", "+157.5%"], ["対精霊素材倍化率", "+14.6%"], ["闇属性リーダー攻撃力", "+25.8%"]], "mats": [["lime", 204], ["wax", 102], ["adamant", 26], ["bp-silver", 20], ["enrich-sprout", 1]], "gold": "617,648", "sub": 2}], "max": 6}, {"key": "rain", "n": "レインの服(FFBE)", "part": "身体", "gr": [{"p": "6,500", "main": [["対魔獣防御効率", "+5.0%"], ["対魔獣攻撃力", "+9.0%"], ["対魔獣素材倍化率", "+1.5%"]], "mats": [["bomb-jelly", 36], ["bomb-orb", 18], ["wax", 9]], "gold": "102,942", "sub": 1}, {"p": "8,125", "main": [["対魔獣防御効率", "+6.2%"], ["対魔獣攻撃力", "+11.2%"], ["対魔獣素材倍化率", "+1.8%"]], "mats": [["bomb-jelly", 11], ["bomb-orb", 6], ["wax", 3]], "gold": "30,883", "sub": 1}, {"p": "9,750", "main": [["対魔獣防御効率", "+7.5%"], ["対魔獣攻撃力", "+13.5%"], ["対魔獣素材倍化率", "+2.2%"]], "mats": [["bomb-jelly", 22], ["bomb-orb", 11], ["wax", 6]], "gold": "61,765", "sub": 1}, {"p": "11,375", "main": [["対魔獣防御効率", "+8.7%"], ["対魔獣攻撃力", "+15.7%"], ["対魔獣素材倍化率", "+2.6%"]], "mats": [["bomb-jelly", 33], ["bomb-orb", 17], ["wax", 9]], "gold": "92,648", "sub": 1}, {"p": "13,000", "main": [["対魔獣防御効率", "+10.0%"], ["対魔獣攻撃力", "+18.0%"], ["対魔獣素材倍化率", "+3.0%"]], "mats": [["bomb-jelly", 44], ["bomb-orb", 22], ["wax", 11], ["enrich-sprout", 1]], "gold": "123,530", "sub": 2}, {"p": "14,625", "main": [["対魔獣防御効率", "+11.2%"], ["対魔獣攻撃力", "+20.2%"], ["対魔獣素材倍化率", "+3.3%"]], "mats": [["bomb-jelly", 72], ["bomb-orb", 36], ["wax", 18], ["enrich-sprout", 1]], "gold": "154,412", "sub": 2}], "max": 6}, {"key": "princess", "n": "プリンセスステップ(聖剣伝説)", "part": "脚部", "gr": [{"p": "6,500", "main": [["行軍速度", "+2.0%"], ["対魔獣攻撃力", "+13.0%"], ["対魔獣素材倍化率", "+2.0%"]], "mats": [["sd-hide", 36], ["sd-bone", 18], ["copper", 9]], "gold": "102,942", "sub": 1}, {"p": "8,125", "main": [["行軍速度", "+2.5%"], ["対魔獣攻撃力", "+16.2%"], ["対魔獣素材倍化率", "+2.5%"]], "mats": [["sd-hide", 11], ["sd-bone", 6], ["copper", 3]], "gold": "30,883", "sub": 1}, {"p": "9,750", "main": [["行軍速度", "+3.0%"], ["対魔獣攻撃力", "+19.5%"], ["対魔獣素材倍化率", "+3.0%"]], "mats": [["sd-hide", 22], ["sd-bone", 11], ["copper", 6]], "gold": "61,765", "sub": 1}, {"p": "11,375", "main": [["行軍速度", "+3.5%"], ["対魔獣攻撃力", "+22.7%"], ["対魔獣素材倍化率", "+3.5%"]], "mats": [["sd-hide", 33], ["sd-bone", 17], ["copper", 9]], "gold": "92,648", "sub": 1}, {"p": "13,000", "main": [["行軍速度", "+4.0%"], ["対魔獣攻撃力", "+26.0%"], ["対魔獣素材倍化率", "+4.0%"]], "mats": [["sd-hide", 44], ["sd-bone", 22], ["copper", 11], ["enrich-sprout", 1]], "gold": "123,530", "sub": 2}], "max": 5}, {"key": "bag", "n": "ビーチ痛バッグ", "part": "装飾", "gr": [{"p": "7,500", "main": [["対宝庫攻撃力", "+26.0%"], ["攻撃力", "+9.0%"], ["水属性リーダー攻撃力", "+6.5%"]], "mats": [["clay", 14], ["copper", 7], ["bp-pool", 4]], "gold": "147,059", "sub": 1}, {"p": "9,375", "main": [["対宝庫攻撃力", "+32.5%"], ["攻撃力", "+11.2%"], ["水属性リーダー攻撃力", "+8.1%"]], "mats": [["clay", 5], ["copper", 3], ["bp-pool", 2]], "gold": "44,118", "sub": 1}, {"p": "11,250", "main": [["対宝庫攻撃力", "+39.0%"], ["攻撃力", "+13.5%"], ["水属性リーダー攻撃力", "+9.7%"]], "mats": [["clay", 9], ["copper", 5], ["bp-pool", 3]], "gold": "88,236", "sub": 1}, {"p": "13,125", "main": [["対宝庫攻撃力", "+45.5%"], ["攻撃力", "+15.7%"], ["水属性リーダー攻撃力", "+11.3%"]], "mats": [["clay", 13], ["copper", 7], ["bp-pool", 4]], "gold": "132,353", "sub": 1}, {"p": "15,000", "main": [["対宝庫攻撃力", "+52.0%"], ["攻撃力", "+18.0%"], ["水属性リーダー攻撃力", "+13.0%"]], "mats": [["clay", 17], ["copper", 9], ["bp-pool", 5], ["enrich-sprout", 1]], "gold": "176,471", "sub": 2}, {"p": "16,875", "main": [["対宝庫攻撃力", "+58.5%"], ["攻撃力", "+20.2%"], ["水属性リーダー攻撃力", "+14.6%"]], "mats": [["clay", 28], ["copper", 14], ["bp-pool", 8], ["enrich-sprout", 1]], "gold": "220,589", "sub": 2}], "max": 6}, {"key": "grudge", "n": "グラッジホールダー", "part": "武器", "gr": [{"p": "6,500", "main": [["採集量", "+5.0%"], ["行軍速度", "+1.5%"]], "mats": [["leather", 14], ["feather", 7], ["adamant", 7], ["sq-choco", 4]], "gold": "102,942", "sub": 1}, {"p": "8,125", "main": [["採集量", "+6.2%"], ["行軍速度", "+1.8%"]], "mats": [["leather", 5], ["feather", 3], ["adamant", 3], ["sq-choco", 2]], "gold": "30,883", "sub": 1}, {"p": "9,750", "main": [["採集量", "+7.5%"], ["行軍速度", "+2.2%"]], "mats": [["leather", 9], ["feather", 5], ["adamant", 5], ["sq-choco", 3]], "gold": "61,765", "sub": 1}, {"p": "11,375", "main": [["採集量", "+8.7%"], ["行軍速度", "+2.6%"]], "mats": [["leather", 13], ["feather", 7], ["adamant", 7], ["sq-choco", 4]], "gold": "92,648", "sub": 1}, {"p": "13,000", "main": [["採集量", "+10.0%"], ["行軍速度", "+3.0%"]], "mats": [["leather", 17], ["feather", 9], ["adamant", 9], ["sq-choco", 5], ["enrich-sprout", 1]], "gold": "123,530", "sub": 2}, {"p": "14,625", "main": [["採集量", "+11.2%"], ["行軍速度", "+3.3%"]], "mats": [["leather", 28], ["feather", 14], ["adamant", 14], ["sq-choco", 8], ["enrich-sprout", 1]], "gold": "154,412", "sub": 2}], "max": 6}, {"key": "oboro", "n": "朧の短弓", "part": "武器", "gr": [{"p": "7,500", "main": [["採集量", "+6.5%"], ["行軍速度", "+2.0%"]], "mats": [["lime", 18], ["wax", 9], ["wool", 9], ["bp-happy", 5]], "gold": "147,059", "sub": 1}, {"p": "9,375", "main": [["採集量", "+8.1%"], ["行軍速度", "+2.5%"]], "mats": [["lime", 6], ["wax", 3], ["wool", 3], ["bp-happy", 2]], "gold": "44,118", "sub": 1}, {"p": "11,250", "main": [["採集量", "+9.7%"], ["行軍速度", "+3.0%"]], "mats": [["lime", 11], ["wax", 6], ["wool", 6], ["bp-happy", 3]], "gold": "88,236", "sub": 1}, {"p": "13,125", "main": [["採集量", "+11.3%"], ["行軍速度", "+3.5%"]], "mats": [["lime", 17], ["wax", 9], ["wool", 9], ["bp-happy", 5]], "gold": "132,353", "sub": 1}, {"p": "15,000", "main": [["採集量", "+13.0%"], ["行軍速度", "+4.0%"]], "mats": [["lime", 22], ["wax", 11], ["wool", 11], ["bp-happy", 6], ["enrich-sprout", 1]], "gold": "176,471", "sub": 2}, {"p": "16,875", "main": [["採集量", "+14.6%"], ["行軍速度", "+4.5%"]], "mats": [["lime", 36], ["wax", 18], ["wool", 18], ["bp-happy", 10], ["enrich-sprout", 1]], "gold": "220,589", "sub": 2}], "max": 6}, {"key": "rookie", "n": "ルーキーダガー", "part": "武器", "gr": [{"p": "3,000", "main": [["対魔獣攻撃力", "+8.0%"], ["対魔獣獲得経験値", "+1.5%"], ["対宝庫攻撃力", "+4.5%"]], "mats": [["clay", 6], ["leather", 3]], "gold": "20,589", "sub": 1}, {"p": "3,750", "main": [["対魔獣攻撃力", "+10.0%"], ["対魔獣獲得経験値", "+1.8%"], ["対宝庫攻撃力", "+5.6%"]], "mats": [["clay", 2], ["leather", 1]], "gold": "6,177", "sub": 1}, {"p": "4,500", "main": [["対魔獣攻撃力", "+12.0%"], ["対魔獣獲得経験値", "+2.2%"], ["対宝庫攻撃力", "+6.7%"]], "mats": [["clay", 4], ["leather", 2]], "gold": "12,353", "sub": 1}, {"p": "5,250", "main": [["対魔獣攻撃力", "+14.0%"], ["対魔獣獲得経験値", "+2.6%"], ["対宝庫攻撃力", "+7.8%"]], "mats": [["clay", 6], ["leather", 3]], "gold": "18,530", "sub": 1}, {"p": "6,000", "main": [["対魔獣攻撃力", "+16.0%"], ["対魔獣獲得経験値", "+3.0%"], ["対宝庫攻撃力", "+9.0%"]], "mats": [["clay", 8], ["leather", 4]], "gold": "24,706", "sub": 2}, {"p": "6,750", "main": [["対魔獣攻撃力", "+18.0%"], ["対魔獣獲得経験値", "+3.3%"], ["対宝庫攻撃力", "+10.1%"]], "mats": [["clay", 12], ["leather", 6]], "gold": "30,883", "sub": 2}], "max": 6}];
