(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---- nav: solid on scroll + mobile menu ---- */
  const nav = $('#nav'), burger = $('#burger'), links = $('#navLinks');
  const onNav = () => nav.classList.toggle('solid', scrollY > 60);
  addEventListener('scroll', onNav, { passive: true }); onNav();
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    links.classList.toggle('open');
  });
  $$('a', links).forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open'); links.classList.remove('open');
  }));

  /* ---- hero card: choose type -> CTA + form ---- */
  const cta = $('#heroCta'), typeSel = $('#typeSel');
  $$('.chip').forEach(c => c.addEventListener('click', () => {
    $$('.chip').forEach(x => x.classList.remove('active'));
    c.classList.add('active');
    cta.textContent = 'Nhận tư vấn ' + c.dataset.v;
    typeSel.value = c.dataset.v;
  }));

  /* ---- journey: scroll-driven fly-through ---- */
  const journey = $('#journey'), layers = $$('.layer', journey);
  const copies = $('#copies'), rooms = $('#rooms'), hotspots = $('#hotspots'), roomCount = $('#roomCount');
  const dots = $$('#dots li');
  const stages = [
    { room: 'Nhìn từ trên cao', title: 'Nhìn từ trên cao', desc: 'Góc nhìn flycam toàn khu: vị trí ngôi nhà, đường vào, mật độ cây xanh và hướng nắng – điểm khởi đầu của mọi bản thiết kế.', hot: 'Quy hoạch tổng thể khu ở', pos: ['50%', '42%'] },
    { room: 'Toàn cảnh', title: 'Toàn cảnh công trình', desc: 'Nhìn tổng thể khuôn viên: khối nhà, sân vườn và hồ bơi được bố trí hài hòa theo hướng nắng và gió.', hot: 'Kiến trúc hòa cùng cảnh quan', pos: ['52%', '50%'] },
    { room: 'Mặt tiền', title: 'Mặt tiền ấn tượng', desc: 'Ngôn ngữ kiến trúc hiện đại, ánh sáng tự nhiên và vật liệu bền vững tạo nên dấu ấn ngay từ cái nhìn đầu tiên.', hot: 'Kính cường lực & gỗ tự nhiên', pos: ['62%', '48%'] },
    { room: 'Phòng khách', title: 'Phòng khách rộng mở', desc: 'Không gian liền mạch với khu bếp và sân vườn, vật liệu chống ẩm phù hợp khí hậu nồm của miền Bắc.', hot: 'Ốp gỗ & đá tự nhiên', pos: ['70%', '38%'] },
    { room: 'Phòng ăn', title: 'Phòng ăn sum họp', desc: 'Bàn ăn đặt cạnh cửa sổ lấy sáng, bố trí liền khu bếp – nơi cả nhà quây quần mỗi bữa cơm.', hot: 'Bàn ăn gỗ & ghế bọc nhung', pos: ['48%', '58%'] },
    { room: 'Phòng bếp', title: 'Bếp mở tiện nghi', desc: 'Đảo bếp, tủ gỗ chống ẩm và thiết bị âm tủ, sắp xếp theo tam giác công năng để nấu nướng thuận tiện.', hot: 'Đảo bếp đá & tủ gỗ chống ẩm', pos: ['56%', '58%'] },
    { room: 'Phòng ngủ', title: 'Phòng ngủ thư giãn', desc: 'Tông màu trầm ấm, cách âm – cách nhiệt tốt cho cả mùa đông lạnh lẫn mùa hè oi bức.', hot: 'Đèn thả & rèm cản sáng', pos: ['64%', '30%'] },
    { room: 'Nhà vệ sinh', title: 'Nhà vệ sinh thoáng sạch', desc: 'Chống thấm kỹ, thông gió tự nhiên, sàn chống trơn và vật liệu dễ vệ sinh – khô thoáng cả những ngày nồm ẩm.', hot: 'Gạch chống trơn & bồn tắm đá', pos: ['46%', '56%'] },
    { room: 'Sân vườn', title: 'Sân vườn xanh mát', desc: 'Lối đi, tiểu cảnh và cây xanh hợp khí hậu miền Bắc, mang thiên nhiên vào từng góc sống của gia đình.', hot: 'Cây xanh hợp khí hậu miền Bắc', pos: ['42%', '62%'] },
    { room: 'Hồ bơi & sân thượng', title: 'Hồ bơi & sân thượng', desc: 'Góc nhìn rộng ra khoảng sân sau: hồ bơi, sân thượng và khu thư giãn ngoài trời cho những ngày hè.', hot: 'Hồ bơi & sân thượng', pos: ['50%', '66%'] },
    { room: 'Toàn cảnh về đêm', title: 'Toàn cảnh về đêm', desc: 'Hệ thống chiếu sáng ngoại thất tôn lên đường nét kiến trúc, tạo nên ngôi nhà ấm áp khi hoàng hôn buông xuống.', hot: 'Chiếu sáng ngoại thất ấm', pos: ['52%', '46%'] }
  ];
  const n = layers.length;

  // dựng sẵn nội dung cho từng cảnh; sau đó chỉ đổi opacity/transform theo tiến độ cuộn (không đổi chữ bằng timeout)
  const copyEls = stages.map(s => {
    const d = document.createElement('div'); d.className = 'copy';
    d.innerHTML = `<p class="eyebrow">Hành trình bước vào ngôi nhà</p><h3>${s.title}</h3><p>${s.desc}</p>`;
    copies.appendChild(d); return d;
  });
  const roomEls = stages.map(s => { const b = document.createElement('b'); b.textContent = s.room; rooms.appendChild(b); return b; });
  const hotEls = stages.map(s => {
    const h = document.createElement('div'); h.className = 'hotspot';
    h.style.left = s.pos[0]; h.style.top = s.pos[1];
    h.innerHTML = `<i></i><span>${s.hot}</span>`; hotspots.appendChild(h); return h;
  });

  // tải trước ảnh các cảnh để không bị khựng khi ảnh mới xuất hiện
  layers.forEach(l => {
    const m = /url\(['"]?(.*?)['"]?\)/.exec(l.style.getPropertyValue('--img'));
    if (m) { const im = new Image(); im.decoding = 'async'; im.src = m[1]; if (im.decode) im.decode().catch(() => {}); }
  });

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ease = x => x * x * (3 - 2 * x);
  const sm = (a, b, x) => ease(clamp((x - a) / (b - a)));
  const readTarget = () => {
    const r = journey.getBoundingClientRect();
    return clamp(-r.top / (r.height - innerHeight)) * (n - 1);
  };
  let target = readTarget(), cur = target, last = 0, raf = 0, shown = -1;

  function render() {
    layers.forEach((l, i) => {
      let op = 1, sc;
      if (i === 0) sc = 1 + 0.12 * clamp(cur);
      else {
        const local = clamp(cur - (i - 1));
        op = sm(0.05, 0.85, local);
        sc = 1 + 0.14 * (1 - ease(local)) + 0.12 * clamp(cur - i);
      }
      l.style.opacity = op.toFixed(3);
      l.style.transform = `translate3d(0,0,0) scale(${sc.toFixed(4)})`;
    });
    stages.forEach((_, i) => {
      const d = cur - i, a = Math.abs(d);
      const wc = ease(clamp((0.5 - a) / 0.3));
      copyEls[i].style.opacity = wc.toFixed(3);
      copyEls[i].style.transform = `translate3d(0,${(-d * 70).toFixed(1)}px,0)`;
      roomEls[i].style.opacity = wc.toFixed(3);
      hotEls[i].style.opacity = ease(clamp((0.3 - a) / 0.15)).toFixed(3);
    });
    const ri = clamp(Math.round(cur), 0, n - 1);
    if (ri !== shown) {
      shown = ri;
      roomCount.textContent = `Không gian ${ri + 1}/${n}`;
      dots.forEach((d, k) => d.classList.toggle('on', k === ri));
    }
  }
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    target = readTarget();
    cur += (target - cur) * (reduce ? 1 : 1 - Math.exp(-dt * 6));
    if (Math.abs(target - cur) < 0.0008) cur = target;
    render();
    raf = cur !== target ? requestAnimationFrame(frame) : 0;
  }
  function kick() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick);
  render();

  // "hút" về cảnh gần nhất: chỉ cần cuộn nhẹ là tự chuyển sang cảnh kế tiếp
  const stageY = i => journey.offsetTop + (journey.offsetHeight - innerHeight) * i / (n - 1);
  // nhảy tức thì (bỏ qua scroll-behavior:smooth của CSS) và đặt cảnh ngay, không "bay" qua các cảnh ở giữa
  const jumpNow = y => { scrollTo({ top: y, behavior: 'instant' }); target = cur = readTarget(); render(); };
  const goStage = i => {
    const y = stageY(i);
    if (reduce || Math.abs(readTarget() - i) > 2) jumpNow(y);  // xa quá 2 cảnh thì nhảy thẳng
    else scrollTo({ top: y, behavior: 'smooth' });
  };
  // bấm menu (Không gian / Giới thiệu / Dịch vụ...): nếu đường cuộn đi xuyên qua phần "Không gian" thì nhảy thẳng, không lướt qua từng ảnh
  const jStart = () => journey.offsetTop, jEnd = () => journey.offsetTop + journey.offsetHeight - innerHeight;
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    const id = a.getAttribute('href').slice(1);
    const el = id ? document.getElementById(id) : null;
    if (id && !el) return;
    const cs = el && getComputedStyle(el);
    const y = el ? Math.max(0, Math.round(el.getBoundingClientRect().top + scrollY - (parseFloat(cs.scrollMarginTop) || 0) - (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0))) : 0;
    const lo = Math.min(scrollY, y), hi = Math.max(scrollY, y);
    const crosses = hi > jStart() + 1 && lo < jEnd() - 1;      // đoạn cuộn có chạm vào hành trình
    const endsAtStart = el === journey && scrollY <= jStart();  // từ phía trên xuống đầu hành trình: không qua cảnh nào
    if (!crosses || endsAtStart) return;                        // để trình duyệt cuộn mượt như bình thường
    e.preventDefault();
    jumpNow(y);
    if (id) history.pushState(null, '', '#' + id);
  });
  // quay lại tab trình duyệt: đặt cảnh khớp vị trí cuộn ngay, không chạy bù hoạt ảnh
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { target = cur = readTarget(); render(); } });
  let lastY = scrollY, dir = 1, snapTimer = 0;
  addEventListener('scroll', () => {
    if (scrollY !== lastY) dir = scrollY > lastY ? 1 : -1;
    lastY = scrollY;
    clearTimeout(snapTimer);
    snapTimer = setTimeout(() => {
      const t = readTarget();
      if (t <= 0.001 || t >= n - 1 - 0.001) return;          // đầu/cuối hành trình: để cuộn tự nhiên
      const base = Math.floor(t), f = t - base;
      if (f < 0.001) return;                                  // đã nằm đúng cảnh
      const go = dir > 0 ? (f > 0.12 ? base + 1 : base) : (f < 0.88 ? base : base + 1);
      goStage(go);
    }, 130);
  }, { passive: true });
  dots.forEach((d, i) => { d.style.cursor = 'pointer'; d.addEventListener('click', () => goStage(i)); });

  /* ---- reveal on scroll ---- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => io.observe(el));

  /* ---- count-up stats ---- */
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    co.unobserve(e.target);
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now(), dur = 1600;
    const step = now => {
      const k = clamp((now - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
      el.textContent = v + suf;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  $$('[data-count]').forEach(el => co.observe(el));

  /* ---- theo dõi quảng cáo: sự kiện cho GA4 / Google Ads / Meta Pixel ---- */
  const track = (event, params = {}) => {
    window.dataLayer.push({ event, ...params });
    if (typeof gtag === 'function') gtag('event', event, params);
    if (typeof fbq === 'function') {
      if (event === 'generate_lead') fbq('track', 'Lead');
      else if (event === 'click_call' || event === 'click_zalo') fbq('track', 'Contact');
    }
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-track]');
    if (a) track(a.dataset.track, { link_url: a.href });
  });

  /* ---- lưu UTM / gclid / fbclid để biết khách đến từ chiến dịch nào ---- */
  const KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];
  let attribution = {};
  try {
    const q = new URLSearchParams(location.search);
    const saved = JSON.parse(sessionStorage.getItem('attr') || '{}');
    KEYS.forEach(k => { if (q.get(k)) saved[k] = q.get(k).slice(0, 200); });
    sessionStorage.setItem('attr', JSON.stringify(saved));
    attribution = saved;
  } catch (_) {}

  /* ---- form liên hệ ----
     Muốn nhận khách thật: điền địa chỉ nhận dữ liệu vào FORM_ENDPOINT
     (Google Apps Script, Formspree, API riêng…). Để trống = chế độ xem thử, không gửi đi đâu. */
  const FORM_ENDPOINT = '';
  const form = $('#form'), ok = $('#formOk');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (form.website.value) return;                      // bẫy bot
    let valid = true;
    $$('[required]', form).forEach(f => {
      const bad = !f.value.trim() || (f.name === 'phone' && !/^[0-9 +().-]{8,}$/.test(f.value.trim()));
      f.classList.toggle('err', bad); if (bad) valid = false;
    });
    if (!valid) return;
    const data = { ...Object.fromEntries(new FormData(form)), ...attribution, page: location.href, time: new Date().toISOString() };
    delete data.website;
    const btn = $('button[type=submit]', form); btn.disabled = true;
    try {
      if (FORM_ENDPOINT) {
        const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error('send failed');
      }
      track('generate_lead', { lead_type: data.type || '', city: data.city || '' });
      ok.textContent = 'Cảm ơn bạn! AURA sẽ liên hệ lại trong thời gian sớm nhất.';
      ok.hidden = false; form.reset();
      $$('.chip').forEach((c, i) => c.classList.toggle('active', i === 0));
      cta.textContent = 'Nhận tư vấn Nhà phố';
    } catch (_) {
      ok.textContent = 'Chưa gửi được. Bạn vui lòng gọi hotline 0900 000 000 để được hỗ trợ ngay.';
      ok.hidden = false;
    } finally { btn.disabled = false; }
  });

  $('#year').textContent = new Date().getFullYear();
})();
