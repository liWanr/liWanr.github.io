(() => {
  if (window.__exploreBound) return;
  window.__exploreBound = true;

  const STEP = 200;       // 同一行相邻卡片错开时间（ms）
  const JITTER = 40;      // 额外随机抖动（ms）
  const DWELL = 120;      // 进入视窗后停留多久才开始加载（ms）
  const IDLE_DELAY = 250; // 视窗任务结束后多久开始补载（ms）
  const IDLE_LIMIT = 3;   // 补载并发数
  const BLANK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2 3'%3E%3Crect width='2' height='3' fill='%23888' fill-opacity='.2'/%3E%3C/svg%3E";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches || !window.IntersectionObserver;
  const queue = new Set(); // 已加载完、等待播放动画的卡片
  const idle = new Set();  // 正在补载的视窗外卡片
  let timer, idleTimer, busy = 0; // busy：正在加载的视窗内卡片数

  const el = (tag, props, ...kids) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...kids.filter(Boolean));
    return e;
  };

  // 设置地址；_blank 标记当前是否占位图（占位图的 error 事件要忽略）
  const put = (i, u) => (i._blank = u === BLANK, i.src = u);

  // 加载失败：依次换备用地址，都没有就用占位图
  const fail = ({ target: i }) => i._blank || put(i, i._urls[++i._k] ?? BLANK);

  const done = i => i._t?.done;

  // 开始加载（只发起一次，重复调用返回同一个 promise）；解码完成后标记 done
  const start = (i, priority) => {
    i.fetchPriority = priority;
    if (i._t) return i._t.p;
    const t = i._t = {}, abort = new Promise(r => t.stop = r);
    put(i, i._urls[i._k] ?? BLANK);
    return t.p = (async () => {
      // 解码失败时等 onerror 换完 src 后再试，直到不再变化
      for (let s; i._t === t && s !== i.src;) {
        s = i.src;
        try { await Promise.race([i.decode(), abort]); break; } catch {}
        await new Promise(r => setTimeout(r, 50));
      }
      if (i._t === t) t.done = true;
    })();
  };

  // 取消没加载完的请求：换回占位图，浏览器会中止请求；已完成的不动
  const cancel = i => {
    if (!i._t || i._t.done) return;
    i._t.stop();
    i._t = null;
    put(i, BLANK);
  };

  // 同一批准备好的卡片：按行分组，行内随机排序，依次错开出现
  const flush = () => {
    timer = 0;
    const rows = {};
    queue.forEach(c => c._in && (rows[c.offsetTop] ||= []).push(c));
    queue.clear();
    Object.values(rows).forEach(row => row.sort(() => Math.random() - .5).forEach((c, i) => {
      c.style.transitionDelay = `${i * STEP + Math.random() * JITTER}ms`;
      c.className = "explore-visible";
    }));
  };

  // 离视窗最近、还没加载的视窗外卡片
  const nextIdle = () => [...document.querySelectorAll(".explore li")]
    .filter(c => !c._in && !idle.has(c) && !done(c._i))
    .map(c => [Math.abs(c.getBoundingClientRect().top), c])
    .sort((a, b) => a[0] - b[0])[0]?.[1];

  // 补载：视窗内没有加载任务时才进行，优先级 low
  const pump = () => {
    for (let c; !busy && !document.hidden && idle.size < IDLE_LIMIT && (c = nextIdle());) {
      idle.add(c);
      start(c._i, "low").then(() => (idle.delete(c), pump()));
    }
  };

  const pumpSoon = () => (clearTimeout(idleTimer), idleTimer = setTimeout(pump, IDLE_DELAY));

  // 停留够久：放弃补载，优先加载本卡片，加载解码完再出现
  const enter = async c => {
    if (!c._in) return;
    idle.forEach(b => b !== c && cancel(b._i));
    idle.clear();
    busy++;
    await start(c._i, "high");
    busy--;
    if (c._in && done(c._i)) {
      queue.add(c);
      timer ||= setTimeout(() => requestAnimationFrame(flush), 30);
    }
    pumpSoon();
  };

  // 离开视窗：重置动画，取消没加载完的请求（补载中的除外）
  const leave = c => {
    queue.delete(c);
    c.style.transitionDelay = "";
    c.className = "explore-pending";
    idle.has(c) || cancel(c._i);
    pumpSoon();
  };

  const io = still ? null : new IntersectionObserver(entries => entries.forEach(({ target: c, isIntersecting }) => {
    c._in = isIntersecting;
    clearTimeout(c._wait);
    isIntersecting ? c._wait = setTimeout(enter, DWELL, c) : leave(c);
  }), { threshold: .1 });

  // 按 JSON 文件名写入数量：filmTV.json → filmTV-count，album.json → album-count
  // 页面里同一个 id 出现多次（标签标题和底部说明），所以要全部更新
  const showCount = (url, total) => {
    const name = url.split("/").pop().replace(/\.json.*$/, "");
    document.querySelectorAll(`[id="${name}-count"]`).forEach(n => n.textContent = total);
  };

  // 从 JSON 生成卡片（每个容器只请求一次）
  const setup = box => (box._p ||= (async () => {
    let data;
    try {
      data = await (await fetch(box.dataset.json)).json();
    } catch (e) {
      return console.error("explore: 读取 JSON 失败", box.dataset.json, e);
    }

    showCount(box.dataset.json, data.length);

    box.replaceChildren(el("ul", null, ...data.map(({ title, sub, img, link, backup }) => {
      const pic = el("img", {
        decoding: "async", onerror: fail, _k: 0, _blank: !still, _urls: [img, ...[].concat(backup || [])],
        alt: [title, sub].filter(Boolean).join(" ").replace(/<[^>]+>/g, "")
      });
      // 减少动画模式交给原生懒加载；否则先放占位图，由脚本按视窗调度
      still ? (pic.loading = "lazy", pic.src = img) : pic.src = BLANK;

      const li = el("li", { className: still ? "explore-visible" : "explore-pending", _i: pic },
        el(link ? "a" : "p", link && { href: link, target: "_blank", rel: "noopener" }, pic),
        el("p", { className: "explore-title", innerHTML: sub ? `${title} <small>${sub}</small>` : title }));
      io?.observe(li);
      return li;
    })));
  })());

  const init = async () => {
    await Promise.all([...document.querySelectorAll(".explore[data-json]")].map(setup));
    still || pumpSoon();
  };

  document.readyState === "loading" ? addEventListener("DOMContentLoaded", init, { once: true }) : init();
  window.document$?.subscribe(init);
})();