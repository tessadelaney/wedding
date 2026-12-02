var RSVP_URL = 'https://script.google.com/macros/s/AKfycbwerzsV9Gsp-Y_NRowvjCITSyapN7tUb_CFSkKPpfq8FdYe7D1AY7e7LtJihyw6jbzh7Q/exec';
var DATA = {"photos": ["img/hero-walk.jpg", "img/heart-hands.jpg", "img/store-aisle.jpg", "img/rocks-holding-hands.jpg", "img/desert-walk.jpg", "img/desert-hug.jpg", "img/bw-rocks-sit.jpg", "img/canopy.jpg", "img/veil-kiss.jpg", "img/cups-heart.jpg", "img/film-sit.jpg", "img/ice-hug.jpg", "img/curb.jpg", "img/bw-heart.jpg", "img/film-hearts.jpg", "img/carry.jpg", "img/bw-laugh.jpg", "img/sunset-walk.jpg", "img/sunset-hug.jpg", "img/ice-hearts.jpg", "img/pride.jpg", "img/snacks-curb.jpg", "img/uhaul.jpg", "img/bw-veil.jpg", "img/bw-exit.jpg", "img/toward-canopy.jpg", "img/price-sign.jpg", "img/finally-sign.jpg"], "arch": [{"t": "THE CELESTIAL MYSTIC", "tag": "1920s s\u00e9ance glamour. You arrive like a prophecy: beaded fringe, crushed velvet, something that catches the candlelight.", "chips": ["#2A3270", "#6B4BB0", "#CBBDF2", "#E8E3F5"], "tex": ["img/tex-velvet-plum.jpg", "img/tex-lavender.jpg", "img/tex-gold-quatrefoil.jpg"], "pieces": ["Beaded fringe that moves when you do \u2014 dress, jacket, or waistcoat", "Crushed velvet in midnight blue or violet", "Star and moon jewelry, the more the better", "A dramatic shawl or cape for the desert night"], "qy": "vintage beaded fringe"}, {"t": "OLD HOLLYWOOD ICON", "tag": "Satin, gloves, and a good side (every side). You dress like the final scene of a movie they don't make anymore.", "chips": ["#F1E4CC", "#FFF1EC", "#D7262B", "#4E0B17"], "tex": ["img/tex-ivory-moire.jpg", "img/tex-crimson-velvet.jpg", "img/tex-damask.jpg"], "pieces": ["Liquid satin \u2014 a slip gown, smoking jacket, or sharp tux", "Opera gloves. Yes, really.", "A red lip, slicked waves, or both", "A faux-fur stole or a veiled something"], "qy": "vintage satin formal"}, {"t": "THE RHINESTONE COWPOKE", "tag": "Rhinestones meet the rodeo. You two-step into the room and the room two-steps back.", "chips": ["#EBA9B2", "#6F8FD8", "#C19A6B", "#D7262B"], "tex": ["img/tex-pink-suede.jpg", "img/tex-red-linen.jpg", "img/tex-gold-quatrefoil.jpg"], "pieces": ["A rhinestone western shirt or embroidered suit", "Suede fringe that swings on the dance floor", "Boots you can actually dance in", "A bolo tie or a hat with a story"], "qy": "vintage rhinestone western"}, {"t": "NEON ROADSIDE ROYALTY", "tag": "Camp, color, and zero apologies. The gas station lights were your runway rehearsal.", "chips": ["#B01E5E", "#D7262B", "#C5D631", "#F3D5D6"], "tex": ["img/tex-harlequin.jpg", "img/tex-pink-suede.jpg", "img/tex-crimson-velvet.jpg"], "pieces": ["Sequins, vinyl, or both at once", "One impossible color, head to toe", "An 80s prom look worn completely sincerely", "Accessories that count as conversation starters"], "qy": "vintage sequin"}, {"t": "NEPOBABY NATIONAL TREASURE", "tag": "You were simply born fabulous, darling. Liza energy: sequins, lashes, and a finale number nobody scheduled.", "chips": ["#120406", "#C9C9C9", "#D7262B", "#B01E5E"], "tex": ["img/tex-crimson-velvet.jpg", "img/tex-gold-quatrefoil.jpg", "img/tex-harlequin.jpg"], "pieces": ["A sequined shift, or a tux worn like you invented it", "Lashes that enter the room before you do", "A bowler, beret, or something worn at an angle", "Jazz hands. They cost nothing."], "qy": "vintage 70s sequin"}, {"t": "MX. AMERICA", "tag": "Traditional glamour, played completely straight. The gown. The gloves. The wave you practiced in the mirror.", "chips": ["#FFF8EE", "#EBA9B2", "#A9CDEB", "#D7262B"], "tex": ["img/tex-ivory-moire.jpg", "img/tex-damask.jpg", "img/tex-lavender.jpg"], "pieces": ["A full-skirted gown or white-tie tails \u2014 the classics, no irony", "Tulle, chiffon, or a train you have to manage", "A tiara, a sash, or long white gloves", "Elbow, elbow, wrist, wrist"], "qy": "vintage ball gown"}, {"t": "QUEEN OF DISCO", "tag": "Four-on-the-floor glamour. Lam\u00e9, shimmer, and hair with its own gravitational pull.", "chips": ["#D4AF37", "#B87333", "#B01E5E", "#2A0F2E"], "tex": ["img/tex-gold-quatrefoil.jpg", "img/tex-pink-suede.jpg", "img/tex-velvet-plum.jpg"], "pieces": ["Gold or silver lam\u00e9 that catches every light in the room", "A jumpsuit cut for the dance floor", "Body glitter, treated as a neutral", "Hair that needs its own invitation"], "qy": "vintage gold lame disco"}, {"t": "A NIGHT AT THE ROXBURY", "tag": "Shiny suits, open collars, and a head-bob you can hold for four straight hours.", "chips": ["#2E2E38", "#C9C9C9", "#B01E5E", "#4E0B17"], "tex": ["img/tex-crimson-velvet.jpg", "img/tex-red-linen.jpg", "img/tex-pink-suede.jpg"], "pieces": ["A shiny suit \u2014 sharkskin, satin, or gloriously questionable", "Collar open exactly one button too far", "A chain or a medallion with confidence", "A head-bob you can commit to all night"], "qy": "vintage metallic suit"}, {"t": "ZIGGY STARDUST", "tag": "Glam from another planet. Metallics, one bold streak of color, shoulders that defy physics.", "chips": ["#D7262B", "#6F8FD8", "#C9C9C9", "#F3D5D6"], "tex": ["img/tex-harlequin.jpg", "img/tex-gold-quatrefoil.jpg", "img/tex-lavender.jpg"], "pieces": ["Metallic everything \u2014 lam\u00e9, vinyl, moon boots", "One bold streak of face color (glitter counts)", "Shoulders with architectural ambition", "Platform boots you can still dance in"], "qy": "vintage glam rock metallic"}], "qs": [{"q": "It's midnight at Love's. What do you grab?", "m": [0, 1, 2, 3], "o": ["A deck of tarot-looking playing cards", "Cherry-red lipstick from the checkout rack", "Beef jerky and a scratch ticket", "The biggest blue-raspberry slushie they sell"]}, {"q": "Pick a texture:", "m": [0, 1, 2, 6], "o": ["Crushed velvet", "Liquid satin", "Suede fringe", "Gold lam\u00e9"]}, {"q": "Your horoscope for the wedding weekend reads:", "m": [0, 1, 2, 5], "o": ["\u201cThe stars have been waiting for you.\u201d", "\u201cYou will be photographed from your good side.\u201d", "\u201cFortune favors the bold and the bedazzled.\u201d", "\u201cThe crown was always yours.\u201d"]}, {"q": "Dream dance-floor moment:", "m": [6, 4, 8, 7], "o": ["The hustle, executed flawlessly", "The big finale number, performed from a chair", "A move that has not yet reached this planet", "A synchronized head-bob with two total strangers"]}, {"q": "Pick a color story:", "m": [0, 3, 4, 8], "o": ["Midnight blue, violet and silver", "Hot pink, red and chartreuse", "Black, silver sparkle and one red heart", "Electric blue, silver and flame red"]}, {"q": "Your entrance to the reception:", "m": [3, 5, 7, 6], "o": ["Doors kicked open, perfectly timed to the bass drop", "Waving \u2014 elbow, elbow, wrist, wrist", "Flanked by two friends, all three heads bobbing in sync", "Last to arrive, first on the dance floor"]}, {"q": "Pick your stage:", "m": [4, 5, 7, 8], "o": ["A Broadway spotlight, just for you", "A pageant runway with a live orchestra", "The club floor, velvet rope behind you", "A sold-out stadium on Mars"]}]};

(function(){
var $=function(id){return document.getElementById(id)};
// ---- curtain + sparkle trail
var cur=$('curtain'),i=0,last=0,cols=['#FFFFFF','#FFE98A','#FFB3D1','#CDB8FF'];
cur.addEventListener('mousemove',function(e){
  var now=Date.now(); if(now-last<40)return; last=now;
  var sp=document.createElement('span'); sp.className='spark '+(i%2?'a':'b');
  var sz=8+Math.round(Math.random()*10);
  sp.style.cssText='left:'+Math.round(e.clientX+(Math.random()*16-8))+'px;top:'+Math.round(e.clientY+(Math.random()*16-4))+'px;width:'+sz+'px;height:'+sz+'px;color:'+cols[i%4];
  sp.innerHTML='<svg viewBox="0 0 24 24" width="100%" height="100%" fill="currentColor"><path d="M12 0c1 7 4 10 12 12-8 2-11 5-12 12-1-7-4-10-12-12 8-2 11-5 12-12z"/></svg>';
  cur.appendChild(sp); i++; setTimeout(function(){sp.remove()},1000);
});
$('enterBtn').addEventListener('click',function(){cur.classList.add('opening');setTimeout(function(){cur.remove()},1400)});
// ---- modals
function open(id){$(id).style.display='block';document.body.style.overflow='hidden'}
function closeAll(){['m-timeline','m-montage','m-graph','m-quiz'].forEach(function(id){var el=$(id);if(el)el.style.display='none'});document.body.style.overflow='';stopMg()}
document.addEventListener('click',function(e){var t=e.target.closest('[data-close]');if(t)closeAll()});
$('btnTimeline').addEventListener('click',function(){open('m-timeline')});
$('btnGraph').addEventListener('click',function(){open('m-graph')});
// ---- montage
var mgT=null,mgI=0;
function stopMg(){if(mgT){clearInterval(mgT);mgT=null}}
$('btnMontage').addEventListener('click',function(){
  mgI=0;open('m-montage');show();
  mgT=setInterval(function(){mgI=(mgI+1)%DATA.photos.length;show()},800);
  function show(){var im=$('mgImg');im.style.animation='none';void im.offsetWidth;im.style.animation='';im.src=DATA.photos[mgI];$('mgCount').textContent=(mgI+1)+' / '+DATA.photos.length}
});
// ---- quiz
var qIdx=0,qT=[];
function qStart(){qIdx=0;qT=[0,0,0,0,0,0,0,0,0];qRender()}
function qRender(){
  if(qIdx<DATA.qs.length){
    $('qAsk').style.display='flex';$('qRes').style.display='none';
    var q=DATA.qs[qIdx];$('qProg').textContent=(qIdx+1)+' / '+DATA.qs.length;$('qText').textContent=q.q;
    for(var k=0;k<4;k++)$('qo'+(k+1)).textContent=q.o[k];
  }else{
    var best=0;for(var k=1;k<DATA.arch.length;k++)if(qT[k]>qT[best])best=k;
    var a=DATA.arch[best];
    $('qAsk').style.display='none';$('qRes').style.display='flex';
    $('rTitle').textContent=a.t;$('rTag').textContent=a.tag;
    for(var k=0;k<4;k++){$('rC'+(k+1)).style.background=a.chips[k];$('rP'+(k+1)).textContent=a.pieces[k]}
    for(var k=0;k<3;k++)$('rT'+(k+1)).src=a.tex[k];
    $('rThred').href='https://www.thredup.com/search?query='+encodeURIComponent(a.qy);
    $('rTrr').href='https://www.therealreal.com/search?keywords='+encodeURIComponent(a.qy);
    $('rEbay').href='https://www.ebay.com/sch/i.html?_nkw='+encodeURIComponent(a.qy);
  }
}
$('btnQuiz').addEventListener('click',function(){qStart();open('m-quiz')});
$('btnRetake').addEventListener('click',qStart);
document.querySelectorAll('[data-qi]').forEach(function(b){b.addEventListener('click',function(){qT[DATA.qs[qIdx].m[+b.dataset.qi]]++;qIdx++;qRender()})});
// ---- RSVP (single combined send; live when RSVP_URL is set)
var RS={step:'find',q:'',zip:'',nf:false,busy:false,house:null,ans:{},meals:{},al:{},alOpen:{},pn:{},sentAll:false,err:false,song:''};
var DEFS=[
 {id:'welcome',label:'Welcome Party',when:'Fri 2/26 · 5–9 pm · Greg & Jeri’s',color:'#4A1028',yes:'Yes',no:'No'},
 {id:'wedding',label:'The Wedding',when:'Sat 2/27 · 5 pm · Stillwell House',color:'#D7262B',yes:'Joyfully, yes',no:'Sadly, no'},
 {id:'brunch',label:'Sunday Brunch',when:'Sun 2/28 · 11:30 am · Tessa & Delaney’s · 2902 E Calle Glorietta',color:'#A9B41F',yes:'Yes',no:'No'}
];
var box=$('rsBox');
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function isPlus(n){return /^(plus\s*.?one|\+\s*1|guest)$/i.test(String(n).trim())}
function disp(n){return isPlus(n)?((RS.pn[n]||'').trim()||'Your +1'):n}
function unsend(){RS.sentAll=false;RS.err=false}
function rsRender(){
  var h='';
  if(RS.step==='find'){
    h='<div style="display:flex;flex-direction:column;gap:18px">'
     +'<p style="margin:0;font-size:17px;line-height:1.5">Type your full name as it’s on your invitation and your whole crew will come up.</p>'
     +'<div style="display:flex;flex-direction:column;gap:2px"><label for="rs-name" class="meta">Your full name</label><input id="rs-name" class="field" type="text" autocomplete="name"></div>'
     +'<div style="display:flex;flex-direction:column;gap:2px"><label for="rs-zip" class="meta">Your ZIP code</label><input id="rs-zip" class="field" type="text" inputmode="numeric" autocomplete="postal-code"></div>'
     +(RS.nf?'<p style="margin:0;font-size:14px;color:#B0141B">We couldn’t find that name + ZIP. Try it the way it’s on your invitation envelope, or text Delaney.</p>':'')
     +(RS.busy?'<p style=\"margin:0;font-size:14px;color:#B0141B\">Lots of traffic right now — give it a minute and try again.</p>':'')
     +'<button type="button" id="rs-go" style="align-self:flex-start;min-height:52px;padding:0 36px;border:0;background:#4E0B17;color:#FFF8EE;font-family:Jost,system-ui,sans-serif;font-size:12px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;cursor:pointer">Find my invitation</button></div>';
    box.innerHTML=h;
    var inp=$('rs-name');inp.value=RS.q;inp.addEventListener('input',function(){RS.q=inp.value});
    var zin=$('rs-zip');zin.value=RS.zip;zin.addEventListener('input',function(){RS.zip=zin.value});
    $('rs-go').addEventListener('click',function(){
      var q=RS.q.trim(), zip=RS.zip.trim();
      RS.busy=false;if(q.split(/\s+/).length<2||!/^\d{5}$/.test(zip)){RS.nf=true;rsRender();return}
      var open=function(house){RS.step='form';RS.nf=false;RS.house=house;RS.ans={};RS.meals={};RS.al={};RS.alOpen={};RS.pn={};RS.sentAll=false;RS.err=false;rsRender()};
      if(!RSVP_URL){open({name:'Fallon & Grant',guests:['Fallon','Grant','Plus One']});return}
      var btn=$('rs-go');btn.textContent='Looking…';btn.disabled=true;
      fetch(RSVP_URL+'?name='+encodeURIComponent(q)+'&zip='+encodeURIComponent(zip)).then(function(r){return r.json()}).then(function(j){
        if(j&&j.found){open({name:j.household,guests:j.guests})}else if(j&&j.busy){RS.busy=true;RS.nf=false;rsRender()}else{RS.nf=true;RS.busy=false;rsRender()}
      }).catch(function(){RS.nf=true;rsRender()});
    });
    return;
  }
  var totalLeft=0;
  h='<div style="display:flex;flex-direction:column;gap:26px">'
   +'<div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap"><span class="wcrc" style="font-size:34px;line-height:1;text-transform:uppercase">'+esc(RS.house.name)+'</span><button type="button" id="rs-restart" style="background:none;border:0;padding:0;min-height:44px;color:#4E0B17;font-family:Jost,system-ui,sans-serif;font-size:13px;text-decoration:underline;cursor:pointer">Not you?</button></div>';
  RS.house.guests.filter(isPlus).forEach(function(name){
    h+='<div style="display:flex;flex-direction:column;gap:2px"><label class="meta">Bringing a +1? Their full name</label><input class="field" type="text" data-rs="pn" data-k="'+esc(name)+'" placeholder="First and last name"></div>';
  });
  DEFS.forEach(function(d){
    h+='<fieldset style="border:0;border-top:3px solid '+d.color+';margin:0;padding:16px 0 0;display:flex;flex-direction:column;gap:12px"><legend class="meta" style="padding:0 0 4px;font-weight:600">'+d.label+' · '+d.when+'</legend>';
    RS.house.guests.forEach(function(name){
      var k=name+'|'+d.id,v=RS.ans[k],meal=RS.meals[name],showMeal=d.id==='wedding'&&v==='yes';
      if(!v||(showMeal&&!meal))totalLeft++;
      h+='<div style="display:flex;flex-direction:column;gap:10px"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><span style="font-size:17px">'+esc(disp(name))+'</span><div style="display:flex;gap:8px">'
       +'<button type="button" class="choice'+(v==='yes'?' on':'')+'" data-rs="ans" data-k="'+esc(k)+'" data-v="yes">'+d.yes+'</button>'
       +'<button type="button" class="choice'+(v==='no'?' on':'')+'" data-rs="ans" data-k="'+esc(k)+'" data-v="no">'+d.no+'</button></div></div>';
      if(showMeal){
        h+='<div style="display:flex;flex-direction:column;gap:8px;padding-left:12px;border-left:1px solid #4E0B17"><span class="meta">Dinner for '+esc(disp(name))+'</span>'
         +'<button type="button" class="choice'+(meal==='tumbleweed'?' on':'')+'" data-rs="meal" data-k="'+esc(name)+'" data-v="tumbleweed" style="text-align:left;text-transform:none;letter-spacing:0;padding:10px 14px;line-height:1.4"><b style="letter-spacing:.12em;text-transform:uppercase">The Tumbleweed</b><br>A poblano relleno stuffed with an Hola Hemp tamale, with salsa verde, cilantro rice, frijoles negros, and calabacitas.</button>'
         +'<button type="button" class="choice'+(meal==='vegan'?' on':'')+'" data-rs="meal" data-k="'+esc(name)+'" data-v="vegan" style="text-align:left;text-transform:none;letter-spacing:0;padding:10px 14px;line-height:1.4"><b style="letter-spacing:.12em;text-transform:uppercase">Viva Vegan</b><br>Cilantro rice, avocado, nopalitos, frijoles charros, chickpea chorizo, and charred veggies.</button>'
         +'<button type="button" class="choice'+(RS.al[name]?' on':'')+'" data-rs="altoggle" data-k="'+esc(name)+'" style="align-self:flex-start;border-style:dashed">'+(RS.al[name]?'✓ ':'+ ')+'Allergies</button>';
        if(RS.alOpen[name]||RS.al[name]){
          h+='<div style="display:flex;flex-direction:column;gap:2px"><label class="meta">Allergies for '+esc(disp(name))+'</label><input class="field" type="text" data-rs="al" data-k="'+esc(name)+'" placeholder="e.g. tree nuts, sesame"></div>';
        }
        h+='</div>';
      }
      h+='</div>';
    });
    if(d.id==='wedding'){
      h+='<div style="display:flex;flex-direction:column;gap:2px"><label for="rs-song" class="meta">One song that gets you on the dance floor</label><input id="rs-song" class="field" type="text"></div>';
    }
    h+='</fieldset>';
  });
  RS.house.guests.filter(isPlus).forEach(function(name){
    var attending=DEFS.some(function(d){return RS.ans[name+'|'+d.id]==='yes'});
    if(attending&&!(RS.pn[name]||'').trim())totalLeft++;
  });
  var ready=totalLeft===0,sent=RS.sentAll;
  h+='<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap"><button type="button" id="rs-send" '+(ready&&!sent?'':'disabled')+' style="min-height:52px;padding:0 32px;border:0;cursor:pointer;font-family:Jost,system-ui,sans-serif;font-size:12px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;background:'+(sent?'#2F6B2A':(ready?'#4E0B17':'#B9A99A'))+';color:#FFF8EE">'+(sent?'✓ Sent':'Send our RSVP')+'</button>'
   +'<span style="font-size:13px">'+(sent?'Got it — all three events. Change an answer to update it.':(ready?'Ready to send everything.':totalLeft+' answer'+(totalLeft===1?'':'s')+' to go'))+'</span>'
   +(RS.err?'<span style="font-size:13px;color:#B0141B">Hmm, that didn’t go through — try again?</span>':'')
   +'</div></div>';
  box.innerHTML=h;
  $('rs-restart').addEventListener('click',function(){RS.step='find';RS.house=null;rsRender()});
  var song=$('rs-song');if(song){song.value=RS.song;song.addEventListener('input',function(){RS.song=song.value})}
  box.querySelectorAll('[data-rs="al"]').forEach(function(inp){
    inp.value=RS.al[inp.dataset.k]||'';
    inp.addEventListener('input',function(){RS.al[inp.dataset.k]=inp.value;unsend()});
    inp.addEventListener('change',function(){rsRender()});
  });
  box.querySelectorAll('[data-rs="pn"]').forEach(function(inp){
    inp.value=RS.pn[inp.dataset.k]||'';
    inp.addEventListener('input',function(){RS.pn[inp.dataset.k]=inp.value;unsend()});
    inp.addEventListener('change',function(){rsRender()});
  });
  box.querySelectorAll('[data-rs]').forEach(function(b){
    var kind=b.dataset.rs;if(kind==='al'||kind==='pn')return;
    b.addEventListener('click',function(){
      if(kind==='ans'){RS.ans[b.dataset.k]=b.dataset.v;unsend()}
      else if(kind==='meal'){RS.meals[b.dataset.k]=b.dataset.v;unsend()}
      else if(kind==='altoggle'){RS.alOpen[b.dataset.k]=!RS.alOpen[b.dataset.k]}
      rsRender();
    });
  });
  var sendBtn=$('rs-send');
  if(sendBtn)sendBtn.addEventListener('click',function(){
    if(sendBtn.disabled)return;
    if(!RSVP_URL){RS.sentAll=true;rsRender();return}
    sendBtn.textContent='Sending…';sendBtn.disabled=true;
    var posts=DEFS.map(function(d){
      var rows=RS.house.guests.map(function(g){
        return {guest:disp(g)+(isPlus(g)?' (+1)':''),attending:RS.ans[g+'|'+d.id]||'',meal:(d.id==='wedding'?(RS.meals[g]||''):''),allergies:(d.id==='wedding'?(RS.al[g]||''):'')};
      });
      return fetch(RSVP_URL,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({name:RS.q.trim(),zip:RS.zip.trim(),household:RS.house.name,event:d.id,song:(d.id==='wedding'?RS.song:''),rows:rows})}).then(function(r){return r.json()});
    });
    Promise.all(posts).then(function(res){
      if(res.every(function(j){return j&&j.ok})){RS.sentAll=true}else{RS.err=true}
      rsRender();
    }).catch(function(){RS.err=true;rsRender()});
  });
}
rsRender();
})();
