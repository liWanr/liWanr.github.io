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
    <style>
    .msg p { margin: 0 !important }
    .msg ol, .msg ul { margin: 0 !important; padding-left: 1.6em !important }
    .msg li { margin: 0 !important }
    .msg img { max-width: 100% }
    .quote * { display: inline !important; margin: 0 !important; padding: 0 !important; font-size: 14px !important; white-space: nowrap !important }
    .quote br, .quote img:not([class*="emo"]) { display: none !important }
    </style>

    <div style="margin:0; padding:0; background:#ffffff; font-family:-apple-system,'PingFang SC','Microsoft YaHei',Arial,sans-serif; color:#000000">
    <div style="max-width:600px; margin:0 auto; padding-top:40px; background:#ffffff">

        <!-- 顶部图片 -->
        <img src="https://local.liwanr.com:2525/website/image/comments/reply.png" width="600" alt="LIWANR 新回复" style="display:block; width:100%; height:auto; border:0">

        <div style="padding:24px 6% 40px">

        <!-- 消息 -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="table-layout:fixed">
            <tr>
            <td width="78" valign="top">
                <img src="${IMG}" width="64" height="64" alt="" style="display:block; width:64px; height:64px; border-radius:50%; background:#d9d9d9">
            </td>
            <td valign="top">
                <div style="font-size:18px; line-height:24px; color:#777777; padding:2px 0 6px 10px">${PARENT_NICK}</div>
                <div class="msg" style="display:inline-block; max-width:100%; box-sizing:border-box; text-align:left; vertical-align:top; background:#f5f5f5; border-radius:12px; padding:18px; font-size:17px; line-height:1.3; word-wrap:break-word; word-break:break-word">${COMMENT}</div>
                <div class="quote" style="margin:12px 0 0 10px; border-left:4px solid #d9d9d9; padding-left:8px; font-size:14px; line-height:22px; height:22px; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; color:#777777">${PARENT_COMMENT}</div>
            </td>
            </tr>
        </table>

        <!-- 跳转链接 -->
        <div style="text-align:center; margin:44px 0 40px">
            <a href="${POST_URL}" style="font-size:22px; font-weight:900; color:#000000; text-decoration:none">真的假的？去看看！</a>
        </div>

        <!-- 页脚 -->
        <div style="border-top:1px solid #000000; padding-top:10px; font-size:11px; line-height:20px">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            <tr>
                <td style="font-size:11px">系统邮件，请勿直接回复。</td>
                <td align="right" style="font-size:11px">2026 © liWanr &nbsp;|&nbsp; <a href="${SITE_URL}" style="color:#000000; text-decoration:none">http://liWanr.com</a></td>
            </tr>
            </table>
        </div>

        </div>
    </div>
    </div>
    ```

## 新评论通知

当有人在博客文章下发表新评论时，系统会向博主发送这封邮件。

??? example "新评论通知"

    ```html
    <style>
    .msg p { margin: 0 !important }
    .msg ol, .msg ul { margin: 0 !important; padding-left: 1.6em !important }
    .msg li { margin: 0 !important }
    .msg img { max-width: 100% }
    </style>

    <div style="margin:0; padding:0; background:#ffffff; font-family:-apple-system,'PingFang SC','Microsoft YaHei',Arial,sans-serif; color:#000000">
    <div style="max-width:600px; margin:0 auto; padding-top:40px; background:#ffffff">

        <!-- 顶部图片 -->
        <img src="https://local.liwanr.com:2525/website/image/comments/message.png" width="600" alt="LIWANR 新消息" style="display:block; width:100%; height:auto; border:0">

        <div style="padding:24px 6% 40px">

        <!-- 消息 -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="table-layout:fixed">
            <tr>
            <td width="78" valign="top">
                <img src="${IMG}" width="64" height="64" alt="" style="display:block; width:64px; height:64px; border-radius:50%; background:#d9d9d9">
            </td>
            <td valign="top">
                <div style="font-size:18px; line-height:24px; color:#777777; padding:2px 0 6px 10px">${NICK}</div>
                <div class="msg" style="display:inline-block; max-width:100%; box-sizing:border-box; text-align:left; vertical-align:top; background:#f5f5f5; border-radius:12px; padding:18px; font-size:17px; line-height:1.3; word-wrap:break-word; word-break:break-word">${COMMENT}</div>
            </td>
            </tr>
        </table>

        <!-- 跳转链接 -->
        <div style="text-align:center; margin:44px 0 40px">
            <a href="${POST_URL}" style="font-size:22px; font-weight:900; color:#000000; text-decoration:none">真的假的？去看看！</a>
        </div>

        <!-- 页脚 -->
        <div style="border-top:1px solid #000000; padding-top:10px; font-size:11px; line-height:20px">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
            <tr>
                <td style="font-size:11px">系统邮件，请勿直接回复。</td>
                <td align="right" style="font-size:11px">2026 © liWanr &nbsp;|&nbsp; <a href="${SITE_URL}" style="color:#000000; text-decoration:none">http://liWanr.com</a></td>
            </tr>
            </table>
        </div>

        </div>
    </div>
    </div>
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