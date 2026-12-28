(() => {
  "use strict";
  const translations = {
    en: {
      skip: "Skip to content", navAbout: "About", navContact: "Contact",
      heroLabel: "Web developer", heroDesc: "I build thoughtful, interactive websites with a focus on motion and the web.",
      explore: "Explore profile", getInTouch: "Get in touch", drag: "Drag to rotate",
      scroll: "Scroll to explore", aboutLabel: "01 / Profile", aboutTitle: "About me",
      aboutLead: "I’m Maksiim, a web developer and a graduate of Minor in Tallinn.",
      aboutBody: "My studies focused on web development. I’m interested in creating expressive, responsive websites that feel intuitive to use.",
      education: "Education", focus: "Focus", focusValue: "Web development",
      contactLabel: "03 / Contact", contactTitle: "Let’s connect",
      contactBody: "For projects, opportunities, or a conversation about the web, reach out by email.",
      backTop: "Back to top ↑", pause: "Pause animation", play: "Play animation",
      scene: "Interactive metallic 3D knot. Drag or use arrow keys to rotate.",
      nav: "Main navigation", language: "Language", email: "Email Maksiim",
      navSkills: "Skills", skillsLabel: "02 / Skills", skillsTitle: "Skills & practice",
      stripWeb: "Web development", stripMotion: "Interactive interfaces",
      skillsIntro: "My current level is intermediate. I use different technologies depending on the task and am developing toward full-stack work.",
      tabFrontend: "Frontend", tabBackend: "Backend & data", tabTools: "Tools", skillCategories: "Skill categories",
      frontendDesc: "Building responsive web interfaces and interactive pages.",
      backendDesc: "Working with application logic, APIs and databases.",
      toolsDesc: "Designing, coding and managing changes with development tools.",
      practiceLabel: "Applied experience", studyLabel: "Study projects",
      practiceDesc: "I can build a website, configure a database and connect services using API keys.",
      studyDesc: "Databases, a personal application, a calculator and games.",
      title: "Maksiim Malikov — Web Developer", city: "Minor · Tallinn"
    },
    ru: {
      skip: "Перейти к содержимому", navAbout: "Обо мне", navContact: "Контакты",
      heroLabel: "Веб-разработчик", heroDesc: "Создаю продуманные интерактивные сайты с акцентом на движение и выразительный веб-дизайн.",
      explore: "Обо мне", getInTouch: "Связаться", drag: "Потяните для вращения",
      scroll: "Листайте вниз", aboutLabel: "01 / Профиль", aboutTitle: "Обо мне",
      aboutLead: "Я Максиим, веб-разработчик и выпускник Minor в Таллинне.",
      aboutBody: "Я изучал веб-разработку. Мне интересно создавать выразительные адаптивные сайты с интуитивным интерфейсом.",
      education: "Образование", focus: "Направление", focusValue: "Веб-разработка",
      contactLabel: "03 / Контакты", contactTitle: "На связи",
      contactBody: "Напишите мне по поводу проектов, работы или просто чтобы обсудить веб-разработку.",
      backTop: "Наверх ↑", pause: "Приостановить анимацию", play: "Запустить анимацию",
      scene: "Интерактивный металлический 3D-узел. Перетаскивайте или используйте стрелки для вращения.",
      nav: "Основная навигация", language: "Язык", email: "Написать Максииму",
      navSkills: "Навыки", skillsLabel: "02 / Навыки", skillsTitle: "Навыки и практика",
      stripWeb: "Веб-разработка", stripMotion: "Интерактивные интерфейсы",
      skillsIntro: "Мой уровень — средний. Использую разные технологии в зависимости от задачи и развиваюсь в направлении Full-stack.",
      tabFrontend: "Frontend", tabBackend: "Backend и данные", tabTools: "Инструменты", skillCategories: "Категории навыков",
      frontendDesc: "Создание адаптивных веб-интерфейсов и интерактивных страниц.",
      backendDesc: "Работа с логикой приложений, API и базами данных.",
      toolsDesc: "Проектирование, программирование и управление изменениями.",
      practiceLabel: "Практические навыки", studyLabel: "Учебные проекты",
      practiceDesc: "Могу создать сайт, настроить базу данных и подключить сервисы с помощью API-ключей.",
      studyDesc: "Базы данных, собственное приложение, калькулятор и игры.",
      title: "Maksiim Malikov — Веб-разработчик", city: "Minor · Таллинн"
    },
    et: {
      skip: "Liigu sisu juurde", navAbout: "Minust", navContact: "Kontakt",
      heroLabel: "Veebiarendaja", heroDesc: "Loon läbimõeldud ja interaktiivseid veebisaite, keskendudes liikumisele ja väljendusrikkale veebidisainile.",
      explore: "Tutvu profiiliga", getInTouch: "Võta ühendust", drag: "Pööra lohistades",
      scroll: "Keri avastamiseks", aboutLabel: "01 / Profiil", aboutTitle: "Minust",
      aboutLead: "Olen Maksiim, veebiarendaja ja Tallinna Minori lõpetanu.",
      aboutBody: "Õppisin veebiarendust. Mind huvitab väljendusrikaste, kohanduvate ja intuitiivselt kasutatavate veebisaitide loomine.",
      education: "Haridus", focus: "Fookus", focusValue: "Veebiarendus",
      contactLabel: "03 / Kontakt", contactTitle: "Võta ühendust",
      contactBody: "Kirjuta mulle projektide, tööpakkumiste või veebiarenduse teemal.",
      backTop: "Tagasi üles ↑", pause: "Peata animatsioon", play: "Käivita animatsioon",
      scene: "Interaktiivne metallist 3D-sõlm. Pööramiseks lohista või kasuta nooleklahve.",
      nav: "Põhinavigatsioon", language: "Keel", email: "Kirjuta Maksiimile",
      navSkills: "Oskused", skillsLabel: "02 / Oskused", skillsTitle: "Oskused ja praktika",
      stripWeb: "Veebiarendus", stripMotion: "Interaktiivsed liidesed",
      skillsIntro: "Minu tase on keskmine. Kasutan tehnoloogiaid vastavalt ülesandele ja arenen täislahenduste arendaja suunas.",
      tabFrontend: "Frontend", tabBackend: "Backend ja andmed", tabTools: "Tööriistad", skillCategories: "Oskuste kategooriad",
      frontendDesc: "Kohanduvate veebiliideste ja interaktiivsete lehtede loomine.",
      backendDesc: "Rakenduste loogika, API-de ja andmebaasidega töötamine.",
      toolsDesc: "Kavandamine, programmeerimine ja muudatuste haldamine.",
      practiceLabel: "Praktilised oskused", studyLabel: "Õppeprojektid",
      practiceDesc: "Oskan luua veebisaidi, seadistada andmebaasi ja ühendada teenuseid API-võtmete abil.",
      studyDesc: "Andmebaasid, oma rakendus, kalkulaator ja mängud.",
      title: "Maksiim Malikov — Veebiarendaja", city: "Minor · Tallinn"
    }
  };
  const canvas = document.getElementById("orb");
  const toggle = document.getElementById("motion-toggle");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  let language = "en";
  let paused = reduced.matches;
  function updateToggle() {
    toggle.setAttribute("aria-label", translations[language][paused ? "play" : "pause"]);
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.firstElementChild.textContent = paused ? "▶" : "Ⅱ";
    document.body.classList.toggle("motion-paused", paused);
  }
  function setLanguage(next) {
    if (!translations[next]) return;
    language = next;
    const t = translations[next];
    document.documentElement.lang = next;
    document.title = t.title;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (t[key]) {
        el.textContent = t[key];
        if (key === "aboutTitle" || key === "contactTitle") {
          const dot = document.createElement("span");
          dot.className = "accent";
          dot.textContent = ".";
          el.append(dot);
        }
      }
    });
    document.querySelectorAll("[data-lang]").forEach(el => el.setAttribute("aria-pressed", String(el.dataset.lang === next)));
    document.querySelector(".nav").setAttribute("aria-label", t.nav);
    document.querySelector(".languages").setAttribute("aria-label", t.language);
    document.querySelector(".skill-tabs").setAttribute("aria-label", t.skillCategories);
    document.querySelector(".contact-arrow").setAttribute("aria-label", t.email);
    document.querySelector(".city").textContent = t.city;
    canvas.setAttribute("aria-label", t.scene);
    updateToggle();
    try { localStorage.setItem("portfolio-language", next); } catch (_) {}
  }
  let saved = "en";
  try { saved = localStorage.getItem("portfolio-language") || "en"; } catch (_) {}
  setLanguage(saved in translations ? saved : "en");
  document.querySelectorAll("[data-lang]").forEach(el => el.addEventListener("click", () => setLanguage(el.dataset.lang)));
  const skillTabs = Array.from(document.querySelectorAll(".skill-tabs [role='tab']"));
  function selectSkillTab(index, focus) {
    skillTabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
    });
    if (focus) skillTabs[index].focus();
  }
  skillTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectSkillTab(index, false));
    tab.addEventListener("keydown", event => {
      let next;
      if (event.key === "ArrowRight") next = (index + 1) % skillTabs.length;
      if (event.key === "ArrowLeft") next = (index + skillTabs.length - 1) % skillTabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = skillTabs.length - 1;
      if (next !== undefined) { event.preventDefault(); selectSkillTab(next, true); }
    });
  });
  document.getElementById("year").textContent = new Date().getFullYear();
  const progress = document.querySelector(".progress");
  function updateProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  const hero = document.querySelector(".hero");
  if (window.matchMedia("(pointer: fine)").matches) {
    hero.addEventListener("pointermove", event => {
      if (paused) return;
      const rect = hero.getBoundingClientRect();
      hero.style.setProperty("--light-x", ((event.clientX - rect.left) / rect.width * 100) + "%");
      hero.style.setProperty("--light-y", ((event.clientY - rect.top) / rect.height * 100) + "%");
    }, { passive: true });
  }
  if ("IntersectionObserver" in window && !reduced.matches) {
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          reveal.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    document.querySelectorAll(".section-label, .about-layout, .skills-heading, .skill-console, .practice, .contact-layout, .contact-links").forEach(el => {
      el.classList.add("reveal");
      reveal.observe(el);
    });
    reduced.addEventListener("change", () => {
      if (reduced.matches) {
        document.querySelectorAll(".reveal").forEach(el => el.classList.add("is-visible"));
        reveal.disconnect();
      }
    });
  }

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) { toggle.hidden = true; return; }
  const add = (a,b) => a.map((v,i) => v+b[i]);
  const sub = (a,b) => a.map((v,i) => v-b[i]);
  const mul = (a,s) => a.map(v => v*s);
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  const norm = a => mul(a, 1/(Math.hypot(...a)||1));
  const dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const tau = Math.PI*2;
  const segments = 112, sides = 20;
  const center = t => [(2+Math.cos(3*t))*Math.cos(2*t), (2+Math.cos(3*t))*Math.sin(2*t), Math.sin(3*t)];
  const vertices = [], normals = [], faces = [];
  for (let i=0; i<segments; i++) {
    const t = tau*i/segments;
    const c = center(t);
    const tangent = norm(sub(center(t+.001),center(t-.001)));
    const u = norm(cross(tangent, [0,0,1]));
    const v = norm(cross(tangent,u));
    for (let j=0; j<sides; j++) {
      const a = tau*j/sides + t;
      const offset = add(mul(u, .40*Math.cos(a)), mul(v, .27*Math.sin(a)));
      vertices.push(add(c,offset));
      normals.push(norm(add(mul(u,Math.cos(a)/.40),mul(v,Math.sin(a)/.27))));
      const ni=(i+1)%segments, nj=(j+1)%sides;
      faces.push([i*sides+j,ni*sides+j,ni*sides+nj,i*sides+nj]);
    }
  }
  let width=0, height=0, rx=-.40, ry=.25, rz=-.35;
  let targetX=0, targetY=0, dragging=false, lastX=0, lastY=0, visible=true;
  let lastTime=0, frame=0, dirty=true, sceneTime=0;
  function resize() {
    const rect=canvas.getBoundingClientRect();
    width=rect.width; height=rect.height;
    const dpr=Math.min(window.devicePixelRatio || 1, 2);
    canvas.width=Math.round(width*dpr); canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    dirty=true;
  }
  function rotate(p, ax, ay, az) {
    const cx=Math.cos(ax), sx=Math.sin(ax), cy=Math.cos(ay), sy=Math.sin(ay), cz=Math.cos(az), sz=Math.sin(az);
    let [x,y,z]=p;
    [y,z]=[y*cx-z*sx,y*sx+z*cx];
    [x,z]=[x*cy+z*sy,-x*sy+z*cy];
    return [x*cz-y*sz,x*sz+y*cz,z];
  }
  const light=norm([-.65,.85,1.3]), rim=norm([.8,-.4,.8]), half=norm([-.25,.35,1]);
  // Three inclined light paths pass around the object in perspective.
  const orbitStyles = [
    { radius: 3.72, tilt: .83, roll: -.42, speed: .65, color: [125, 255, 211] },
    { radius: 3.95, tilt: 1.12, roll: .69, speed: -.48, color: [98, 193, 255] },
    { radius: 3.64, tilt: .53, roll: 1.56, speed: .37, color: [255, 206, 132] }
  ];
  function drawOrbits(front) {
    const size = Math.min(width, height) * .112;
    const point = (angle, orbit) => {
      const x = orbit.radius * Math.cos(angle);
      const y = orbit.radius * Math.sin(angle) * Math.cos(orbit.tilt);
      const z = orbit.radius * Math.sin(angle) * Math.sin(orbit.tilt);
      const ca = Math.cos(orbit.roll), sa = Math.sin(orbit.roll), perspective = 15 / (15 - z);
      return [width * .5 + (x * ca - y * sa) * size * perspective,
        height * .49 - (x * sa + y * ca) * size * perspective, z];
    };
    for (let k=0; k<orbitStyles.length; k++) {
      const orbit=orbitStyles[k], rgb=orbit.color.join(",");
      const isFront = p => p[2] > 1.1;
      if (!front) {
        ctx.beginPath();
        for (let i=0; i<=100; i++) {
          const p=point(i/100*tau, orbit);
          if (i===0) ctx.moveTo(p[0],p[1]); else ctx.lineTo(p[0],p[1]);
        }
        ctx.strokeStyle="rgba("+rgb+",.13)"; ctx.lineWidth=.8; ctx.stroke();
      }
      const head=sceneTime*orbit.speed+k*2.15+.6;
      const direction=Math.sign(orbit.speed);
      const steps=34;
      for (let i=steps; i>0; i--) {
        const a=point(head-direction*i*.022,orbit);
        const b=point(head-direction*(i-1)*.022,orbit);
        if (isFront(a)!==front) continue;
        const strength=1-i/steps;
        ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]);
        ctx.strokeStyle="rgba("+rgb+","+(.14+strength*.8)+")";
        ctx.lineWidth=.8+strength*2.2; ctx.stroke();
      }
      const p=point(head,orbit);
      if (isFront(p)===front) {
        ctx.save();
        ctx.shadowColor="rgb("+rgb+")"; ctx.shadowBlur=15;
        ctx.fillStyle="rgb("+rgb+")"; ctx.beginPath(); ctx.arc(p[0],p[1],3.1,0,tau); ctx.fill();
        ctx.shadowBlur=0; ctx.fillStyle="#f1fff9"; ctx.beginPath(); ctx.arc(p[0],p[1],1.3,0,tau); ctx.fill();
        ctx.restore();
      }
    }
  }
  function render() {
    if (!width || !height) return;
    ctx.clearRect(0,0,width,height);
    drawOrbits(false);
    const scale=Math.min(width,height)*.125;
    const transformed=vertices.map(p=>rotate(p,rx,ry,rz));
    const nrm=normals.map(p=>rotate(p,rx,ry,rz));
    const projected=transformed.map(([x,y,z])=>{
      const perspective=12/(12-z);
      return [width*.5+x*scale*perspective,height*.49-y*scale*perspective];
    });
    const sorted=faces.map(f=>({f,z:(transformed[f[0]][2]+transformed[f[1]][2]+transformed[f[2]][2]+transformed[f[3]][2])*.25})).sort((a,b)=>a.z-b.z);
    for (const {f} of sorted) {
      const n=norm(add(add(nrm[f[0]],nrm[f[1]]),add(nrm[f[2]],nrm[f[3]])));
      const diffuse=Math.max(0,dot(n,light));
      const spec=Math.pow(Math.max(0,dot(n,half)),28);
      const edge=Math.pow(Math.max(0,dot(n,rim)),5);
      const band=Math.pow(Math.max(0,Math.cos(n[1]*11+n[0]*3)),14)*.23;
      const b=Math.min(1,.12+.53*diffuse+.48*spec+.27*edge+band);
      const r=Math.round(24+180*b+40*spec);
      const g=Math.round(48+202*b);
      const bl=Math.round(55+177*b+20*edge);
      const color="rgb("+Math.min(255,r)+","+Math.min(255,g)+","+Math.min(255,bl)+")";
      ctx.beginPath();
      ctx.moveTo(...projected[f[0]]);
      for (let j=1;j<4;j++) ctx.lineTo(...projected[f[j]]);
      ctx.closePath(); ctx.fillStyle=color; ctx.strokeStyle=color; ctx.lineWidth=.65; ctx.fill(); ctx.stroke();
    }
    drawOrbits(true);
  }
  function animate(time) {
    const dt=lastTime ? Math.min((time-lastTime)/1000,.05) : 0;
    lastTime=time;
    if (visible && (!paused || dirty)) {
      if (!paused) sceneTime += dt;
      if (!paused && !dragging) {
        ry += dt*.19;
        rx += (targetX-rx)*Math.min(1,dt*2);
      }
      if (!paused && !dragging && targetY) { ry+=targetY*Math.min(1,dt*3); targetY*=.94; }
      render(); dirty=false;
    }
    frame=requestAnimationFrame(animate);
  }
  canvas.addEventListener("pointerdown", e=>{
    dragging=true; lastX=e.clientX; lastY=e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", e=>{
    if (dragging) {
      ry+=(e.clientX-lastX)*.009; rx+=(e.clientY-lastY)*.009;
      lastX=e.clientX; lastY=e.clientY; targetX=rx; dirty=true;
    } else if (e.pointerType==="mouse" && !paused) {
      targetX=Math.max(-.8,Math.min(.8,(e.clientY-canvas.getBoundingClientRect().top-height/2)/height));
      targetY=(e.clientX-canvas.getBoundingClientRect().left-width/2)/width*.025;
    }
  });
  function endDrag() { dragging=false; targetX=rx; }
  canvas.addEventListener("pointerup",endDrag);
  canvas.addEventListener("pointercancel",endDrag);
  canvas.addEventListener("keydown",e=>{
    if (!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    if (e.key==="ArrowLeft") ry-=.2;
    if (e.key==="ArrowRight") ry+=.2;
    if (e.key==="ArrowUp") rx-=.2;
    if (e.key==="ArrowDown") rx+=.2;
    targetX=rx; dirty=true;
  });
  toggle.addEventListener("click",()=>{ paused=!paused; dirty=true; updateToggle(); });
  reduced.addEventListener("change",()=>{ paused=reduced.matches; dirty=true; updateToggle(); });
  if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener("resize",resize);
  if ("IntersectionObserver" in window) new IntersectionObserver(entries=>{
    visible=entries[0].isIntersecting; if (visible) dirty=true;
  }).observe(canvas);
  resize();
  frame=requestAnimationFrame(animate);
})();
