---
icon: lucide/messages-circle
title: Twikoo 邮件模板
tags: [Wiki]
description: Twikoo 支持自定义 HTML 邮件模板，本文分享两套评论通知邮件模板，分别用于新评论通知和新回复通知，包含 HTML 布局、CSS 样式及模板变量说明，并介绍邮件客户端兼容性处理。
---

Twikoo 支持自定义 HTML 邮件模板，可以通过修改模板代码，自定义评论通知邮件的样式。

这是我使用的两套邮件模板，分别用于新回复通知和新评论通知。

## 新回复通知

当有人回复你的评论时，系统会发送这封邮件。

??? example "新回复通知"

    ```html
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light dark">
    <meta name="supported-color-schemes" content="light dark">
    <title>新回复通知</title>
    <style>
    :root { color-scheme: light dark; supported-color-schemes: light dark;
        --bg:#ffffff; --text:#000000; --box:#ededed; --muted:#808080; --footer:#555555; --bar:#d9d9d9; --line:#000000; --ht:#000000; --hb:#000000; --hb-o:0.1; --ft:#000000; --ft-o:0.25; }
    .ht { fill:var(--ht); }
    .hb { fill:var(--hb); fill-opacity:var(--hb-o); }
    .ft { fill:var(--ft); fill-opacity:var(--ft-o); }
    body { margin:0; padding:0; background:#ffffff; background:var(--bg,#ffffff); }
    img { border:0; display:block; }
    /* 评论里的图片、表情包：和文字等大，1:1 */
    .content img, .quote img { display:inline-block !important; width:1em !important; height:1em !important; margin:0 2px !important; vertical-align:-0.15em; object-fit:contain; }
    .content p, .content ol, .content ul { margin:0; }
    .content ol, .content ul { padding-left:1.6em; }
    .quote p { display:inline; margin:0; }
    @media only screen and (max-width:480px) {
        .pad { padding-left:20px !important; padding-right:20px !important; }
        .text { font-size:17px !important; }
    }
    @media (prefers-color-scheme: dark) {
        :root { --bg:#121212; --text:#eeeeee; --box:#242424; --muted:#a0a0a0; --footer:#a0a0a0; --bar:#444444; --line:#555555; --ht:#ffffff; --hb:#ffffff; --hb-o:0.18; --ft:#ffffff; --ft-o:0.35; }
        .light-img { display:none !important; }
        .dark-img { display:inline-block !important; max-height:none !important; }
    }
    /* Outlook.com / Outlook App */
    [data-ogsb] .bg { background:#121212 !important; }
    [data-ogsc] .main, [data-ogsc] .link { color:#eeeeee !important; }
    [data-ogsb] .box { background:#242424 !important; }
    [data-ogsc] .muted { color:#a0a0a0 !important; }
    [data-ogsc] .ht { fill:#ffffff !important; }
    [data-ogsc] .hb { fill:#ffffff !important; fill-opacity:0.18 !important; }
    [data-ogsc] .ft { fill:#ffffff !important; fill-opacity:0.35 !important; }
    [data-ogsc] .light-img { display:none !important; }
    [data-ogsc] .dark-img { display:inline-block !important; max-height:none !important; }
    .content, .quote { max-width:100%; overflow-wrap:anywhere; }
    .content pre, .content code { white-space:pre-wrap; word-break:break-all; }
    </style>
    </head>
    <body class="bg">
    <table class="bg" style="background:#ffffff;background:var(--bg,#ffffff);" role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff">
    <tr><td align="center">
    <!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
    <table class="main" role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="table-layout:fixed;width:100%;max-width:600px;font-family:-apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei',Arial,sans-serif;color:#000000;color:var(--text,#000000);text-align:left;">

    <!-- 顶部 LIWANR 新回复：替换 src -->
    <tr><td align="center" style="padding:70px 0 64px;">
        <img class="light-img" src="https://liwanr.com/assets/images/email/header-light.png" width="92" height="92" alt="LIWANR 新回复" style="display:inline-block;"><!--[if !mso]><!--><img class="dark-img" src="https://liwanr.com/assets/images/email/header-dark.png" width="92" height="92" alt="LIWANR 新回复" style="display:none;max-height:0;"><!--<![endif]-->
    </td></tr>

    <!-- 称呼与说明 -->
    <tr><td class="pad text" style="padding:0 44px;font-size:21px;line-height:2;word-break:break-word;">
        <div>${PARENT_NICK}:</div>
        <div style="text-indent:2em;">您在 ${SITE_NAME} 的文章《${POST_TITLE}》中的评论收到了一条新回复。</div>
    </td></tr>

    <!-- 回复人 -->
    <tr><td class="pad" style="padding:56px 44px 24px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0">
        <tr>
            <td width="72" valign="middle">
            <img src="${IMG}" width="72" height="72" alt="头像" style="width:72px;height:72px;border-radius:50%;background:#d9d9d9;background:var(--bar,#d9d9d9);font-size:12px;">
            </td>
            <td valign="middle" style="padding-left:14px;">
            <div style="font-size:22px;line-height:1.4;">${NICK}</div>
            <div class="muted" style="font-size:15px;line-height:1.6;color:#808080;color:var(--muted,#808080);padding-top:4px;">${REPLY_TIME}</div>
            </td>
        </tr>
        </table>
    </td></tr>

    <!-- 新回复内容 -->
    <tr><td class="pad" style="padding:0 44px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        <tr><td class="content text box" bgcolor="#ededed" style="background:#ededed;background:var(--box,#ededed);border-radius:14px;padding:18px 30px;font-size:21px;line-height:1.3;word-break:break-all;">
            ${COMMENT}
        </td></tr>
        </table>
    </td></tr>

    <!-- 被回复的原评论 -->
    <tr><td class="pad" style="padding:11px 44px 0;">
        <blockquote class="quote text muted" style="margin:0 0 0 16px;padding:0 0 0 14px;border-left:5px solid #d9d9d9;border-left:5px solid var(--bar,#d9d9d9);font-size:21px;line-height:28px;color:#808080;color:var(--muted,#808080);word-break:break-all;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;max-height:56px;">${PARENT_COMMENT}</blockquote>
    </td></tr>

    <!-- 按钮文字 -->
    <tr><td align="center" style="padding:54px 20px 40px;">
        <a class="link" href="${POST_URL}" target="_blank" style="display:inline-block;padding:6px 12px;font-size:30px;font-weight:900;color:#000000;color:var(--text,#000000);text-decoration:none;">真的假的？去看看！</a>
    </td></tr>

    <!-- 底部 -->
    <tr><td class="pad" style="padding:0 44px 60px;">
        <div class="line muted" style="border-top:1px solid #000000;border-top:1px solid var(--line,#000000);padding:12px 0 0 12px;font-size:11px;line-height:22px;color:#555555;color:var(--footer,#555555);">
        这封电子邮件用于 ${PARENT_NICK}，请勿回复。<br>
        <a class="muted" href="https://liwanr.com/about/privacyNotice/" target="_blank" style="color:#555555;color:var(--footer,#555555);text-decoration:none;">隐私声明</a> | © 2026 liWanr.
        </div>
        <!-- 左下角图标 + liWanr：替换 src -->
        <div style="padding:10px 0 0 12px;">
        <img class="light-img" src="https://liwanr.com/assets/images/email/footer-light.png" width="86" height="22" alt="liWanr" style="display:block;"><!--[if !mso]><!--><img class="dark-img" src="https://liwanr.com/assets/images/email/footer-dark.png" width="86" height="22" alt="liWanr" style="display:none;max-height:0;"><!--<![endif]-->
        </div>
    </td></tr>

    </table>
    <!--[if mso]></td></tr></table><![endif]-->
    </td></tr>
    </table>
    </body>
    </html>
    ```

## 新评论通知

当有人在博客文章下发表新评论时，系统会向博主发送这封邮件。

??? example "新评论通知"

    ```html
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light dark">
    <meta name="supported-color-schemes" content="light dark">
    <title>新回复通知</title>
    <style>
    :root { color-scheme: light dark; supported-color-schemes: light dark;
        --bg:#ffffff; --text:#000000; --box:#ededed; --muted:#808080; --footer:#555555; --bar:#d9d9d9; --line:#000000; --ht:#000000; --hb:#000000; --hb-o:0.1; --ft:#000000; --ft-o:0.25; }
    .ht { fill:var(--ht); }
    .hb { fill:var(--hb); fill-opacity:var(--hb-o); }
    .ft { fill:var(--ft); fill-opacity:var(--ft-o); }
    body { margin:0; padding:0; background:#ffffff; background:var(--bg,#ffffff); }
    img { border:0; display:block; }
    /* 评论里的图片、表情包：和文字等大，1:1 */
    .content img, .quote img { display:inline-block !important; width:1em !important; height:1em !important; margin:0 2px !important; vertical-align:-0.15em; object-fit:contain; }
    .content p, .content ol, .content ul { margin:0; }
    .content ol, .content ul { padding-left:1.6em; }
    .quote p { display:inline; margin:0; }
    @media only screen and (max-width:480px) {
        .pad { padding-left:20px !important; padding-right:20px !important; }
        .text { font-size:17px !important; }
    }
    @media (prefers-color-scheme: dark) {
        :root { --bg:#121212; --text:#eeeeee; --box:#242424; --muted:#a0a0a0; --footer:#a0a0a0; --bar:#444444; --line:#555555; --ht:#ffffff; --hb:#ffffff; --hb-o:0.18; --ft:#ffffff; --ft-o:0.35; }
        .light-img { display:none !important; }
        .dark-img { display:inline-block !important; max-height:none !important; }
    }
    /* Outlook.com / Outlook App */
    [data-ogsb] .bg { background:#121212 !important; }
    [data-ogsc] .main, [data-ogsc] .link { color:#eeeeee !important; }
    [data-ogsb] .box { background:#242424 !important; }
    [data-ogsc] .muted { color:#a0a0a0 !important; }
    [data-ogsc] .ht { fill:#ffffff !important; }
    [data-ogsc] .hb { fill:#ffffff !important; fill-opacity:0.18 !important; }
    [data-ogsc] .ft { fill:#ffffff !important; fill-opacity:0.35 !important; }
    [data-ogsc] .light-img { display:none !important; }
    [data-ogsc] .dark-img { display:inline-block !important; max-height:none !important; }
    .content, .quote { max-width:100%; overflow-wrap:anywhere; }
    .content pre, .content code { white-space:pre-wrap; word-break:break-all; }
    </style>
    </head>
    <body class="bg">
    <table class="bg" style="background:#ffffff;background:var(--bg,#ffffff);" role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff">
    <tr><td align="center">
    <!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
    <table class="main" role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="table-layout:fixed;width:100%;max-width:600px;font-family:-apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei',Arial,sans-serif;color:#000000;color:var(--text,#000000);text-align:left;">

    <!-- 顶部 LIWANR 新回复：替换 src -->
    <tr><td align="center" style="padding:70px 0 64px;">
        <img class="light-img" src="https://liwanr.com/assets/images/email/header-light.png" width="92" height="92" alt="LIWANR 新回复" style="display:inline-block;"><!--[if !mso]><!--><img class="dark-img" src="https://liwanr.com/assets/images/email/header-dark.png" width="92" height="92" alt="LIWANR 新回复" style="display:none;max-height:0;"><!--<![endif]-->
    </td></tr>

    <!-- 称呼与说明 -->
    <tr><td class="pad text" style="padding:0 44px;font-size:21px;line-height:2;word-break:break-word;">
        <div>大哥</div>
        <div style="text-indent:2em;">您《${POST_TITLE}》收到了一条新评论，不去看看吗？</div>
    </td></tr>

    <!-- 回复人 -->
    <tr><td class="pad" style="padding:56px 44px 24px;">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0">
        <tr>
            <td width="72" valign="middle">
            <img src="${IMG}" width="72" height="72" alt="头像" style="width:72px;height:72px;border-radius:50%;background:#d9d9d9;background:var(--bar,#d9d9d9);font-size:12px;">
            </td>
            <td valign="middle" style="padding-left:14px;">
            <div style="font-size:22px;line-height:1.4;">${NICK}</div>
            <div class="muted" style="font-size:15px;line-height:1.6;color:#808080;color:var(--muted,#808080);padding-top:4px;">${COMMENT_TIME}</div>
            </td>
        </tr>
        </table>
    </td></tr>

    <!-- 新回复内容 -->
    <tr><td class="pad" style="padding:0 44px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        <tr><td class="content text box" bgcolor="#ededed" style="background:#ededed;background:var(--box,#ededed);border-radius:14px;padding:18px 30px;font-size:21px;line-height:1.3;word-break:break-all;">
            ${COMMENT}
        </td></tr>
        </table>
    </td></tr>

    <!-- 按钮文字 -->
    <tr><td align="center" style="padding:54px 20px 40px;">
        <a class="link" href="${POST_URL}" target="_blank" style="display:inline-block;padding:6px 12px;font-size:30px;font-weight:900;color:#000000;color:var(--text,#000000);text-decoration:none;">真的假的？去看看！</a>
    </td></tr>

    <!-- 底部 -->
    <tr><td class="pad" style="padding:0 44px 60px;">
        <div class="line muted" style="border-top:1px solid #000000;border-top:1px solid var(--line,#000000);padding:12px 0 0 12px;font-size:11px;line-height:22px;color:#555555;color:var(--footer,#555555);">
        <a class="muted" href="https://liwanr.com/about/privacyNotice/" target="_blank" style="color:#555555;color:var(--footer,#555555);text-decoration:none;">隐私声明</a> | © 2026 liWanr.
        </div>
        <!-- 左下角图标 + liWanr：替换 src -->
        <div style="padding:10px 0 0 12px;">
        <img class="light-img" src="https://liwanr.com/assets/images/email/footer-light.png" width="86" height="22" alt="liWanr" style="display:block;"><!--[if !mso]><!--><img class="dark-img" src="https://liwanr.com/assets/images/email/footer-dark.png" width="86" height="22" alt="liWanr" style="display:none;max-height:0;"><!--<![endif]-->
        </div>
    </td></tr>

    </table>
    <!--[if mso]></td></tr></table><![endif]-->
    </td></tr>
    </table>
    </body>
    </html>
    ```

## 模板变量说明

模板使用 Twikoo 提供的变量占位符，发送邮件时会自动替换为对应的数据。

| 变量 | 说明 | 博主通知 | 回复通知 |
| --- | --- | :---: | :---: |
| `${SITE_NAME}` | 博客名称 | ✓ | ✓ |
| `${SITE_URL}` | 博客首页地址 | ✓ | ✓ |
| `${POST_TITLE}` | 对应文章的标题 | ✓ | ✓ |
| `${POST_URL}` | 对应评论的链接 | ✓ | ✓ |
| `${NICK}` | 当前评论或回复者的昵称 | ✓ | ✓ |
| `${COMMENT}` | 当前评论或回复的内容 | ✓ | ✓ |
| `${IMG}` | 当前评论或回复者的头像 | ✓ | ✓ |
| `${COMMENT_TIME}` | 评论时间（见下文） | ✓ | ✓ |
| `${REPLY_TIME}` | 回复时间 | | ✓ |
| `${PARENT_NICK}` | 原评论者的昵称 | | ✓ |
| `${PARENT_COMMENT}` | 原评论内容 | | ✓ |
| `${PARENT_IMG}` | 原评论者的头像 | | ✓ |
| `${MAIL}` | 评论者的邮箱 | ✓ | |
| `${IP}` | 评论者的 IP | ✓ | |

`${COMMENT_TIME}` 在两个模板里含义不同：博主通知（`MAIL_TEMPLATE_ADMIN`）里是这条新评论的时间；回复通知（`MAIL_TEMPLATE`）里是**原评论**的时间，回复的时间要用 `${REPLY_TIME}`。

由于邮件客户端对 CSS 的支持并不完全一致，模板主要使用 HTML 表格布局和内联 CSS，以提高兼容性。不同邮件客户端中的实际显示效果可能略有差异。