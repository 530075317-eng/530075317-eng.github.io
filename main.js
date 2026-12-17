const $=s=>document.querySelector(s),box=$('dialog'),mail='anniesang3@163.com'
let en=0
const T=(a,b)=>en?b:a
const work=[
['猫头鹰信使全国巡飞','The Owl Messenger Tour','2026 · Harry Potter',[536,566,567,568,569],
'一通电话，一封信。你还记得第一次看哈利·波特的那天吗？','A phone call, a letter. Do you remember the first time you saw Harry Potter?',
'作为项目负责人，我带队为电影 25 周年策划巡展，负责创意提案、选址、装置制作和现场交付。在杭州、青岛、上海、北京等地，粉丝可以走进电话亭拨打魔法号码，也可以把自己的故事投进邮筒。','I led the 25th anniversary tour from pitch and location selection to fabrication and on-site delivery. In Hangzhou, Qingdao, Shanghai and Beijing, fans could dial a magical number or post a letter with a favourite memory.',
'2026 第十届 DMAA 国际数字营销大奖 · 活动策展类金奖','2026 DMAA · Gold in Event Curation'],
['写信给我','Write to me','Shanghai',[]],
['点亮你的魔法树','Light Your Magic Tree','2025 · Harry Potter',[435,437,438,470],
'把一棵虚拟圣诞树种在现实里，会有多少人愿意试一试？','How many people would plant a virtual Christmas tree in the real world?',
'创意来自团队讨论。我负责把它变成一款微信小程序，协调需求、开发、测试和上线。粉丝可以在实景中种树、拍照分享，也能探索 12 家合作伙伴的活动。小程序吸引 5 万多名独立访客，累计浏览超过 145 万次，种下 7.2 万多棵树。','Our team came up with the idea together. I led requirements, development coordination, testing and launch for the WeChat Mini Program. Fans planted and photographed trees and discovered 12 partners. Over 50,000 visitors planted 72,000+ trees across 1.45 million page views.',
'2026 第十七届虎啸奖 · 互动体验类优秀奖','2026 Tiger Roar Awards · Interactive Experience, Excellence'],
['八部电影，一场马拉松','Eight Films, One Marathon','2024 · Harry Potter',[308,373],
'当喜欢同一部电影的人坐满一座影院，观影也成了相认的方式。','A cinema full of people who love the same story is a place to meet your people.',
'我带队将华纳中国的合作从社媒运营拓展到重映活动。上海 BFC 的八部电影观影马拉松，把每部影片变成一站，配上八款限定纪念奖牌。','I grew our work with Warner Bros. China from social media to live events. At Shanghai BFC we turned the eight re-releases into a movie marathon, with a commemorative medal for each film.',
'从学院快闪到重映和巡展，我把线下见面纳入社媒规划。自 2024 年 7 月接手以来，项目统计期内全平台涨粉 118 万。','I built meetups into our social strategy, from house pop-ups to screenings and touring installations. Across platforms, accounts gained 1.18 million followers during the reporting period beginning July 2024.'],
['时光天地的日常','Time, Between Posts','2023 — · TIMEVALLÉE',[],
'一只腕表，从摄影棚到手机屏幕。','A watch, from studio to screen.',
'我负责历峰集团时光天地的社媒规划，协调摄影、设计、文案和投放团队。每月回看内容表现与用户偏好，再决定下一轮选题。','I plan social content for Richemont’s TIMEVALLÉE, coordinating photographers, designers, writers and media buyers. Monthly reviews of audience preferences guide our next editorial choices.',
'跟踪千次展示成本、点击率和单次点击成本，为投放调整提供依据。项目累计品牌曝光超过 1 亿次。','I tracked CPM, click-through rate and cost per click to guide media recommendations. The project generated over 100 million brand impressions.'],
['走进米菲的绘本','Inside Miffy’s Picture Book','2025 · Miffy',[896,964],
'把一本绘本打开，变成一间真的可以喝咖啡的店。','Open a picture book and find a café you can actually sit in.',
'我独立比稿赢得米菲的中国市场业务，定期与海外团队对接。参与上海 BFC 米菲 70 周年展和主题咖啡快闪，把绘本场景、角色互动与限定周边带到线下。','I won the Miffy account in a competitive pitch and work with the overseas team. For the 70th anniversary exhibition and pop-up café at Shanghai BFC, we brought picture-book scenes, meet-and-greets and limited editions into the same space.',
'自 2025 年 6 月开始运营，统计期内全平台涨粉近 20 万。','Across platforms, Miffy gained nearly 200,000 followers in the reporting period starting June 2025.']]
const pos=[[18,30,19,29,-13,19,25,34],[52,18,12,18,7,52,19,22],[82,32,16,25,11,83,27,27],[25,73,17,26,-11,17,68,28],[49,79,12,20,16,49,76,23],[78,72,18,29,12,81,67,30]]
function art(i){return '<span class="art" style="--pos:'+i%3*50+'% '+(i>2?100:0)+'%"></span>'}
function btn(i,t){return '<button onclick="openPage('+i+')">'+t+'</button>'}
for(let i=0;i<9;i++)$('#logo').innerHTML+='<ellipse cx="0" cy="-9" rx="4.6" ry="10" transform="rotate('+i*40+')" fill="none" stroke="#254de5" stroke-width="1.3"/>'
function language(n){
 en=n;document.documentElement.lang=en?'en':'zh-CN'
 document.querySelectorAll('.lang button').forEach((b,i)=>b.classList.toggle('active',i===n))
 $('nav').innerHTML=btn(7,T('作品','Work'))+btn(6,T('关于','About'))+btn(1,T('联系','Contact'))
 $('.role').textContent=T('品牌营销　·　线下体验　·　互动产品','Brand Marketing   ·   Live Experiences   ·   Digital Products')
 $('#objects').innerHTML=pos.map(([x,y,s,v,a,l,t,m],i)=>'<button class="obj" aria-label="'+work[i][n]+'" onclick="openPage('+i+')" style="--x:'+x+'%;--y:'+y+'%;--s:'+s+'vw;--v:'+v+'vh;--a:'+a+'deg;--l:'+l+'%;--t:'+t+'%;--m:'+m+'vw">'+art(i)+'<em>'+work[i][n]+'</em></button>').join('')
 $('.views').innerHTML=btn(7,'<svg viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.6"><path d="M1 4H19M1 10H19M1 16H19"/></svg>'+T('作品目录','Index'))+'<a href="Annie-Sang.pdf" download>'+T('简历 PDF','CV PDF')+'</a>'
 $('#hint').textContent=T('轻触一件物品，打开它的故事','Touch an object to open its story')
}
const links=()=>'<div class="links"><a href="mailto:'+mail+'">'+mail+'</a><a download href="Annie-Sang.pdf">'+T('下载简历','Download CV')+'</a></div>'
function openPage(i){
 let html=''
 if(i===7)html='<h2>'+T('作品目录','Selected work')+'</h2>'+[0,2,3,5,4].map(k=>'<button class="row" onclick="openPage('+k+')">'+art(k)+work[k][en]+'<small>'+work[k][2]+'</small></button>').join('')
 else if(i===6)html='<small>Shanghai · Grizzly Interactive</small><h2>'+T('你好，我是桑安妮。','Hi, I’m Annie.')+'</h2><p>'+T('我喜欢把网上的共同爱好，变成现实里可以见面的理由。2023 年加入 Grizzly，从客户执行晋升为客户经理，带领 9 人以上的跨职能团队。','I like turning shared interests online into reasons to meet in person. I joined Grizzly in 2023 and grew from Account Executive to Account Manager, leading a cross-functional team of nine or more.')+'</p><p>'+T('我独立比稿赢得米菲和小羊肖恩，直接对接华纳中国区，负责时光天地的内容运营。任内到期客户续约率 100%。约一半的工作用英语完成，包括与海外团队开会、提案和复盘。','I won the Miffy and Shaun the Sheep accounts, work directly with Warner Bros. China and manage TIMEVALLÉE content. Every client up for renewal renewed. Around half of my work is in English, including pitches and reviews.')+'</p><p>'+T('我在探索 AI 如何辅助提案，也在 VS Code 里尝试用 AI 做原型。期待品牌营销、产品营销和互动产品方向的机会。','I use AI to help prepare pitches and experiment with prototyping in VS Code. I’m interested in brand marketing, product marketing and interactive products.')+'</p>'+links()
 else if(i===1)html='<div style="width:140px;mix-blend-mode:multiply">'+art(1)+'</div><h2>'+T('给安妮写封信','Write to Annie')+'</h2><p>'+T('我在上海，欢迎聊聊工作机会、品牌合作，或一场你还记得的展览。','Based in Shanghai. Tell me about an opening, a collaboration, or an exhibition you still think about.')+'</p>'+links()
 else{const w=work[i];html='<small>'+w[2]+'</small><h2>'+w[en]+'</h2><p>'+w[4+en]+'</p><figure>'+w[3].map((j,k)=>'<img src="'+j+'.jpg" alt="'+w[en]+' '+(k+1)+'">').join('')+'</figure><p>'+w[6+en]+'</p><p>'+w[8+en]+'</p><div class="links">'+btn(7,T('作品目录','Index'))+btn(1,T('联系我','Contact'))+'</div>'}
 $('article').innerHTML=html;box.setAttribute('aria-label',$('h2').textContent);if(!box.open)box.showModal();box.scrollTop=0;$('.bar button').focus()
}
box.onclick=e=>{if(e.target===box)box.close()}
function tick(){$('time').textContent='Shanghai '+new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit'})}
language(0);tick();setInterval(tick,15000)
