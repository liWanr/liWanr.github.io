---
icon: lucide/graph-star
title: 屌爆了的博客
hide: [toc]
---

<style>
.md-typeset .grid.cards > ul > li,
.md-typeset .grid.cards > .card { transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s; }
.md-typeset .grid.cards > ul > li:hover,
.md-typeset .grid.cards > .card:hover { transform: translateY(-3px); border-color: var(--md-accent-fg-color); }
.md-content__inner a:not(.md-source-file a) { color: var(--md-default-fg-color) !important; }
.md-content__inner a:hover:not(.md-source-file a) { color: var(--md-accent-fg-color) !important; }
.md-typeset .grid.cards.clickable > ul > li { position: relative; cursor: pointer; }
.md-typeset .grid.cards.clickable > ul > li a::after { content: ""; position: absolute; inset: 0; }
</style>

## 群*

///html | small
:octicons-light-bulb-16:
以下博客聚&合网站为我加入的组织，我也退出过一些，加一个自己喜欢的就好。
///

///html | div.grid.cards

-   **BlogsClub** <small>*PowerBy WhiteBear*</small>

    [官网](https://www.blogsclub.org/?inviteCode=6a8532bb) |
    [申请](https://www.blogsclub.org/apply.html?inviteCode=6a8532bb) |
    [空间穿梭](https://www.blogsclub.org/go){ data-no-utm } |
    [广场](https://www.blogsclub.org/members.html?inviteCode=6a8532bb) |
    [我](https://www.blogsclub.org/blog/792.html?inviteCode=6a8532bb)
    

-   **Other**

    [RSS订阅](https://logr.cn/){ title="Power by 全局变量" } |
    [可能吧](https://kenengba.com/){ title="Power by Jason Ng" } |
    [聚合阅读](https://lilog.cn/is/){ title="Power by Lilog" } |
    [博客汇](https://bkh.jyblog.com/){ title="Power by 倦意" } 

///

## 视奸

| Blog Name | WebSite | Intro | RSS | Avatar |
|:-:|:-:|:-:|:-:|:-:|
| liWanr | https://<!-- -->liwanr.com | Every nobody is Somebody. | [:lucide-rss:](/rss.xml) | ![avatar](/assets/avatar.webp){ width="64" .movie-links } <br> [更多](/about/#图标设计) |

///html | div.grid.cards.clickable[style="grid-template-columns: repeat(auto-fit, minmax(min(100%, 10rem), 1fr));"]
<ul id="links" data-src="https://hvstekmt1ltwdmwc.public.blob.vercel-storage.com/datas/links.json"><li>加载中…</li></ul>
///

<script>
(async () => {
  const list = document.getElementById("links");
  if (!list) return;
  const el = (tag, ...kids) => {
    const node = document.createElement(tag);
    node.append(...kids);
    return node;
  };
  const parseName = (raw) => {
    const pinned = raw.includes("**");
    const name = pinned ? raw.replace(/\*\*/g, "") : raw;
    return { pinned, name };
  };

  try {
    const res = await fetch(list.dataset.src);
    if (!res.ok) throw new Error(res.status);
    const entries = Object.entries(await res.json()).map(([rawName, value], idx) => {
      const { pinned, name } = parseName(rawName);
      const href = typeof value === "string" ? value : value?.url;
      return { pinned, name, href, idx, rand: Math.random() };
    });

    entries.sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      if (a.pinned) return a.idx - b.idx; // 置顶项按 JSON 原顺序
      return a.rand - b.rand; // 非置顶项随机排序
    });

    list.replaceChildren(...entries.map(({ name, href }) => {
      const a = el("a", el("span", name));
      a.href = href;
      return el("li", el("p", a));
    }));
  } catch (err) {
    console.error("友链加载失败", err);
    list.replaceChildren(el("li", "友链加载失败，请刷新重试"));
  }
})();
</script>