// Utilities
const $ = (q) => document.querySelector(q);
const $$ = (q) => Array.from(document.querySelectorAll(q));

// Year
$('#year').textContent = new Date().getFullYear();

// Live counter (simple pulse around base value)
(function liveCounter(){
	const base = 12614;
	const span = $('#liveCount');
	let tick = 0;
	function update(){
		const oscillation = Math.round(Math.sin(tick/10) * 25 + Math.random()*10);
		span.textContent = ` (~${base + oscillation})`;
		tick++;
	}
	update();
	setInterval(update, 1200);
})();

// Build hero 20-segment wheel (slow rotate)
(function buildHeroWheel(){
	const segContainer = $('#heroSegments');
	if(!segContainer) return;
	const labels = ['0x','1x','2x','0x','1x','0.5x','2x','10x','1x','0x','2x','20x','0x','1.5x','3x','0x','2x','1x','0.5x','2x'];
	const colors = ['#2ee6a6','#ffd166','#ef476f','#06d6a0','#118ab2','#8338ec','#ff7a18','#7bdff2','#b2f7ef','#f7d6e0'];
	const segCount = labels.length; const segAngle = 360/segCount; const rOuter = 100; const rInner = 26;
	for(let i=0;i<segCount;i++){
		const start = (-90) + i*segAngle; const end = start + segAngle; const largeArc = segAngle>180?1:0;
		const sx = rInner*Math.cos(start*Math.PI/180); const sy = rInner*Math.sin(start*Math.PI/180);
		const ex = rOuter*Math.cos(end*Math.PI/180); const ey = rOuter*Math.sin(end*Math.PI/180);
		const ox = rOuter*Math.cos(start*Math.PI/180); const oy = rOuter*Math.sin(start*Math.PI/180);
		const ix = rInner*Math.cos(end*Math.PI/180); const iy = rInner*Math.sin(end*Math.PI/180);
		const path = document.createElementNS('http://www.w3.org/2000/svg','path');
		path.setAttribute('d', `M ${sx} ${sy} L ${ox} ${oy} A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${ex} ${ey} L ${ix} ${iy} A ${rInner} ${rInner} 0 ${largeArc} 0 ${sx} ${sy} Z`);
		path.setAttribute('fill', colors[i%colors.length]); path.setAttribute('stroke','rgba(0,0,0,.25)'); path.setAttribute('stroke-width','0.8');
		segContainer.appendChild(path);
	}
})();

// Build 20-segment SVG wheel with labels (interactive preview)
(function buildSvgWheel(){
	const segContainer = $('#segments');
	const group = $('#wheelGroup');
	if(!segContainer || !group) return;
	const labels = ['0x','1x','2x','0x','1x','0.5x','2x','10x','1x','0x','2x','20x','0x','1.5x','3x','0x','2x','1x','0.5x','2x'];
	const colors = ['#2ee6a6','#ffd166','#ef476f','#06d6a0','#118ab2','#8338ec','#ff7a18','#7bdff2','#b2f7ef','#f7d6e0'];
	const segCount = labels.length; // 20
	const segAngle = 360/segCount; // 18deg
	for(let i=0;i<segCount;i++){
		const start = (-90) + i*segAngle; // start from top (pointer)
		const end = start + segAngle;
		const largeArc = segAngle > 180 ? 1 : 0;
		const rOuter = 100;
		const rInner = 20;
		const sx = rInner * Math.cos(start*Math.PI/180);
		const sy = rInner * Math.sin(start*Math.PI/180);
		const ex = rOuter * Math.cos(end*Math.PI/180);
		const ey = rOuter * Math.sin(end*Math.PI/180);
		const ox = rOuter * Math.cos(start*Math.PI/180);
		const oy = rOuter * Math.sin(start*Math.PI/180);
		const ix = rInner * Math.cos(end*Math.PI/180);
		const iy = rInner * Math.sin(end*Math.PI/180);
		const path = document.createElementNS('http://www.w3.org/2000/svg','path');
		const d = `M ${sx} ${sy} L ${ox} ${oy} A ${rOuter} ${rOuter} 0 ${largeArc} 1 ${ex} ${ey} L ${ix} ${iy} A ${rInner} ${rInner} 0 ${largeArc} 0 ${sx} ${sy} Z`;
		path.setAttribute('d', d);
		path.setAttribute('fill', colors[i % colors.length]);
		path.setAttribute('stroke', 'rgba(0,0,0,.25)');
		path.setAttribute('stroke-width', '0.8');
		segContainer.appendChild(path);
		// label
		const text = document.createElementNS('http://www.w3.org/2000/svg','text');
		const mid = start + segAngle/2;
		const tx = 62 * Math.cos(mid*Math.PI/180);
		const ty = 62 * Math.sin(mid*Math.PI/180);
		text.setAttribute('x', tx);
		text.setAttribute('y', ty);
		text.setAttribute('fill', '#fff');
		text.setAttribute('font-size', '8');
		text.setAttribute('font-weight', '700');
		text.setAttribute('text-anchor', 'middle');
		text.setAttribute('alignment-baseline', 'middle');
		text.textContent = labels[i];
		segContainer.appendChild(text);
	}
})();

// Preview precise spin for SVG wheel via Spin button
(function svgSpin(){
	const group = $('#wheelGroup');
	const btn = $('#spinBtn');
	if(!group || !btn) return;
	let current = 0; // deg
	let spinning = false;
	const totalSegments = 20; // match labels
	const segSize = 360/totalSegments; // 18
	btn.addEventListener('click', ()=>{
		if(spinning) return;
		spinning = true;
		const targetIndex = Math.floor(Math.random()*totalSegments);
		const centerFromTop = targetIndex * segSize + segSize/2; // deg clockwise from top
		const desired = current + 360*5 + centerFromTop; // 5 full spins + offset
		group.style.transition = 'transform 3.6s cubic-bezier(.2,.8,.2,1)';
		group.style.transform = `rotate(${desired}deg)`;
		current = desired;
		setTimeout(()=>{ spinning = false; burstConfetti(btn); }, 3800);
	});
})();

// Bet chip selection
(function chips(){
	const chips = $$('.chip');
	chips.forEach(c => c.addEventListener('click', (e)=>{
		chips.forEach(x => x.classList.remove('active'));
		e.currentTarget.classList.add('active');
	}));
})();

// Cursor glow follower
(function cursorGlow(){
	const glow = $('#cursor-glow');
	if(!glow) return;
	document.addEventListener('mousemove', (e)=>{
		glow.style.left = e.clientX + 'px';
		glow.style.top = e.clientY + 'px';
	});
	['.btn', '.preview-wheel', '.wheel-svg', '#spinBtn'].forEach(sel=>{
		$$(`${sel}`).forEach(el=>{
			el.addEventListener('mouseenter', ()=> glow.style.opacity = '0.95');
			el.addEventListener('mouseleave', ()=> glow.style.opacity = '0.5');
		});
	});
})();

// Confetti effect (lightweight)
function burstConfetti(anchor){
	const colors = ['#20e3b2','#ffd166','#ef476f','#06d6a0','#ffffff'];
	for(let i=0;i<24;i++){
		const p = document.createElement('i');
		p.style.position = 'fixed';
		p.style.width = p.style.height = Math.random() > .5 ? '6px':'8px';
		p.style.background = colors[Math.floor(Math.random()*colors.length)];
		const rect = anchor.getBoundingClientRect();
		p.style.left = (rect.left + rect.width/2) + 'px';
		p.style.top = (rect.top + rect.height/2) + 'px';
		p.style.borderRadius = '2px';
		p.style.pointerEvents = 'none';
		p.style.transform = 'translate(-50%, -50%)';
		p.style.zIndex = 9999;
		document.body.appendChild(p);
		const dx = (Math.random() - .5) * 220;
		const dy = (Math.random() - .8) * 240;
		const rot = Math.random()*360;
		p.animate([
			{ transform: 'translate(-50%, -50%) translate(0,0) rotate(0deg)', opacity: 1 },
			{ transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px) rotate(${rot}deg)`, opacity: 0 }
		], { duration: 900 + Math.random()*600, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' });
		setTimeout(()=> p.remove(), 1700);
	}
}

// Confetti on CTA clicks
(function ctaConfetti(){
	$$('.btn').forEach(btn => {
		btn.addEventListener('click', ()=> burstConfetti(btn));
	});
})(); 