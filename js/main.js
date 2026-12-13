(() => {
  'use strict';

  const C = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const ramp = (v, a, b) => clamp((v - a) / ((b - a) || 1), 0, 1);
  const smooth = t => t * t * (3 - 2 * t);
  const rand = (a, b) => a + Math.random() * (b - a);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const D2R = Math.PI / 180;
  const INK = '#14161a';
  const root = document.documentElement;
  const rgb = h => /^#[0-9a-f]{6}$/i.test(h) ? [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)) : [128, 128, 128];
  const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const lum = h => { const [r, g, b] = rgb(h); return (r * .299 + g * .587 + b * .114) / 255; };

  /* =====================================================================
     1. Content
     ===================================================================== */
  const hero = $('#hero'), about = $('#about'), work = $('#work'), exp = $('#experience'), contact = $('#contact');
  const nameEl = $('.hero__name');

  function renderContent() {
    document.title = `${C.fullName || C.name}, ${C.role.toLowerCase()}`;

    // hero
    nameEl.setAttribute('aria-label', C.name);
    nameEl.innerHTML = [...C.name.toUpperCase()].map((ch, i) =>
      `<span class="hl" aria-hidden="true" style="--i:${i};--r:${(i % 2 ? 1 : -1) * (12 + i * 5)}deg"><span class="hl__in">${esc(ch)}</span></span>`).join('');
    $('.hero__role-text').textContent = C.role;
    $('.chair').innerHTML = `<g class="ol">${chairArt()}</g><g class="art">${chairArt()}</g>`;

    // about
    $('.about__label').textContent = C.about.label;
    $('.about__title').innerHTML = `${esc(C.about.headline[0])}<br><span class="dim">${esc(C.about.headline[1] || '')}</span>`;
    $('.about__body').innerHTML = C.about.body.split(/\s+/).map(w => `<span class="rw">${esc(w)}</span>`).join(' ');
    $('.about__cta-text').textContent = C.about.cta;
    $('.stickers').innerHTML = stickerArt();

    // work
    $('.work .title').textContent = C.work.title;
    $('.work__blurb').textContent = C.work.blurb;
    const rots = [-4, 2.6, -1.8, 3.2, -2.4, 3.6], dys = [46, 0, 84, 20, 70, 6], tapes = [-4, 3, -2, 5, -3, 2];
    const ext = h => /^https?:/.test(h || '') ? ' target="_blank" rel="noopener"' : '';
    $('.cards').innerHTML =
      `<svg class="cards__thread" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 62C14 20 26 88 42 52S66 6 80 40s14 40 20 22"/></svg>` +
      C.work.projects.map((p, i) => `
      <a class="card" href="${esc(p.href || '#')}"${ext(p.href)} style="--n:${i % 3};--rot:${rots[i % 6]}deg;--dy:${dys[i % 6]}px;--tape:${tapes[i % 6]}deg;--accent-c:${esc(p.accent || '#ffcf3f')}">
        <span class="card__inner">
          <span class="card__tape"></span>
          <span class="card__cover">${p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy">` : coverArt(p.cover, p.accent || '#ffcf3f')}</span>
          <span class="card__foot">
            <span>
              <span class="card__kind">${esc(p.kind)}${p.note ? `, ${esc(p.note)}` : ''}</span>
              <span class="card__title">${esc(p.title)}</span>
              ${p.text ? `<span class="card__text">${esc(p.text)}</span>` : ''}
            </span>
            <span class="card__go" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          </span>
        </span>
      </a>`).join('');

    // experience
    $('.exp__label').textContent = C.experience.label;
    $('.exp .title').textContent = C.experience.title;
    $('.route').insertAdjacentHTML('beforeend', C.experience.items.map((it, i) => `
      <article class="stop ${i % 2 ? 'stop--right' : 'stop--left'}">
        <span class="stop__node" aria-hidden="true"></span>
        <div class="stop__body">
          <p class="stop__when">${esc(it.when)}</p>
          <h3 class="stop__title">${esc(it.title)}</h3>
          <p class="stop__org">${esc(it.org)}</p>
          <p class="stop__sum">${esc(it.summary)}</p>
          <ul class="chips">${(it.stack || []).map(s => `<li class="chip">${esc(s)}</li>`).join('')}</ul>
        </div>
      </article>`).join(''));

    // contact
    $('.contact__label').textContent = C.contact.label;
    $('.contact__title').innerHTML = `${esc(C.contact.headline[0])}<br>${esc(C.contact.headline[1] || '')}<span class="cursor nosplit" aria-hidden="true"></span>`;
    const cm = $('.contact__mail'), fm = $('.foot__mail'), cp = $('.contact__copy');
    if (C.contact.email) {
      cm.href = fm.href = `mailto:${C.contact.email}`;
      cm.textContent = C.contact.email;
      fm.innerHTML = `${esc(C.contact.email)} <span aria-hidden="true">↗</span>`;
    } else {
      const pr = C.contact.primary || C.contact.links[0];
      cm.href = pr.href; cm.target = '_blank'; cm.rel = 'noopener';
      cm.innerHTML = `${esc(pr.label)} <span aria-hidden="true">↗</span>`;
      fm.remove(); cp.remove();
    }
    $('.foot__links').innerHTML = C.contact.links.map(l =>
      `<a class="foot__link" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)} <span aria-hidden="true">↗</span></a>`).join('');
  }

  /* ---------- artwork ---------- */
  function chairArt() {
    const s = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
    return `
      <path d="M0 98-92 126M0 98 92 126M0 98-44 134M0 98 44 134M0 98 0 138" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>
      <path class="d" d="M0 98-92 126M0 98 92 126M0 98-44 134M0 98 44 134M0 98 0 138" fill="none" stroke="#4a5262" stroke-width="5" stroke-linecap="round"/>
      <g fill="${INK}" ${s}><circle cx="-94" cy="132" r="8.5"/><circle cx="94" cy="132" r="8.5"/><circle cx="-45" cy="140" r="8.5"/><circle cx="45" cy="140" r="8.5"/><circle cx="0" cy="144" r="8.5"/></g>
      <rect x="-9" y="28" width="18" height="72" rx="4" fill="#5a6475" ${s}/>
      <path d="M-66-8-77-166q-2-40 35-42h84q37 2 35 42L66-8z" fill="#262c38" ${s}/>
      <path class="d" d="M-50-30-59-160q-1-28 25-30h68q26 2 25 30L50-30" fill="none" stroke="#434c5d" stroke-width="2.5"/>
      <path class="d" d="M-57-138H57M-54-100H54M-52-62H52" fill="none" stroke="#434c5d" stroke-width="2"/>
      <path d="M-84 0-93-48M84 0 93-48" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
      <rect x="-116" y="-61" width="48" height="14" rx="7" fill="#394150" ${s}/>
      <rect x="68" y="-61" width="48" height="14" rx="7" fill="#394150" ${s}/>
      <path d="M-90 2q-2-14 18-14H72q20 0 18 14l-4 22q-2 10-18 10H-68q-16 0-18-10z" fill="#1d222c" ${s}/>
      <path class="d" d="M-70 4Q0 14 70 4" fill="none" stroke="#434c5d" stroke-width="2.5" stroke-linecap="round"/>`;
  }

  function actorArt() {
    const c = C.character;
    const s = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
    const line = w => `fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
    const dark = lum(c.pants) < .42;
    const skinSh = mix(c.skin, '#6b2f16', .3), hoodSh = c.hoodieShade;
    const pantsSh = mix(c.pants, '#000000', dark ? .38 : .16);
    const fold = `fill="none" stroke="${dark ? mix(c.pants, '#ffffff', .3) : mix(c.pants, INK, .5)}" stroke-width="2.2" stroke-linecap="round"`;
    const hairHi = mix(c.hair, '#9fb6e6', .36), eye = c.eyes || '#f39a2e';

    // Limbs are capsules with round ends centred on the joints, so two segments
    // of the same colour meet as one piece at any angle (see buildActor). The
    // sides between the joints are curves, which is what keeps him from looking boxy.
    const tee = c.tee || '#1d2027';
    const thigh = o => `
      <path class="b" d="M-21 0A21 21 0 0 1 21 0C23 32 20 62 18 92A18 18 0 0 1-18 92C-20 62-23 32-21 0z" fill="${c.pants}" ${s}/>
      <path class="d" d="M-21 0A21 21 0 0 1 21 0C21.7 8 21.9 14 21.7 20Q0 28-21.7 20C-21.9 14-21.7 8-21 0z" fill="${pantsSh}"/>
      <path class="d" d="M${-o * 15} 42q${o * 8} 7 ${o * 18} 3" ${fold}/>`;
    const shin = o => `
      <path d="M-21 82q-9 24 3 30h36q12-6 3-30z" fill="${c.shoes}" ${s}/>
      <path class="d" d="M-19 100q19-9 38 0" ${line(2.2)}/>
      <path class="d" d="M-6 89l2 7M3 89l2 7" fill="none" stroke="${c.hoodie}" stroke-width="3" stroke-linecap="round"/>
      <path d="M-24 106q-3 10 8 11h32q11-1 8-11q-24 6-48 0z" fill="#fff" ${s}/>
      <path class="d" d="M-18 112q18 3.5 36 0" fill="none" stroke="${c.hoodie}" stroke-width="2.4" stroke-linecap="round"/>
      <path class="b" d="M-18 0A18 18 0 0 1 18 0C20 30 25 60 28 87Q0 99-28 87C-25 60-20 30-18 0z" fill="${c.pants}" ${s}/>
      <path class="d" d="M-28 87Q0 99 28 87" ${line(3)}/>
      <path class="d" d="M${o * 4} 21h${o * 12.5}l${o * 1.8} 24h${-o * 14.3}zM${o * 4} 28h${o * 13}" ${fold} stroke-linejoin="round"/>
      <path class="d" d="M${-o * 12} 8q${o * 6} 5 ${o * 13} 2M-23 66q11 9 27 4M-10 78q18 4 32-5" ${fold}/>`;
    const upper = o => `
      <path class="b" d="M-15 0A15 15 0 0 1 15 0C15 22 13 42 12 60A12 12 0 0 1-12 60C-13 42-15 22-15 0z" fill="${c.hoodie}" ${s}/>
      <path class="d" d="M${-o * 14.8} 9L${-o * 13.6} 40" ${line(3)}/>
      <path class="d" d="M${-o * 8} 44q${o * 7} 5 ${o * 14} 1" ${line(1.8)} opacity=".5"/>`;
    const fore = `
      <path d="M-8 50q-4 17 8 20q12-3 8-20z" fill="${c.skin}" ${s}/>
      <path class="d" d="M-3 62v5M2 63v5" ${line(1.6)}/>
      <path class="b" d="M-12 0A12 12 0 0 1 12 0C12.6 18 11.4 34 10.5 47h-21C-11.4 34-12.6 18-12 0z" fill="${c.hoodie}" ${s}/>
      <path class="d" d="M-7 26q7 4 14 0" ${line(1.8)} opacity=".5"/>
      <rect x="-12" y="42" width="24" height="11" rx="5" fill="${hoodSh}" ${s}/>
      <path class="d" d="M-5.5 44.5v6M0 44.5v6M5.5 44.5v6" fill="none" stroke="${INK}" stroke-width="1.3" stroke-linecap="round" opacity=".4"/>`;
    const string = `<path class="d" d="M0 0v24" fill="none" stroke="${c.cream}" stroke-width="3" stroke-linecap="round"/><circle class="d" cx="0" cy="27" r="3" fill="${c.cream}" stroke="${INK}" stroke-width="1.5"/>`;
    const eyeArt = d => `<path d="M${-21.5 * d}-44.5Q${-13.5 * d}-52 ${-5 * d}-45.5Q${-5.5 * d}-38 ${-12.5 * d}-37.5Q${-19.5 * d}-37.5 ${-21.5 * d}-44.5z" fill="#fff"/>`;
    const irisArt = x => `
      <ellipse cx="${x}" cy="-43.6" rx="5" ry="5.6" fill="${eye}" stroke="${INK}" stroke-width="1.3"/>
      <path d="M${x - 4.4}-45.4a5 5.6 0 0 1 8.8 0q-4.4-2-8.8 0z" fill="${mix(eye, INK, .55)}"/>
      <ellipse cx="${x}" cy="-43.3" rx="2.1" ry="2.7" fill="${INK}"/>
      <circle cx="${x - 1.9}" cy="-46" r="1.55" fill="#fff"/><circle cx="${x + 1.9}" cy="-41.2" r=".8" fill="#fff"/>`;

    return {
      hood: `<path d="M-33-134Q-39-163 0-165Q39-163 33-134Q0-125-33-134z" fill="${hoodSh}" ${s}/>`,
      thL: thigh(-1), thR: thigh(1), shL: shin(-1), shR: shin(1),
      // an open, waist-length jacket over a longer dark tee
      torso: `
        <path d="M-31-22-34 9Q0 17 34 9L31-22z" fill="${tee}" ${s}/>
        <path class="b" d="M-38-3C-37-16-32-28-33-42C-34-66-46-86-52-104L-63-120A15 15 0 0 1-48-135Q-32-139-18-146H18Q32-139 48-135A15 15 0 0 1 63-120L52-104C46-86 34-66 33-42C32-28 37-16 38-3Q0 6-38-3z" fill="${c.hoodie}" ${s}/>
        <path class="d" d="M48-135A15 15 0 0 1 63-120L52-104C46-86 34-66 33-42C32-28 37-16 38-3q-5 1.4-11 2.4C26-16 22-28 23-42C24-70 40-96 42-136z" fill="${hoodSh}"/>
        <path class="d" d="M-36.6-14H36.6L38-3Q0 6-38-3z" fill="${hoodSh}"/>
        <path class="d" d="M-36.6-14H36.6" ${line(2)}/>
        <path class="d" d="M-30-11v8M-23-11v9M23-11v9M30-11v8" ${line(1.2)} opacity=".35"/>
        <path class="d" d="M-31-45l6 17M31-45l-6 17" ${line(2)} opacity=".7"/>
        <path class="d" d="M-33-53q6 5 11 1M33-53q-6 5-11 1M-45-93q8 6 13 3" ${line(1.7)} opacity=".45"/>
        <path class="d" d="M-34-99l-5 5 5 5M-23-99l5 5-5 5M-27-101l-4 14" fill="none" stroke="${c.cream}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path class="d" d="M-9-147C-10-110-12-52-16-2Q0 3 16-2C12-52 10-110 9-147z" fill="${tee}"/>
        <path class="d" d="M-8-72q8 5 16 0M-10-36q10 5 20 0" fill="none" stroke="${mix(tee, '#ffffff', .2)}" stroke-width="1.6" stroke-linecap="round"/>
        <path class="d" d="M-9-147C-10-110-12-52-16-2M9-147C10-110 12-52 16-2" ${line(2.2)}/>
        <path class="d" d="M-21-145C-24-132-18-116-11-106L-10-128C-10.4-136-10-142-9-147z" fill="${hoodSh}" ${s} stroke-width="2.2"/>
        <path class="d" d="M21-145C24-132 18-116 11-106L10-128C10.4-136 10-142 9-147z" fill="${hoodSh}" ${s} stroke-width="2.2"/>`,
      strL: string, strR: string,
      mug: `
        <path d="M-4-16q17 0 17 12T-4 8" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
        <path class="d" d="M-4-16q17 0 17 12T-4 8" fill="none" stroke="${c.cream}" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M-34-24h32l-2 36q-14 6-28 0z" fill="${c.cream}" ${s}/>
        <path class="d" d="M-33.4-10h30.8l-.4 8h-30z" fill="${c.hoodie}"/>
        <ellipse class="d" cx="-18" cy="-24" rx="16" ry="4.6" fill="#4a2c1a" ${s} stroke-width="2.5"/>
        <g class="steam d" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M-24-34q-6-8 0-15t0-14"/><path d="M-12-36q-6-7 0-13t0-12"/></g>
        <g class="drops d" fill="#4a2c1a" stroke="${INK}" stroke-width="2"><circle cx="-22" cy="-46" r="4.5"/><circle cx="-8" cy="-64" r="3.2"/><circle cx="-30" cy="-72" r="2.6"/></g>`,
      uaL: upper(-1), uaR: upper(1), faL: fore, faR: fore,
      yostr: `<path class="d" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path class="d" fill="none" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>`,
      yo: `
        <circle r="13.5" fill="${c.hoodie}" ${s}/>
        <circle class="d" r="8.2" fill="${c.cream}" stroke="${INK}" stroke-width="2"/>
        <path class="d" d="M-4.6 0a4.6 4.6 0 0 1 4.6-4.6M4.6 0a4.6 4.6 0 0 1-4.6 4.6" fill="none" stroke="${c.hoodie}" stroke-width="2.6" stroke-linecap="round"/>
        <circle class="d" r="1.8" fill="${INK}"/>`,
      head: `
        <path d="M-10-20h20v24q-10 7-20 0z" fill="${c.skin}" ${s}/>
        <path class="d" d="M-8.5-18h17v10q-8.5 7-17 0z" fill="${skinSh}"/>
        <g class="hairwind"><path d="M-34-88-28-132-16-104-5-148 6-106 19-140 24-102 37-124 33-88z" fill="${c.hair}" ${s}/></g>
        <path d="M-28-30-42-44-35-47-51-62-40-65-53-85-39-83C-40-98-26-106-14-104L-21-121-4-106 4-125 12-104 29-117 26-99C38-94 46-82 42-68L55-66 42-56 51-46 38-44 43-31 28-30z" fill="${c.hair}" ${s}/>
        <ellipse cx="-27" cy="-42" rx="4.5" ry="7" fill="${c.skin}" ${s}/><ellipse cx="27" cy="-42" rx="4.5" ry="7" fill="${c.skin}" ${s}/>
        <path d="M-26-54C-27-36-23-24-9-12Q0-5 9-12C23-24 27-36 26-54C26-82-26-82-26-54z" fill="${c.skin}" ${s}/>
        <path class="d" d="M-25-56Q0-45 25-56V-70H-25z" fill="${skinSh}"/>
        <path class="d" d="M25.5-54C26.5-36 22.5-24 9.5-12.5Q17-28 18.5-54z" fill="${skinSh}" opacity=".7"/>
        <g class="d">
          <g class="eyes">${eyeArt(1)}${eyeArt(-1)}<g class="iris">${irisArt(-12.8)}${irisArt(12.8)}</g></g>
          <path class="lash" d="M-24.5-47l3 2.5Q-13.5-52-5-45.5M24.5-47l-3 2.5Q13.5-52 5-45.5" ${line(3)}/>
          <path d="M1-34l-2.5 4.5h3" ${line(1.6)}/>
          <path class="mouth mouth--smile" d="M-6-23.5q5 3.5 11-1.5l2-1.5" ${line(2.2)}/>
          <g class="mouth mouth--o"><path d="M-6-26q6-4 12 0q0 13-6 13t-6-13z" fill="#5a1f1a" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><ellipse cx="0" cy="-16.6" rx="3" ry="1.9" fill="#e2685a"/></g>
          <path class="mouth mouth--grin" d="M-9-27q9 4 18 0q-2 11-9 11t-9-11z" fill="#fff" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
          <path class="sweat" d="M34-78q6.5 10 0 14q-6.5-4 0-14z" fill="#cfeaff" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
        </g>
        <path d="M-32-35C-40-68-24-92 0-92C24-92 40-68 32-35L28-54 23-47 17-61 11-50 5-63 0-44-6-61-12-50-18-62-24-48-28-55z" fill="${c.hair}" ${s}/>
        <g class="d">
          <path d="M-23-71q4-7 10-9l-1 5q-4 2-6 7zM-8-82q6-2 11-1l-3 4q-4 0-7 1zM9-81q8 2 12 9l-5-2q-3-4-7-4z" fill="${hairHi}"/>
          <path d="M0-47l4-19M-12-52l3-17M11-52l1-17M-24-50l1-15M23-49l-2-16M-30-40l-2-18M30-40l2-18" fill="none" stroke="${hairHi}" stroke-width="1.3" stroke-linecap="round" opacity=".75"/>
          <path class="brow" d="M-22-55l13 3.4M22-55l-13 3.4" ${line(2.4)}/>
        </g>`,
    };
  }

  function coverArt(type, accent) {
    const a = esc(accent);
    if (type === 'terminal') return `
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="400" height="300" fill="#10131b"/>
        <rect x="26" y="28" width="348" height="244" rx="12" fill="#181c27" stroke="#2a3040"/>
        <circle cx="48" cy="48" r="5" fill="#ff6b5e"/><circle cx="66" cy="48" r="5" fill="#ffc94a"/><circle cx="84" cy="48" r="5" fill="#57d38c"/>
        <g font-family="JetBrains Mono, monospace" font-size="15">
          <text x="46" y="96" fill="#7f8aa3">$ <tspan fill="#fff">kite deploy</tspan> <tspan fill="${a}">--prod</tspan></text>
          <text x="46" y="126" fill="#57d38c">✓ <tspan fill="#aab4c8">build finished in 1.8s</tspan></text>
          <text x="46" y="152" fill="#57d38c">✓ <tspan fill="#aab4c8">142 files uploaded</tspan></text>
          <text x="46" y="178" fill="#57d38c">✓ <tspan fill="#aab4c8">health checks green</tspan></text>
          <text x="46" y="218" fill="${a}">→ <tspan fill="#fff">live in 4 regions</tspan></text>
        </g>
        <rect x="46" y="236" width="10" height="18" fill="${a}"/>
      </svg>`;
    if (type === 'notes') return `
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><linearGradient id="cvn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16324f"/><stop offset="1" stop-color="#0d1b2e"/></linearGradient></defs>
        <rect width="400" height="300" fill="url(#cvn)"/>
        <g transform="rotate(-7 200 150)"><rect x="92" y="62" width="200" height="190" rx="14" fill="#22476d"/></g>
        <g transform="rotate(4 200 150)"><rect x="104" y="58" width="200" height="190" rx="14" fill="#fffdf8"/>
          <rect x="126" y="86" width="110" height="12" rx="6" fill="#17324f"/>
          <rect x="126" y="116" width="156" height="8" rx="4" fill="#c9d3e0"/><rect x="126" y="134" width="140" height="8" rx="4" fill="#c9d3e0"/><rect x="126" y="152" width="150" height="8" rx="4" fill="#c9d3e0"/>
          <rect x="126" y="186" width="96" height="34" rx="17" fill="${a}"/>
          <path d="M150 203h48" stroke="#14161a" stroke-width="3" stroke-linecap="round"/>
        </g>
        <path d="M326 52l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" fill="${a}"/>
        <path d="M70 214l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#fff" opacity=".8"/>
      </svg>`;
    return `
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="400" height="300" fill="#0f1a2e"/>
        <g stroke="#2a3d60" stroke-width="1">${[60, 110, 160, 210, 260].map(y => `<path d="M0 ${y}H400"/>`).join('')}${[50, 120, 190, 260, 330].map(x => `<path d="M${x} 0V300"/>`).join('')}</g>
        <path d="M0 236 60 204l50 16 62-74 58 28 64-78 106-34V300H0z" fill="${a}" opacity=".14"/>
        <path d="M0 236 60 204l50 16 62-74 58 28 64-78 106-34" fill="none" stroke="${a}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="294" cy="96" r="8" fill="#0f1a2e" stroke="${a}" stroke-width="4.5"/>
        <rect x="24" y="24" width="124" height="54" rx="10" fill="#1a2b4a"/>
        <rect x="38" y="38" width="46" height="7" rx="3.5" fill="#6f86b3"/><rect x="38" y="54" width="82" height="12" rx="6" fill="#fff"/>
        <rect x="244" y="126" width="92" height="34" rx="8" fill="#fff"/><rect x="256" y="138" width="46" height="10" rx="5" fill="#0f1a2e"/><circle cx="320" cy="143" r="5" fill="${a}"/>
        <g fill="#2f4775"><rect x="30" y="262" width="20" height="22" rx="3"/><rect x="58" y="252" width="20" height="32" rx="3"/><rect x="86" y="268" width="20" height="16" rx="3"/></g>
      </svg>`;
  }

  function stickerArt() {
    const st = (style, sp, r, svg) => `<span class="sticker" data-sp="${sp}" data-r="${r}" style="${style}">${svg}</span>`;
    const o = `stroke="#fff" stroke-width="9" stroke-linejoin="round"`;
    const i = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
    return [
      st('left:8%;top:58%', .1, -8, `<svg viewBox="0 0 100 80"><rect x="8" y="8" width="84" height="64" rx="10" fill="#fff" ${o}/><rect x="8" y="8" width="84" height="64" rx="10" fill="#fff6e2" ${i}/><path d="M8 26h84" ${i} fill="none"/><circle cx="20" cy="17" r="3" fill="${INK}"/><circle cx="30" cy="17" r="3" fill="${INK}"/><path d="M24 40l12 9-12 9M44 58h20" fill="none" ${i} stroke-width="4"/></svg>`),
      st('right:9%;top:70%', .14, 10, `<svg viewBox="0 0 100 90"><path d="M12 22q0-12 12-12h52q12 0 12 12v34l8 14q4 10-8 10H12q-12 0-8-10l8-14z" fill="#fff" ${o}/><path d="M4 70l8-14h76l8 14q4 10-8 10H12q-12 0-8-10z" fill="#c9d3e0" ${i}/><rect x="12" y="10" width="76" height="52" rx="12" fill="#fff" ${i}/><text x="50" y="45" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="22" fill="${INK}">esc</text></svg>`),
      st('left:13%;top:22%', .06, 6, `<svg viewBox="0 0 130 56"><rect x="6" y="8" width="118" height="40" rx="20" fill="#fff" ${o}/><rect x="6" y="8" width="118" height="40" rx="20" fill="#9be7c4" ${i}/><circle cx="27" cy="28" r="6" fill="#14804a" stroke="${INK}" stroke-width="2.5"/><text x="74" y="35" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="19" fill="${INK}">200 OK</text></svg>`),
      st('right:25%;top:14%', .08, -12, `<svg viewBox="0 0 90 90"><circle cx="45" cy="45" r="36" fill="#fff" ${o}/><circle cx="45" cy="45" r="36" fill="#ffcf3f" ${i}/><path d="M34 28v34M34 46q0-10 22-12" fill="none" ${i} stroke-width="4"/><circle cx="34" cy="26" r="6" fill="#fff" ${i}/><circle cx="34" cy="64" r="6" fill="#fff" ${i}/><circle cx="58" cy="34" r="6" fill="#fff" ${i}/></svg>`),
    ].join('');
  }

  /* =====================================================================
     2. Procedural clouds
     ===================================================================== */
  const hash = (x, y, s) => { const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return n - Math.floor(n); };
  function vnoise(x, y, s) {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    return lerp(lerp(hash(xi, yi, s), hash(xi + 1, yi, s), u), lerp(hash(xi, yi + 1, s), hash(xi + 1, yi + 1, s), u), v);
  }
  function fbm(x, y, s) {
    let a = .5, f = 1, t = 0, n = 0;
    for (let i = 0; i < 4; i++) { t += a * vnoise(x * f, y * f, s + i * 13); n += a; a *= .5; f *= 2; }
    return t / n;
  }
  const TONES = {
    day:   { tint: [255, 255, 255], shade: [190, 208, 232], a: 1 },
    gold:  { tint: [255, 250, 242], shade: [233, 190, 182], a: 1 },
    night: { tint: [112, 132, 168], shade: [44, 60, 96],    a: .8 },
  };
  const shapeCache = {}, cloudCache = {};
  function cloudShape(v) {
    if (shapeCache[v]) return shapeCache[v];
    const w = 360, h = 180, wispy = v === 2, seed = [3.1, 11.7, 23.4][v];
    const al = new Float32Array(w * h), sh = new Float32Array(w * h);
    const cy = wispy ? .56 : .66, ru = wispy ? .3 : .6, rd = wispy ? .28 : .3;
    const dens = (nx, ny) => {
      const dx = (nx - .5) / .5, dy = (ny - cy) / (ny < cy ? ru : rd);
      const m = 1 - (dx * dx + dy * dy);
      const n = fbm(nx * (wispy ? 2.6 : 5) + seed, ny * (wispy ? 7.5 : 3.4), seed);
      return [m * (wispy ? .5 : .85) + (n - .5) * (wispy ? 1.7 : 1.5), m];
    };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const nx = x / w, ny = y / h;
      const [d, m] = dens(nx, ny), [du] = dens(nx, ny - .05);
      al[y * w + x] = smooth(ramp(d, .05, .5)) * smooth(ramp(m, 0, .34)) * (wispy ? .75 : 1);
      sh[y * w + x] = smooth(clamp(ny * .8 - .22 + (du - d) * 1.6, 0, 1)) * (wispy ? .45 : .8);
    }
    return (shapeCache[v] = { w, h, al, sh });
  }
  function cloudURL(v, tone) {
    const key = v + tone;
    if (cloudCache[key]) return cloudCache[key];
    const { w, h, al, sh } = cloudShape(v), T = TONES[tone];
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const ctx = cv.getContext('2d'), img = ctx.createImageData(w, h);
    for (let p = 0, i = 0; p < w * h; p++, i += 4) {
      img.data[i] = lerp(T.tint[0], T.shade[0], sh[p]);
      img.data[i + 1] = lerp(T.tint[1], T.shade[1], sh[p]);
      img.data[i + 2] = lerp(T.tint[2], T.shade[2], sh[p]);
      img.data[i + 3] = al[p] * T.a * 255;
    }
    ctx.putImageData(img, 0, 0);
    return (cloudCache[key] = cv.toDataURL());
  }

  const CLOUDS = {
    hero:       [{ x: -14, y: 27, w: 50, v: 1, sp: .06, o: .92 }, { x: 62, y: 25, w: 54, v: 0, sp: .1, o: .9 }, { x: 24, y: 6, w: 44, v: 2, sp: .04, o: .8 }],
    heroFront:  [{ x: 6, y: 70, w: 76, v: 2, sp: .2, o: .75 }, { x: 58, y: 80, w: 52, v: 2, sp: .28, o: .6 }],
    about:      [{ x: -12, y: 50, w: 42, v: 0, sp: .24, o: 1 }, { x: 66, y: 8, w: 40, v: 2, sp: .1, o: .65 }],
    work:       [{ x: 70, y: 36, w: 40, v: 1, sp: .22, o: 1 }, { x: -16, y: 72, w: 40, v: 2, sp: .1, o: .7 }],
    experience: [{ x: -14, y: 9, w: 42, v: 1, sp: .2, o: 1, tone: 'gold' }, { x: 64, y: 46, w: 46, v: 0, sp: .28, o: .9, tone: 'gold' }, { x: 4, y: 80, w: 56, v: 2, sp: .12, o: .8, tone: 'gold' }],
    contact:    [{ x: 62, y: 20, w: 46, v: 0, sp: .1, o: .9, tone: 'night' }, { x: -14, y: 38, w: 50, v: 1, sp: .2, o: .8, tone: 'night' }, { x: 34, y: 54, w: 44, v: 2, sp: .15, o: .8, tone: 'night' }],
  };
  const cloudEls = [];
  function renderClouds() {
    $$('[data-clouds]').forEach(layer => {
      const section = layer.closest('section');
      (CLOUDS[layer.dataset.clouds] || []).forEach((c, i) => {
        const el = document.createElement('i');
        el.className = 'cloud';
        el.style.cssText = `left:${c.x}%;top:${c.y}%;width:max(${c.w}vw,${c.w * 5}px);opacity:${c.o};background-image:url(${cloudURL(c.v, c.tone || 'day')})`;
        layer.appendChild(el);
        cloudEls.push({ el, section, sp: c.sp, ph: i * 2.1 + c.x });
      });
    });
  }

  /* =====================================================================
     3. Split headlines into letters
     ===================================================================== */
  function splitChars(el) {
    let i = 0;
    el.setAttribute('aria-label', el.textContent.trim());
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(tok => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
          [...tok].forEach(ch => {
            const c = document.createElement('span'); c.className = 'ch'; c.textContent = ch;
            c.style.cssText = `--i:${i++};--r:${rand(-34, 34).toFixed(1)}deg;--x:${rand(-.3, .3).toFixed(2)}em`;
            w.appendChild(c);
          });
          frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && !n.classList.contains('nosplit')) walk(n);
    });
    walk(el);
  }

  /* =====================================================================
     4. Measurements
     ===================================================================== */
  let vw = 0, vh = 0, k = 1, mobile = false, seatY = 0, nameSize = 200;
  const M = {};
  const S = { y: 0, smooth: 0, vel: 0, t: 0, px: -9999, py: -9999 };
  let stops = [], rwords = [], letters = [], stickers = [], free = [];
  const route = { el: null, len: 0, table: [], nodes: [], top: 0, h: 0 };

  function fitName() {
    nameEl.style.setProperty('--name-size', '100px');
    const w = nameEl.offsetWidth || 1;
    const size = Math.min(100 * Math.min(vw * .86, 1560) / w, vh * .56);
    nameSize = size;
    nameEl.style.setProperty('--name-size', size.toFixed(1) + 'px');
    const heroH = hero.offsetHeight;
    seatY = Math.min(heroH * .41 + size * .345 + 58 * k, heroH - 150 * k - 22);
    hero.style.setProperty('--seat-y', seatY.toFixed(1) + 'px');
  }

  function measure() {
    vw = root.clientWidth; vh = window.innerHeight;
    k = clamp(Math.min(vh / 820, vw / 700), .5, 1.3);
    root.style.setProperty('--k', k.toFixed(4));
    mobile = vw < 860;
    fitName();

    const sy = window.scrollY;
    const box = el => { const r = el.getBoundingClientRect(); return { top: r.top + sy, h: r.height, left: r.left, w: r.width }; };
    M.hero = box(hero); M.about = box(about); M.work = box(work); M.exp = box(exp); M.contact = box(contact);
    M.body = box($('.about__body'));
    M.seat = { x: M.hero.left + M.hero.w * .52, y: M.hero.top + seatY };
    const lr = $('.landing').getBoundingClientRect();
    M.ground = { x: lr.left, y: lr.top + sy };
    M.max = Math.max(1, root.scrollHeight - vh);
    cloudEls.forEach(c => { c.box = box(c.section); });
    stickers.forEach(s => { s.box = M.about; });
    letters.forEach(l => { const r = l.el.getBoundingClientRect(); l.cx = r.left + r.width / 2 - l.x; l.cy = r.top + sy + r.height / 2 - l.y; });
    buildRoute(sy);
    buildWaypoints(sy);
  }

  function buildRoute(sy) {
    const el = route.el, r = el.getBoundingClientRect();
    const W = r.width, H = r.height;
    route.top = r.top + sy; route.h = H;
    const svg = $('.route__svg');
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    route.nodes = stops.map(st => { const n = $('.stop__node', st).getBoundingClientRect(); return { x: n.left + n.width / 2 - r.left, y: n.top + n.height / 2 - r.top }; });
    if (!route.nodes.length) return;
    const pts = [{ x: mobile ? route.nodes[0].x : W * .66, y: 0 }];
    route.nodes.forEach((n, i) => {
      pts.push(n);
      if (mobile) { const ny = route.nodes[i + 1] ? route.nodes[i + 1].y : H; pts.push({ x: n.x + (i % 2 ? -13 : 13), y: (n.y + ny) / 2 }); }
    });
    pts.push({ x: mobile ? route.nodes[0].x : W * .56, y: H + vh * .16 });
    let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1], b = pts[i], my = (a.y + b.y) / 2;
      d += `C${a.x.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${my.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    }
    const dots = $('.route__dots'), trail = $('.route__trail');
    dots.setAttribute('d', d); trail.setAttribute('d', d);
    route.len = dots.getTotalLength();
    trail.style.strokeDasharray = route.len;
    route.table = [];
    const N = 240; let maxY = -1e9;
    for (let i = 0; i <= N; i++) { const l = route.len * i / N, p = dots.getPointAtLength(l); maxY = Math.max(maxY, p.y); route.table.push({ l, x: p.x, y: maxY }); }
    route.dots = dots; route.trail = trail;
  }

  function buildWaypoints(sy) {
    const X = (d, m) => (mobile ? m : d) * vw;
    const list = [
      { s: M.about.top - vh * .45, x: X(.86, .82), y: vh * .44, r: -58 },
      { s: M.about.top + M.about.h * .5 - vh * .5, x: X(.905, .8), y: vh * (mobile ? .88 : .36), r: -28 },
      { s: M.work.top - vh * .12, x: X(.87, .84), y: vh * (mobile ? .17 : .24), r: 32 },
      { s: M.work.top + M.work.h - vh * 1.05, x: X(.9, .85), y: vh * (mobile ? .17 : .27), r: 78 },
      { s: M.exp.top - vh * .1, x: X(.8, .84), y: vh * .4, r: 128 },
    ];
    stops.forEach((st, i) => {
      const b = st.getBoundingClientRect(), c = b.top + sy + b.height / 2;
      const left = st.classList.contains('stop--left');
      list.push({ s: c - vh * .5, x: mobile ? vw * .87 : (left ? vw * .8 : vw * .17), y: vh * (.46 + (i % 2) * .06), r: 182 + i * 56 });
    });
    list.push({ s: Math.min(M.contact.top - vh * .5, M.max - vh * .35), x: X(.72, .76), y: vh * .36, r: 338 });
    for (let i = 1; i < list.length; i++) if (list[i].s < list[i - 1].s + 60) list[i].s = list[i - 1].s + 60;
    free = list;
  }

  /* =====================================================================
     5. The character
     ===================================================================== */
  const RIG = { hipX: 20, thigh: 92, shin: 90, shX: 48, shY: -120, upper: 60, fore: 58, neckY: -138, head: .9 };
  const POSES = {
    sit:   { torso: 0, head: -4, thL: 54, thR: 64, thS: .72, shL: 4,   shR: -16,  uaL: 22,  faL: 140, uaR: 30,  faR: 76,  fsL: 1, fsR: 1,   wind: 0,  free: 0, str: 0 },
    fall:  { torso: 0, head: -8, thL: 26, thR: 40, thS: 1,   shL: -20, shR: 14,  uaL: 122, faL: 152, uaR: 132, faR: 100, fsL: 1, fsR: 1,   wind: 1,  free: 1, str: 162 },
    brace: { torso: 0, head: 4,  thL: 10, thR: 10, thS: 1,   shL: 4,   shR: 4,   uaL: 80,  faL: 96,  uaR: 80,  faR: 96,  fsL: 1, fsR: 1,   wind: .6, free: 0, str: 120 },
    squat: { torso: 0, head: 10, thL: 64, thR: 64, thS: 1,   shL: -24, shR: -24, uaL: 50,  faL: 64,  uaR: 50,  faR: 64,  fsL: 1, fsR: 1,   wind: 0,  free: 0, str: 20 },
    cheer: { torso: 0, head: -5, thL: 13, thR: 13, thS: 1,   shL: 5,   shR: 5,   uaL: 138, faL: 170, uaR: 36,  faR: 66,  fsL: 1, fsR: 1,   wind: 0,  free: 0, str: 0 },
  };
  const PK = Object.keys(POSES.sit);
  const actor = {
    el: $('.actor'), body: $('.actor__body'), wind: $('.actor__wind'), svg: $('.actor__svg'),
    parts: {}, cur: { ...POSES.sit }, vel: {}, target: {}, state: '',
    fx: null, fy: 0, landedAt: 0, footY: 204, blinkAt: 2, wasSeated: true, handR: [0, 0],
  };
  PK.forEach(p => { actor.vel[p] = 0; });

  function buildActor() {
    const art = actorArt();
    const g = n => `<g data-p="${n}">${art[n]}</g>`;
    const legs = ['thL', 'thR', 'shL', 'shR'], top = ['torso', 'uaL', 'uaR', 'faL', 'faR'];
    const order = ['hood', ...legs, ...top, 'strL', 'strR', 'mug', 'yostr', 'yo', 'head'];
    // Trousers and hoodie are each drawn twice: every piece as an ink silhouette,
    // then every piece as a flat fill on top. Outlines survive only around the
    // whole garment, so a bent arm or leg has no seam at the joint.
    const garment = (parts, between = '') => `<g class="ink">${parts.map(g).join('')}</g>${between}<g class="fl">${parts.map(g).join('')}</g>`;
    actor.svg.innerHTML = `<g class="ol">${order.map(g).join('')}</g><g class="art">${g('hood')}${garment(legs)}${garment(top, g('mug'))}${g('strL')}${g('strR')}${g('yostr')}${g('yo')}${g('head')}</g>`;
    order.forEach(n => { actor.parts[n] = $$(`[data-p="${n}"]`, actor.svg); });
    actor.hairwind = $$('.hairwind', actor.svg);
    actor.eyes = $('.art .eyes', actor.svg);
    actor.iris = $('.art .iris', actor.svg);
    actor.yoStr = $$('.art [data-p="yostr"] path', actor.svg);
    actor.steam = $('.art .steam', actor.svg);
    actor.drops = $('.art .drops', actor.svg);
  }

  function setPart(name, x, y, r, sx, sy) {
    let t = `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)})`;
    if (sx !== undefined) t += ` scale(${sx.toFixed(3)} ${sy.toFixed(3)})`;
    const els = actor.parts[name];
    for (let i = 0; i < els.length; i++) els[i].setAttribute('transform', t);
  }

  function poseActor(p, t) {
    const tr = p.torso * D2R, ct = Math.cos(tr), st = Math.sin(tr);
    const rot = (x, y) => [x * ct - y * st, x * st + y * ct];
    setPart('torso', 0, 0, p.torso); setPart('hood', 0, 0, p.torso);
    const [nx, ny] = rot(0, RIG.neckY);
    setPart('head', nx, ny, p.torso + p.head, RIG.head, RIG.head);
    let footY = 0, handL = [0, 0];
    for (const side of [-1, 1]) {
      const L = side < 0 ? 'L' : 'R';
      // leg
      const hx = side * RIG.hipX, ta = p['th' + L] * D2R, sa = p['sh' + L] * D2R;
      const kx = hx + side * Math.sin(ta) * RIG.thigh * p.thS, ky = Math.cos(ta) * RIG.thigh * p.thS;
      setPart('th' + L, hx, 0, -side * p['th' + L], 1, p.thS);
      setPart('sh' + L, kx, ky, -side * p['sh' + L]);
      footY = Math.max(footY, ky + Math.cos(sa) * (RIG.shin + 24));
      // arm
      const [sx, sy] = rot(side * RIG.shX, RIG.shY);
      const ua = p['ua' + L] * D2R, fa = p['fa' + L] * D2R, fs = p['fs' + L];
      const ex = sx + side * Math.sin(ua) * RIG.upper, ey = sy + Math.cos(ua) * RIG.upper;
      setPart('ua' + L, sx, sy, -side * p['ua' + L]);
      setPart('fa' + L, ex, ey, -side * p['fa' + L], 1, fs);
      if (side < 0) handL = [ex - Math.sin(fa) * RIG.fore * fs, ey + Math.cos(fa) * RIG.fore * fs];
      else actor.handR = [ex + Math.sin(fa) * (RIG.fore + 4) * fs, ey + Math.cos(fa) * (RIG.fore + 4) * fs];
      // hoodie strings
      const [gx, gy] = rot(side * 10.5, -126);
      const flut = REDUCED ? 0 : Math.sin(t * 9 + side) * 14 * p.wind;
      setPart('str' + L, gx, gy, p.torso + side * (-p.str + flut));
    }
    // mug: in hand, or floating alongside in free fall
    const fr = clamp(p.free, 0, 1.2);
    const mx = handL[0] + 4 + fr * (-52 + Math.sin(t * .9) * 16);
    const my = handL[1] - 4 + fr * (-64 + Math.cos(t * 1.2) * 14);
    setPart('mug', mx, my, fr * (150 + Math.sin(t * .7) * 50));
    actor.steam.style.opacity = actor.state === 'sit' ? clamp(1 - fr * 3, 0, 1) : 0;
    actor.drops.style.opacity = clamp(fr * 1.4 - .2, 0, 1);
    // hair in the wind
    const hw = `translate(0 -90) scale(1 ${(.1 + clamp(p.wind, 0, 1.1) * .9).toFixed(3)}) translate(0 90)`;
    actor.hairwind.forEach(h => h.setAttribute('transform', hw));
    actor.footY = footY;
  }

  /* The opening: a climb through cloud, the name slams in, and he drops into
     the chair. CSS runs the pictures (see "Opening sequence" in style.css);
     this keeps the altimeter, his pose and the landing in step with it. */
  const IN = { climb: 1, hit: 2.11, end: 3.4 };
  const intro = { on: false, landed: true, t0: 0, alt: 1, num: $('.intro__alt-num'), shown: -1 };
  function startIntro() {
    if (intro.on || !root.classList.contains('has-intro')) return;
    intro.on = true; intro.landed = false; intro.alt = 0; intro.t0 = performance.now();
    root.classList.add('intro-run');
  }
  function endIntro() {
    const was = intro.on;
    intro.on = false; intro.landed = true; intro.alt = 1;
    root.classList.remove('has-intro', 'intro-run');
    if (was) { requestAnimationFrame(() => measure()); setTimeout(() => root.classList.remove('intro-hit'), 1200); }
  }
  function introFrame(now) {
    if (!intro.on) return;
    const ti = (now - intro.t0) / 1000;
    intro.alt = 1 - (1 - clamp(ti / IN.climb, 0, 1)) ** 3;
    const big = Math.round(C.startAltitude * intro.alt / 10) * 10;
    if (big !== intro.shown) { intro.shown = big; intro.num.textContent = big.toLocaleString('en-US') + ' m'; }
    if (!intro.landed && ti >= IN.hit) {
      intro.landed = true;
      root.classList.add('intro-hit');
      // the letters take the shock: nearest ones jump the most
      letters.forEach(l => {
        const dx = l.cx - M.seat.x, dy = l.cy - M.seat.y, d = Math.hypot(dx, dy) || 1, f = clamp(1.25 - d / (nameSize * 2.2), .25, 1);
        l.vx += dx / d * 520 * f; l.vy -= 420 * f; l.vr += (dx > 0 ? 1 : -1) * 150 * f;
      });
      actor.vel.head += 420; actor.vel.thL += 260; actor.vel.thR += 260;
    }
    if (ti >= IN.end) endIntro();
  }

  /* The yo-yo: a weight on a string, simulated upright (screen-oriented) so it
     hangs with gravity on the ground and trails overhead in the fall. */
  const yo = { x: 0, y: 0, len: 12, spin: 0, ready: false };
  const YO = { period: 4.4, down: .08, up: .64, back: .72, long: 150, short: 12 };
  const yoCycle = t => (t % YO.period) / YO.period;
  function yoFlick(t) {
    const c = yoCycle(t);
    if (c < YO.down) return -16 * Math.sin(c / YO.down * Math.PI);
    if (c > YO.up && c < YO.back) return 12 * Math.sin((c - YO.up) / (YO.back - YO.up) * Math.PI);
    return 0;
  }
  function yoFrame(t, dt, rDeg, state, air, sx, sy, sc) {
    const a = rDeg * D2R, ca = Math.cos(a), sa = Math.sin(a);
    const [hx, hy] = actor.handR;
    const ax = hx * ca - hy * sa, ay = hx * sa + hy * ca;       // hand, upright space
    let want = 118, sleeping = false;
    if (REDUCED) want = 96;
    else if (state === 'sit' || state === 'cheer') {
      const c = yoCycle(t);
      sleeping = c > YO.down && c < YO.up;
      want = c < YO.up ? YO.long : YO.short;
    } else if (state === 'squat') want = YO.short;
    if (!yo.ready || REDUCED) { yo.ready = true; yo.len = want; yo.x = ax; yo.y = ay + want; yo.px = yo.x; yo.py = yo.y; }
    const steps = Math.max(1, Math.ceil(dt * 120)), h = dt / steps;
    for (let i = 0; i < steps && !REDUCED; i++) {
      // the string pays out as fast as the weight falls, and winds back quickly
      yo.len += clamp(want - yo.len, -520 * h, 900 * h);
      let gx = Math.sin(t * 2.3) * 420 * air, gy = lerp(2600, -2300, clamp(air * 1.4, 0, 1));
      // a nudge from the cursor
      const qx = sx + yo.x * sc - S.px, qy = sy + yo.y * sc - S.py, qd = Math.hypot(qx, qy);
      if (qd < 46 && qd > .01) { gx += qx / qd * 6500; gy += qy / qd * 3600; }
      const damp = Math.exp(-h * (air > .3 ? 3.2 : 1.5));
      const nx = yo.x + (yo.x - yo.px) * damp + gx * h * h, ny = yo.y + (yo.y - yo.py) * damp + gy * h * h;
      yo.px = yo.x; yo.py = yo.y; yo.x = nx; yo.y = ny;
      const dx = yo.x - ax, dy = yo.y - ay, d = Math.hypot(dx, dy) || 1;
      if (d > yo.len) { yo.x = ax + dx / d * yo.len; yo.y = ay + dy / d * yo.len; }
    }
    yo.spin = (yo.spin + dt * (REDUCED ? 0 : sleeping ? 1500 : 620)) % 360;
    // back to body space
    const lx = yo.x * ca + yo.y * sa, ly = -yo.x * sa + yo.y * ca;
    const slack = Math.max(0, yo.len - Math.hypot(yo.x - ax, yo.y - ay));
    const mx = (ax + yo.x) / 2, my = (ay + yo.y) / 2 + slack * .6 * (air > .5 ? -1 : 1);
    const cx = mx * ca + my * sa, cy = -mx * sa + my * ca;
    setPart('yo', lx, ly, yo.spin);
    const d = `M${hx.toFixed(1)} ${hy.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${lx.toFixed(1)} ${ly.toFixed(1)}`;
    actor.yoStr[0].setAttribute('d', d); actor.yoStr[1].setAttribute('d', d);
  }

  function actorFrame(t, dt) {
    if (!free.length) return;
    const s = S.smooth, sy = S.y;
    // free-fall position along the waypoints (Catmull-Rom)
    let fx, fy, fr;
    const n = free.length;
    if (s <= free[0].s) { fx = free[0].x; fy = free[0].y; fr = free[0].r; }
    else if (s >= free[n - 1].s) { fx = free[n - 1].x; fy = free[n - 1].y; fr = free[n - 1].r; }
    else {
      let i = 0; while (i < n - 2 && s >= free[i + 1].s) i++;
      const a = free[i], b = free[i + 1], p0 = free[i - 1] || a, p3 = free[i + 2] || b;
      const u = (s - a.s) / (b.s - a.s), u2 = u * u, u3 = u2 * u;
      const cr = key => .5 * (2 * a[key] + (-p0[key] + b[key]) * u + (2 * p0[key] - 5 * a[key] + 4 * b[key] - p3[key]) * u2 + (-p0[key] + 3 * a[key] - 3 * b[key] + p3[key]) * u3);
      fx = cr('x'); fy = cr('y'); fr = lerp(a.r, b.r, smooth(u));
    }
    const wSeat = 1 - smooth(ramp(s, 0, free[0].s));
    const gT = ramp(s, free[n - 1].s, M.max), wG = gT * gT;
    const air = (1 - wSeat) * (1 - wG);
    const speed = clamp(Math.abs(S.vel) / 60, 0, 1);

    if (!REDUCED) {
      fx += Math.sin(t * .9) * 11 * k; fy += Math.cos(t * 1.25) * 9 * k;
      fr += Math.sin(t * .7) * 7 + clamp(S.vel * .05, -16, 16);
    }
    if (actor.fx === null) { actor.fx = fx; actor.fy = fy; }
    const f = 1 - Math.exp(-dt * 7);
    actor.fx = lerp(actor.fx, fx, f); actor.fy = lerp(actor.fy, fy, f);

    const fallScale = mobile ? .5 : .56, landScale = mobile ? .56 : .62;
    const sc = k * lerp(lerp(fallScale, 1, wSeat), landScale, wG);
    let x = lerp(actor.fx, M.seat.x, wSeat), y = lerp(actor.fy, M.seat.y - sy, wSeat);
    x = lerp(x, M.ground.x, wG); y = lerp(y, M.ground.y - sy - actor.footY * sc, wG);
    const r = lerp(lerp(fr, 0, wSeat), 360, wG);

    // state
    let state;
    if (wSeat > .965) state = 'sit';
    else if (gT >= .985) {
      if (!actor.landedAt) { actor.landedAt = t; document.body.classList.add('is-landed'); }
      state = t - actor.landedAt < .3 ? 'squat' : 'cheer';
    } else state = gT > .6 ? 'brace' : 'fall';
    if (gT < .97 && actor.landedAt) { actor.landedAt = 0; document.body.classList.remove('is-landed'); }
    const dropping = intro.on && !intro.landed;
    if (dropping && state === 'sit') state = 'fall';
    if (state !== actor.state) { actor.state = state; actor.el.dataset.state = state; }
    const seated = wSeat > .9;
    if (seated !== actor.wasSeated) { actor.wasSeated = seated; document.body.classList.toggle('chair-empty', !seated); }

    // pose target, with limbs flailing in the air
    const P = POSES[state], T = actor.target;
    PK.forEach(key => { T[key] = P[key]; });
    if (!REDUCED) {
      if (state === 'fall') {
        const a = .55 + speed * .8;
        T.uaL += Math.sin(t * 5.1) * 14 * a;  T.faL += Math.sin(t * 6.3 + 1) * 24 * a;
        T.uaR += Math.sin(t * 4.7 + 2) * 14 * a; T.faR += Math.sin(t * 5.9 + .5) * 24 * a;
        T.thL += Math.sin(t * 4.3) * 11 * a;  T.shL += Math.sin(t * 5.2 + 1) * 20 * a;
        T.thR += Math.sin(t * 3.9 + 2) * 11 * a; T.shR += Math.sin(t * 4.8 + .3) * 20 * a;
        T.head += Math.sin(t * 3.1) * 6;
      } else if (state === 'sit') {
        T.head += Math.sin(t * 1.3) * 2.2; T.faL += Math.sin(t * .9) * 4;
        T.shR += Math.max(0, Math.sin(t * 7)) * 5; T.faR += yoFlick(t);
      } else if (state === 'cheer') {
        T.uaL += Math.sin(t * 2.6) * 5; T.faL += Math.sin(t * 2.6 + .6) * 5; T.head += Math.sin(t * 1.7) * 3; T.faR += yoFlick(t);
      }
    }
    const K = state === 'squat' ? 300 : state === 'cheer' ? 170 : 95, Dm = state === 'squat' ? 26 : 13;
    const steps = Math.max(1, Math.ceil(dt * 90)), h = dt / steps;
    PK.forEach(key => {
      if (REDUCED) { actor.cur[key] = T[key]; return; }
      for (let i = 0; i < steps; i++) {
        actor.vel[key] += ((T[key] - actor.cur[key]) * K - actor.vel[key] * Dm) * h;
        actor.cur[key] += actor.vel[key] * h;
      }
    });
    poseActor(actor.cur, t);
    yoFrame(t, dt, r, state, dropping ? 1 : air, x, y, sc);

    // eyes: follow the cursor while seated, blink now and then
    let ex = 0, ey = 0;
    if (state === 'sit' && S.px > -999) {
      const dx = S.px - x, dy = S.py - (y + (RIG.neckY - 40) * sc), d = Math.hypot(dx, dy) || 1;
      ex = dx / d * 2.2; ey = dy / d * 1.4;
    }
    if (t > actor.blinkAt + .13) actor.blinkAt = t + rand(2, 5);
    const bl = t > actor.blinkAt ? .1 : (state === 'sit' ? .86 : (state === 'fall' || state === 'brace' ? 1.3 : 1));
    actor.eyes.setAttribute('transform', `translate(0 -46.5) scale(1 ${bl}) translate(0 46.5)`);
    actor.iris.setAttribute('transform', `translate(${ex.toFixed(2)} ${ey.toFixed(2)})`);

    actor.el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
    actor.body.style.transform = `rotate(${r.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
    actor.wind.style.transform = `scale(${(sc / k).toFixed(3)})`;
    actor.wind.style.setProperty('--wind', dropping ? '1' : (air * clamp(.3 + speed, 0, 1)).toFixed(3));
    landingEl.style.setProperty('--g', wG.toFixed(3));
  }

  /* =====================================================================
     6. Scroll-linked scenery
     ===================================================================== */
  const sky = { day: $('.sky__layer--day'), gold: $('.sky__layer--gold'), night: $('.sky__layer--night'), sun: $('.sky__sun'), stars: $('.sky__stars') };
  const altEl = $('.alt'), altVal = $('.alt__val'), landingEl = $('.landing');
  const planeEl = $('.route__plane');
  const navLinks = $$('[data-nav]');
  let lastAlt = -1, lastNav = '', night = false;

  function sceneryFrame(t) {
    const s = S.smooth;
    // sky: morning -> day -> golden hour -> night
    const dayW = ramp(s, M.about.top - vh, M.about.top - vh * .2);
    const goldW = ramp(s, M.exp.top - vh * .9, M.exp.top - vh * .05);
    const nightW = smooth(ramp(s, M.contact.top - vh * 1.05, M.contact.top - vh * .38));
    sky.day.style.opacity = dayW.toFixed(3);
    sky.gold.style.opacity = goldW.toFixed(3);
    sky.night.style.opacity = nightW.toFixed(3);
    sky.stars.style.opacity = (nightW * nightW).toFixed(3);
    const p = clamp(s / M.max, 0, 1);
    sky.sun.style.transform = `translate3d(0,${(8 + p * 88).toFixed(2)}vh,0) scale(${(1 + goldW * .35).toFixed(3)})`;
    sky.sun.style.opacity = (1 - nightW).toFixed(3);
    if ((nightW > .55) !== night) { night = nightW > .55; document.body.classList.toggle('is-night', night); }

    // altimeter
    const pa = 1 - (1 - p) * intro.alt;
    const alt = Math.round(C.startAltitude * (1 - pa) / 5) * 5;
    if (alt !== lastAlt) { lastAlt = alt; altVal.textContent = alt.toLocaleString('en-US') + ' m'; }
    altEl.style.setProperty('--p', pa.toFixed(4));

    // clouds
    if (!REDUCED) for (const c of cloudEls) {
      const rel = c.box.top + c.box.h * .5 - S.y - vh * .5;
      if (rel < -vh * 1.6 - c.box.h * .5 || rel > vh * 1.6 + c.box.h * .5) continue;
      c.el.style.transform = `translate3d(${(Math.sin(t * .07 + c.ph) * 26).toFixed(1)}px,${(-rel * c.sp).toFixed(1)}px,0)`;
    }

    // stickers
    if (!REDUCED) for (const st of stickers) {
      const rel = st.box.top + st.box.h * .5 - S.y - vh * .5;
      st.el.style.transform = `translate3d(0,${(-rel * st.sp).toFixed(1)}px,0) rotate(${(st.r + rel * .012 + Math.sin(t * .8 + st.r) * 3).toFixed(2)}deg)`;
    }

    // about paragraph reads itself as you scroll
    const top = M.body.top - S.y;
    const pr = ramp(top, vh * .82, vh * .3 - M.body.h * .4);
    const N = rwords.length;
    rwords.forEach((w, i) => {
      const o = REDUCED ? 1 : .2 + .8 * clamp((pr * (N + 7) - i) / 7, 0, 1);
      if (Math.abs(o - w.o) > .01) { w.o = o; w.el.style.opacity = o.toFixed(2); }
    });

    // flight path
    if (route.len) {
      const ty = clamp(S.y + vh * .6 - route.top, 0, route.table[route.table.length - 1].y);
      const tb = route.table; let lo = 0, hi = tb.length - 1;
      while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (tb[mid].y < ty) lo = mid; else hi = mid; }
      const a = tb[lo], b = tb[hi], u = b.y > a.y ? clamp((ty - a.y) / (b.y - a.y), 0, 1) : 0;
      const l = lerp(a.l, b.l, u);
      const pt = route.dots.getPointAtLength(l), p2 = route.dots.getPointAtLength(Math.min(route.len, l + 6));
      const ang = Math.atan2(p2.y - pt.y, p2.x - pt.x) / D2R;
      planeEl.style.transform = `translate3d(${pt.x.toFixed(1)}px,${pt.y.toFixed(1)}px,0) rotate(${ang.toFixed(1)}deg)`;
      planeEl.style.opacity = ramp(ty, 0, 40).toFixed(2);
      route.trail.style.strokeDashoffset = (route.len - l).toFixed(1);
      stops.forEach((st, i) => {
        const on = REDUCED || pt.y >= route.nodes[i].y - 6;
        if (on !== st._on) { st._on = on; st.classList.toggle('is-on', on); }
      });
    }

    // nav highlight
    const mid = S.y + vh * .5;
    const cur = mid >= M.contact.top ? 'contact' : mid >= M.exp.top ? 'experience' : mid >= M.work.top ? 'work' : mid >= M.about.top ? 'about' : '';
    if (cur !== lastNav) { lastNav = cur; navLinks.forEach(a => a.classList.toggle('is-active', a.dataset.nav === cur)); }
  }

  /* hero letters lean away from the cursor and drift apart as you leave */
  function lettersFrame(dt) {
    if (REDUCED || S.y > M.hero.h) return;
    const size = nameSize, R = size * .85, steps = Math.max(1, Math.ceil(dt * 90)), h = dt / steps;
    letters.forEach((l, i) => {
      let tx = 0, ty = -S.y * (.05 + (i % 3) * .05), tr = S.y * .014 * (i % 2 ? 1 : -1);
      const dx = l.cx - S.px, dy = (l.cy - S.y) - S.py, d = Math.hypot(dx, dy);
      if (d < R && d > 0) { const f = (1 - d / R) ** 2; tx += dx / d * f * size * .13; ty += dy / d * f * size * .13; tr += (dx > 0 ? 1 : -1) * f * 7; }
      for (let n = 0; n < steps; n++) {
        l.vx += ((tx - l.x) * 130 - l.vx * 13) * h; l.x += l.vx * h;
        l.vy += ((ty - l.y) * 130 - l.vy * 13) * h; l.y += l.vy * h;
        l.vr += ((tr - l.r) * 130 - l.vr * 13) * h; l.r += l.vr * h;
      }
      l.el.style.transform = `translate3d(${l.x.toFixed(2)}px,${l.y.toFixed(2)}px,0) rotate(${l.r.toFixed(2)}deg)`;
    });
  }

  /* =====================================================================
     7. Footer mini-game: jump the brackets
     ===================================================================== */
  function initGame() {
    const wrap = $('.game'), cv = $('.game__canvas'), ctx = cv.getContext('2d');
    const scoreEl = $('.foot__score'), bestEl = $('.foot__best'), hint = $('.game__hint');
    const ch = C.character;
    const PAL = { h: '#e8eef8', s: ch.skin, k: INK, o: ch.hoodie, c: lum(ch.pants) < .42 ? mix(ch.pants, '#ffffff', .5) : ch.pants, w: '#ffffff' };
    const TOP = ['...hhhhh...', '..hhhhhhh..', '..hsssssh..', '..sksssks..', '...sssss...', '..ooooooo..', '.ooooooooo.', '.ooooooooo.', '.sooooooos.', '..ooooooo..', '..ccccccc..'];
    const LEGS = [['..ccc.ccc..', '.cc.....cc.', '.ww.....ww.'], ['...ccccc...', '...cc.cc...', '...ww.ww...']];
    const PX = 3, SW = 11 * PX, SH = 14 * PX, GLYPHS = ['{}', '[]', '<>', '()', '/>', '=>'];
    let W = 0, H = 104, dpr = 1;
    const g = { mode: 'demo', y: 0, vy: 0, obs: [], next: 260, score: 0, best: 0, deadAt: 0, dist: 0 };
    try { g.best = +localStorage.getItem('portfolio-best') || 0; } catch (e) { /* private mode */ }
    bestEl.textContent = 'Best ' + g.best;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight || 104;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    }
    function start() { g.mode = 'play'; g.obs = []; g.next = 320; g.score = 0; g.y = 0; g.vy = 0; wrap.classList.add('is-playing'); }
    function jump() {
      if (g.mode === 'demo') start();
      else if (g.mode === 'over') { if (performance.now() - g.deadAt > 350) start(); return; }
      if (g.y === 0) g.vy = -480;
    }
    function frame(dt) {
      if (!W) resize();
      const ground = H - 16, px = Math.min(56, W * .1);
      const speed = g.mode === 'demo' ? 170 : 250 + Math.min(g.score, 500) * .45;
      if (g.mode !== 'over') {
        g.vy += 1750 * dt; g.y += g.vy * dt; if (g.y > 0) { g.y = 0; g.vy = 0; }
        g.dist += speed * dt; g.next -= speed * dt;
        if (g.next <= 0) {
          const txt = GLYPHS[(Math.random() * GLYPHS.length) | 0];
          g.obs.push({ x: W + 20, txt, w: 25 });
          g.next = rand(300, 620);
        }
        g.obs.forEach(o => { o.x -= speed * dt; });
        g.obs = g.obs.filter(o => o.x > -60);
        if (g.mode === 'play') g.score += dt * 10;
        const near = g.obs.find(o => o.x + o.w > px);
        if (g.mode === 'demo' && near && near.x - (px + SW) < speed * .2 && g.y === 0) g.vy = -480;
        if (g.mode === 'play') for (const o of g.obs) {
          if (o.x < px + SW - 8 && o.x + o.w > px + 8 && g.y > -19) {
            g.mode = 'over'; g.deadAt = performance.now();
            if (g.score > g.best) { g.best = Math.floor(g.score); try { localStorage.setItem('portfolio-best', g.best); } catch (e) { /* ignore */ } }
            hint.textContent = 'Tripped on a bracket. Press space or tap to retry';
            wrap.classList.remove('is-playing');
          }
        }
      }
      // draw
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(223,232,247,.28)'; ctx.fillRect(0, ground, W, 1.5);
      ctx.fillStyle = 'rgba(223,232,247,.35)';
      for (let x = -(g.dist % 46); x < W; x += 46) ctx.fillRect(x, ground + 5, 7, 1.5);
      ctx.fillStyle = '#fff'; ctx.font = '700 21px "JetBrains Mono", ui-monospace, monospace'; ctx.textBaseline = 'alphabetic';
      g.obs.forEach(o => ctx.fillText(o.txt, o.x, ground - 3));
      const rows = TOP.concat(LEGS[g.y < 0 ? 0 : (Math.floor(g.dist / 14) % 2)]);
      const oy = ground - SH + g.y;
      if (g.mode === 'over' && Math.floor((performance.now() - g.deadAt) / 90) % 2 === 0 && performance.now() - g.deadAt < 540) { /* blink */ }
      else rows.forEach((row, ry) => { for (let rx = 0; rx < row.length; rx++) { const c = row[rx]; if (c === '.') continue; ctx.fillStyle = PAL[c]; ctx.fillRect(px + rx * PX, oy + ry * PX, PX, PX); } });
      scoreEl.textContent = g.mode === 'demo' ? '0' : Math.floor(g.score);
      bestEl.textContent = 'Best ' + g.best;
    }
    const visible = () => { const r = wrap.getBoundingClientRect(); return r.top < vh - 30 && r.bottom > 0; };
    cv.addEventListener('pointerdown', e => { e.preventDefault(); jump(); });
    $('.foot__jump').addEventListener('click', jump);
    window.addEventListener('keydown', e => {
      if (e.code !== 'Space' && e.code !== 'ArrowUp') return;
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'a' || tag === 'button' || tag === 'input' || tag === 'textarea') return;
      if (!visible()) return;
      e.preventDefault(); jump();
    });
    return { frame, resize, visible };
  }

  /* =====================================================================
     8. Boot
     ===================================================================== */
  renderContent();
  renderClouds();
  buildActor();
  $$('[data-split]').forEach(splitChars);

  route.el = $('.route');
  stops = $$('.stop');
  rwords = $$('.rw').map(el => ({ el, o: -1 }));
  letters = $$('.hl').map(el => ({ el, x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0, cx: 0, cy: 0 }));
  stickers = $$('.sticker').map(el => ({ el, sp: +el.dataset.sp, r: +el.dataset.r, box: null }));
  const game = initGame();

  // reveal on view
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add('is-in');
    if (en.target.parentElement.classList.contains('contact__head')) en.target.parentElement.classList.add('is-in');
    if (en.target.classList.contains('cards')) $$('.card', en.target).forEach(c => c.classList.add('is-in'));
    io.unobserve(en.target);
  }), { threshold: .3 });
  $$('[data-split]').forEach(el => io.observe(el));
  const cardsIO = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { $$('.card', en.target).forEach(c => c.classList.add('is-in')); cardsIO.disconnect(); }
  }), { threshold: .12 });
  cardsIO.observe($('.cards'));

  // cards tilt toward the cursor
  if (matchMedia('(hover: hover)').matches && !REDUCED) $$('.card').forEach(card => {
    const inner = $('.card__inner', card);
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      inner.style.setProperty('--ry', (((e.clientX - r.left) / r.width - .5) * 12).toFixed(2) + 'deg');
      inner.style.setProperty('--rx', (((e.clientY - r.top) / r.height - .5) * -10).toFixed(2) + 'deg');
    });
    card.addEventListener('pointerleave', () => { inner.style.setProperty('--ry', '0deg'); inner.style.setProperty('--rx', '0deg'); });
  });

  // copy the email address
  const copyBtn = $('.contact__copy');
  if (copyBtn) copyBtn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(C.contact.email); copyBtn.textContent = 'Copied'; }
    catch (e) { copyBtn.textContent = 'Press Ctrl/Cmd + C'; }
    setTimeout(() => { copyBtn.textContent = 'Copy address'; }, 1800);
  });

  window.addEventListener('pointermove', e => { S.px = e.clientX; S.py = e.clientY; }, { passive: true });
  document.addEventListener('pointerleave', () => { S.px = S.py = -9999; });

  let measureQueued = false;
  const queueMeasure = () => { if (measureQueued) return; measureQueued = true; requestAnimationFrame(() => { measureQueued = false; measure(); game.resize(); }); };
  window.addEventListener('resize', queueMeasure);
  window.addEventListener('load', queueMeasure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(queueMeasure);
  if ('ResizeObserver' in window) new ResizeObserver(queueMeasure).observe(document.body);

  measure();

  if (window.scrollY > 40) endIntro();
  else {
    const go = () => requestAnimationFrame(() => { measure(); startIntro(); });
    const fonts = document.fonts && document.fonts.load ? document.fonts.load('900 1em Archivo').catch(() => {}) : Promise.resolve();
    Promise.race([fonts, new Promise(r => setTimeout(r, 1500))]).then(go);
    const skip = e => { if (e.type !== 'keydown' || /^(Arrow|Page|End|Home| |Tab)/.test(e.key)) endIntro(); };
    ['wheel', 'touchmove', 'keydown'].forEach(n => window.addEventListener(n, skip, { passive: true }));
  }
  S.y = S.smooth = window.scrollY;

  let last = performance.now();
  function tick(now) {
    const real = Math.min((now - last) / 1000, .25), dt = real; last = now;
    S.t += dt;
    S.y = window.scrollY;
    const prev = S.smooth;
    S.smooth = REDUCED ? S.y : lerp(S.smooth, S.y, 1 - Math.exp(-real * 9));
    if (Math.abs(S.y - S.smooth) < .2) S.smooth = S.y;
    S.vel = real > 0 ? (S.smooth - prev) / real / 16 : 0;
    introFrame(now);
    sceneryFrame(S.t);
    lettersFrame(dt);
    actorFrame(S.t, dt);
    if (game.visible()) game.frame(Math.min(dt, .05));
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
