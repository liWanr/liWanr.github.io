---
title: 关于
hide: [navigation, path]
---

///html | style
.md-nav--lifted {
    display: none !important;
}
///

<link rel="stylesheet" href="/assets/stylesheets/about.css">

## :lucide-duck: 图标设计

![Logo Design Guidelines / Logo 设计规范](/assets/images/about/LDG.webp)

<figcaption align="center">Logo Design Guidelines / Logo 设计规范</figcaption>

////html | div.grid

///html | div

**图标结构说明**

- 图标比例采用 $n\times n$ 的正方形，实际图标比例 $S=\frac{5n}{8}$
- 画布四周的留白 $M=\frac{n-S}{2}=\frac{3n}{16}$
- 图标由三个宽高相同的矩形横向排列组成，第一个代表 `l`, 后两个组合在一起代表 `W`

///

///html | div

**实际图标几何设计**

- 图标各矩形高度 $H_i=\frac{5n}{8}$，各矩形宽度 $W_i=\frac{H_i}{4}=\frac{5n}{32}$
- 各矩形间距 $G=\frac{S}{8}=\frac{5n}{64}$
- 第二个矩形右下角、第三个矩形左下角取椭圆四分之一弧作圆角，椭圆水平半轴 $R_x=\frac{5n}{32}$，垂直半轴 $R_y=\frac{3R_x}{2}=\frac{15n}{64}$

///

///html | div

**海报结构说明**

- 海报构图根据实际图标尺寸设计，最终采用 $W_p\times{n}$ 的横向构图
- 海报宽度 $W_p=2M+3S+2G=\frac{3S}{5}+3S+\frac{S}{4}=\frac{77S}{20}$
- 海报内部左侧为图标，右侧为 Slogan 文本， 字体为 [MiSans](https://hyperos.mi.com/font)
- Slogan 分为 `EVERY NOBODY IS` / `SOMEBODY` 两行，行间距 $125\%$

///

///html | div

**海报与全尺寸图标几何设计**

- 海报内容四周留白 $M=\frac{3S}{10}$，图标与文本框的间距 $G=\frac{S}{8}$
- 文本框宽度 $W_t=2S+G=\frac{17S}{8}$，高度为 $H_i=\frac{5n}{8}$
- 第一行字号 $F_1=\frac{G}{2}=\frac{S}{16}$，第二行字号 $F_2=\frac{S}{8}$
- 全尺寸图标无留白，即全尺寸实际比例也为 $n\times n$ 的正方形构图

///

////

////html | div.grid[style='grid-template-columns: repeat(auto-fit, minmax(min(100%, 5rem), 1fr));']

///html | span[style='grid-column: span 1;' align="center"]
![avatar 256×256](/assets/avatar.webp){ width="128" }

<figcaption><u><strong>推荐 256×256</strong></u></figcaption>
///

///html | span[style='grid-column: span 1;' align="center"]
![fullsize 256×256](/assets/images/about/fullsize.webp){ width="128" }

<figcaption>全尺寸 256×256</figcaption>
///

///html | span[style='grid-column: span 2;' align="center"]
![poster 616×256](/assets/images/about/poster.webp){ width="308" }

<figcaption>海报 616×256</figcaption>
///

///html | span[style='grid-column: span 2;' align="center"]
![experimental poster 616×256](/assets/images/about/experiment-poster.webp){ width="308" }

<figcaption>实验性海报 616×256</figcaption>
///

////

:lucide-lightbulb: 更多：[SVG](/assets/images/about/logo.svg) / [头像 2048×2048 PNG](/assets/images/about/2048×2048.png) / [实验性头像 2048×2048 PNG](/assets/images/about/experimental-2048×2048.png) / 接受邮件定制尺寸及格式

## :lucide-ev-charger: 提供动力

///html | div.grid.cards
-   :lucide-bug-play: **框架生成**

    基于静态网站生成器
    [Zensical](https://zensical.org/) <small>`v0.1.8`</small>

-   :lucide-cloud-upload: **托管平台**

    [Vercel](https://vercel.com/)
    / [家用服务器](https://local.liwanr.com:2525)
    / [GitHub Pages](https://docs.github.com/pages)
    
-   :lucide-code-xml: **编码存储**

    - 使用 [VS Code](https://code.visualstudio.com/) 进行代码编写与维护
    - 网站内容主要使用 [Markdown](https://commonmark.org/) 编写
    - 源码与站点资源均纳入 [Git](https://git-scm.com/) 版本管理

-   :lucide-type-outline: **其他**

    - 常规文字采用 [小米字体](https://hyperos.mi.com/font)，等宽文字采用 [JetBrains Mono](https://www.jetbrains.com/lp/mono/)
    - 评论功能使用 [Vercel](https://vercel.com/) 服务器部署的 [Twikoo](https://twikoo.js.org/) 系统
    - 订阅及评论提交使用 [Cloudflare](https://cloudflare.com/) 进行 Robot 验证

///

## :lucide-history: 历程轨迹

///tab | **2026年初**

- 框架使用[**Zensical**](https://zensical.org/)，本地服务器部署 + [GitHub Pages](https://liwanr.github.io/) + [Vercel](https://vercel.com/) + [Netlify](https://netlify.com/)
- 域名更为**liWanr.com**，网站更名**liWanr**
- 迁移并整理之数据，继续写技术内容和经验分享
- 2026/03/22，基于 [giscus](https://giscus.app/) 增加评论功能，次日发表第一篇文
- 2026/07/06，增加订阅功能并移除 Netlify 部署
- 2026/12/21，古法手搓全新的网站 Logo，发布图标设计说明
- 2026/12/25，将评论系统改为 [Twikoo](https://twikoo.js.org/) 并增加相关功能

///

///tab | **2024年底**

- 框架使用[**Material for MkDocs**](https://squidfunk.github.io/mkdocs-material/)，本地服务器部署 + [GitHub Pages](https://liwanr.github.io/mkdocs/)
- 域名未做更改，但中期将网站更名为**Easton**
- 迁移并整理之前的数据，开始大量记录技术内容
- 用[**Ngxin**](https://nginx.org/)部署静态文件服务
- 后期个人原因较少写笔记，但一直热衷于修改样式

///

///tab | **2024年中**

- 框架使用[**Poetize**](https://poetize.cn/)(现在被开发者卖了)，在阿里云上部署
- 域名更新为**liiiiy.cn**，后期网站更名**Yearn**
- 少量记录技术经验，主要更新网站书签
- 框架愈发臃肿，感觉偏离博客初衷，就放弃这个框架了，数据保留

///

///tab | **2023年初**

- 框架使用[**Halo**](https://www.halo.run/)，主题使用过[Hao](https://www.halo.run/store/apps/app-MgZJX)、[PIX](https://www.halo.run/store/apps/app-TUSTB)，在腾讯云和阿里云均有部署使用
- 域名依旧是**liy666.cn**，网站依旧为**LiY**
- 主要用于记录个人学习经验笔记
- 服务器过期没续费，数据全部丢失，主要是也没有多少东西

///

///tab | **2021年初**

- 框架使用[**Notion**](https://www.notion.com/)，未使用服务器，使用的是官方云存档，有会员
- 域名使用**liy666.cn**，网站取名为**LiY**
- 主要用于记录比赛笔记与经验
- 后续会员过期不给看笔记，跟客服沟通妄想导出，但客服不通人性，遂注销账号，属于是一怒之下怒了一下，数据全部丢失

///

## :lucide-computer: 战机可查

<div class="divider">编程机 · Dev Machine</div>

///html | div.grid.cards[style='font-family: JetBrains Mono;']
-   <small>:material-apple-finder: MacOS</small><br>
    **M3Pro MacBook Pro 14" 2023**<br>
    <span class="badge theme">18GB RAM</span>
    <span class="badge">512GB SSD</span>

-   <small>:simple-linux: Linux</small><br>
    **RTX 3060 ROG M16  2021**<br>
    <span class="badge theme">i7-11800H</span>
    <span class="badge">16GB RAM</span>
    <small>[:lucide-mouse-pointer-click:去看看](https://rog.asus.com.cn/laptops/rog-zephyrus/2021-rog-zephyrus-m16-series/)</small>
///

<div class="divider">
游戏主机
<span class="dot"></span>
System Specs
</div>

///html | div.grid.cards[style='grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr)); font-family: JetBrains Mono;']
-   <small>:lucide-layout-dashboard: 主板</small><br>
    **ASUS TUF GAMING B650M-PLUS**<br>
    <span class="badge theme">光环同步</span>
    <span class="badge">WIFI 6E</span>
    <small>[:lucide-mouse-pointer-click:去看看](https://www.asus.com/us/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b850m-plus-wifi/)</small>

-   <small>:lucide-cpu: CPU</small><br>
    **AMD Ryzen™ 7 7800X3D**<br>
    <span class="badge theme">3D V-Cache</span>
    <span class="badge">8 核心</span>
    <small>[:lucide-mouse-pointer-click:去看看](https://www.amd.com/en/products/processors/desktops/ryzen/7000-series/amd-ryzen-7-7800x3d.html)</small>

-   <small>:lucide-gpu: GPU</small><br>
    **GeForce RTX 4070 Ti SUPER**<br>
    <span class="badge theme">16 GB</span>
    <span class="badge">iGame Advanced OC</span>
    <small>[:lucide-mouse-pointer-click:去看看](https://www.colorful.cn/home/product?mid=102&id=951619eb-5066-4258-810e-c5ec2bbd32be)</small>

-   <small>:lucide-memory-stick: RAM</small><br>
    **XPG D300 16 GB × 2**<br>
    <span class="badge theme">6000 MHz</span>
    <span class="badge">DDR5</span>
    <small>[:lucide-mouse-pointer-click:去看看](https://xpg.adata.com.cn/cn/xpg/dram-modules-lancer-rgb-ddr5?tab=desc)</small>

-   <small>:lucide-hard-drive: 存储</small><br>
    **Predator GM7000  1 TB**<br>
    <span class="badge theme">PCIe4.0</span>
    <span class="badge">M.2 SSD</span>
    <small>[:lucide-mouse-pointer-click:去看看](https://www.predatorstorage.com/products/pcie-m-2-ssd/predator-gm7000-pcie-4-ssd/)</small>

-   <small>:lucide-hard-drive: 存储</small><br>
    **WesternDigital Blue 2 TB**<br>
    <span class="badge theme">256MB</span>
    <span class="badge">7200RPM</span>
    <small>[:lucide-mouse-pointer-click:去看看](https://www.westerndigital.com/products/internal-drives/wd-blue-desktop-sata-hdd?sku=WD20EZBX)</small>

-   <small>:lucide-thermometer-snowflake: 散热器</small><br>
    **TCOMAS SJ-A090 360**<br>
    <span class="badge theme">水冷</span>
    <span class="badge">35.7dB</span>
    <small>[:lucide-mouse-pointer-click:去看看](https://cougargaming.com/products/cases/mx600-rgb/)</small>

-   <small>:lucide-zap: 电源</small><br>
    **GreatWall F-850BL (92+) F8MP**<br>
    <span class="badge theme">850W</span>
    <span class="badge">92%效率</span>
    <small>[:lucide-mouse-pointer-click:去看看](https://www.gwpst.cn/product/detail/301.html)</small>

-   <small>:lucide-pc-case: 机箱</small><br>
    **GOUGAR MX600 RGB Black**<br>
    <span class="badge theme">全塔</span>
    <span class="badge">风扇≦9</span>
    <small>[:lucide-mouse-pointer-click:去看看](https://cougargaming.com/products/cases/mx600-rgb/)</small>

<!-- -   <small>:lucide-fan: 风扇</small><br>
    **Jungle Leopard PRISM 4 MAX × 6**<br>
    <span class="badge theme">神光同步</span>
    <span class="badge">≦20dBA</span>
    <small>[:lucide-mouse-pointer-click:去看看](https://www.jlcpucooler.com/prism-4-max-black-edition-product/)</small> -->
///

<div class="divider">外设 · Peripherals</div>

///html | div.grid.cards[style='font-family: JetBrains Mono;']

-   <small>:lucide-monitor: 显示器</small><br>
    **SANC G73 2K**<br>
    <span class="badge theme">240Hz</span>
    <span class="badge">27"</span>
    <small>[:lucide-mouse-pointer-click:去看看](http://www.ccclcd.com/high-end-esports-g-series/537233)</small>

-   <small>:lucide-keyboard: 键盘</small><br>
    **Keychron K3 Max 专供版复古灰**<br>
    <span class="badge theme">矮轴</span>
    <span class="badge">三模</span>
    <small>[:lucide-mouse-pointer-click:去看看](https://www.keychron.com/products/keychron-k3-max-qmk-via-wireless-custom-mechanical-keyboard?variant=42752630915161)</small>

-   <small>:lucide-headset: 耳机</small><br>
    **Bose QC35 II Gaming**<br>
    <span class="badge theme">降噪</span>
    <span class="badge">无线</span>
    <small>[:lucide-mouse-pointer-click:去看看](https://support.bose.com/s/product/quietcomfort-35-ii-gaming-headset/01t8c00000OydAGAAZ?language=en_US)</small>

-   <small>:lucide-mouse: 鼠标</small><br>
    **ROG Gladius III Wireless AimPoint**<br>
    <span class="badge theme">79g</span>
    <span class="badge">119h+</span>
    <small>[:lucide-mouse-pointer-click:去看看](https://rog.asus.com/mice-mouse-pads/mice/ergonomic-right-handed/rog-gladius-iii-wireless-aimpoint-model/)</small>
///

## :lucide-newspaper: 新闻简报

<style>
.mdx-form__input--stretch {
    width: 50%;
}

.mdx-form__input {
    background-color: var(--md-default-fg-color--lightest);
    border-radius: .5rem;
    flex: 1 1 50%;
    font-size: 14px;
    line-height: 1.4;
    min-width: 0;
    padding: .5rem 1rem;
}

#rss-ring-submit:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}
</style>

<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" defer></script>

<p id="rss-ring-message">内容更新不会等你，但订阅可以。</p>

<form id="rss-ring-form">
  <div style="display: flex; gap: 8px; align-items: stretch;">
    <input class="mdx-form__input mdx-form__input--stretch" type="email" name="email" id="bd-email" style="flex: 1;"  placeholder="your-email@example.com" autocomplete="email" required/>
    <button class="md-button md-button--primary" style="border-radius: .5rem;" type="submit" id="rss-ring-submit" disabled>订阅</button>
  </div>
  <div class="cf-turnstile"
       data-sitekey="0x4AAAAAADwZnEQiPgcV_V17"
       data-callback="rssRingOnVerified"
       data-expired-callback="rssRingOnExpired"
       data-error-callback="rssRingOnExpired"></div>
</form>

<input type="checkbox" id="rss-ring-privacy-checkbox" />
我已阅读并同意[隐私声明](/about/privacyNotice/)。

<script src="/assets/javascripts/about.js" defer></script>