---
icon: lucide/messages-circle
title: Twikoo 邮件模板
tags: [Wiki]
---

Twikoo 支持自定义 HTML 邮件模板，可以通过修改模板代码，自定义评论通知邮件的样式。

这是我使用的两套邮件模板，分别用于新回复通知和新评论通知。

## 新回复通知

当有人回复你的评论时，系统会发送这封邮件。

??? example "新回复通知"

    ```html
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Microsoft YaHei',Arial,sans-serif;color:#111111;">
    <tr><td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">

        <!-- 顶部品牌图片 -->
        <tr>
            <td align="center" style="padding:0px;">
            <img src="https://local.liwanr.com:2525/website/image/comments/reply.png"
                    width="560" alt="LIWANR"
                    style="display:block;width:100%;max-width:560px;height:auto;border:0;">
            </td>
        </tr>

        <!-- 通知标题 -->
        <tr>
            <td style="padding:10px 24px 30px;">
            <div style="font-size:20px;font-weight:800;line-height:1.5;color:#111111;">
                嘿！您在 ${SITE_NAME} 的博客中收到一条新回复，快去看看吧！
            </div>
            </td>
        </tr>

        <!-- 原评论：右侧 -->
        <tr>
            <td align="right" style="padding:15px 24px 25px;">
            <div style="font-size:15px;color:#111111;margin-bottom:10px;text-align:right;">
                ${PARENT_NICK}
            </div>

            <table cellpadding="0" cellspacing="0" border="0" style="margin-left:auto;width:auto;max-width:100%;">
                <tr>
                <td valign="top" align="right">
                    <table cellpadding="0" cellspacing="0" border="0" width="auto" style="width:auto;max-width:100%;background:#eeeeee;border-radius:18px;">
                    <tr>
                        <td style="padding:16px 20px;font-size:15px;font-weight:600;line-height:1.7;color:#111111;word-break:break-word;overflow-wrap:anywhere;">
                        ${PARENT_COMMENT}
                        </td>
                    </tr>
                    </table>
                </td>
                <td width="12"></td>
                <td width="52" valign="top">
                    <img src="${PARENT_IMG}" width="48" height="48" alt="" style="display:block;width:48px;height:48px;border-radius:50%;">
                </td>
                </tr>
            </table>
            </td>
        </tr>

        <!-- 新回复：左侧 -->
        <tr>
            <td align="left" style="padding:15px 24px 25px;">
            <div style="font-size:15px;color:#111111;margin-bottom:10px;">
                ${NICK}
            </div>

            <table cellpadding="0" cellspacing="0" border="0" style="width:auto;max-width:100%;">
                <tr>
                <td width="52" valign="top">
                    <img src="${IMG}" width="48" height="48" alt="" style="display:block;width:48px;height:48px;border-radius:50%;">
                </td>
                <td width="12"></td>
                <td valign="top">
                    <table cellpadding="0" cellspacing="0" border="0" width="auto" style="width:auto;max-width:100%;background:#eeeeee;border-radius:18px;">
                    <tr>
                        <td style="padding:16px 20px;font-size:15px;font-weight:600;line-height:1.7;color:#111111;word-break:break-word;overflow-wrap:anywhere;">
                        ${COMMENT}
                        </td>
                    </tr>
                    </table>
                </td>
                </tr>
            </table>
            </td>
        </tr>

        <!-- 跳转 -->
        <tr>
            <td align="center" style="padding:45px 20px 35px;">
            <a href="${POST_URL}" style="font-size:23px;font-weight:800;color:#111111;text-decoration:none;">
                真的假的？去看看！
            </a>
            </td>
        </tr>

        <!-- 分割线 -->
        <tr>
            <td style="padding:0 24px;">
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                <td style="border-top:1px solid #888888;font-size:0;line-height:0;">&nbsp;</td>
                </tr>
            </table>
            </td>
        </tr>

        <!-- 页脚 -->
        <tr>
            <td style="padding:14px 24px 35px;">
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                <td align="left" style="font-size:13px;line-height:1.8;color:#111111;">
                    系统邮件，请勿直接回复。<br>
                    2026 © liWanr
                </td>
                <td align="right" valign="top" style="font-size:13px;">
                    <a href="${SITE_URL}" style="color:#111111;text-decoration:none;">访问网站</a>
                </td>
                </tr>
            </table>
            </td>
        </tr>

        </table>
    </td></tr>
    </table>
    ```

## 新评论通知

当有人在博客文章下发表新评论时，系统会向博主发送这封邮件。

??? example "新评论通知"

    ```html
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Microsoft YaHei',Arial,sans-serif;color:#111111;">
    <tr><td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">

        <!-- 顶部品牌图片 -->
        <tr>
            <td align="center" style="padding:35px 20px 20px;">
            <img src="https://local.liwanr.com:2525/website/image/comments/message.png" 
                    width="560" alt="LIWANR" 
                    style="display:block;width:100%;max-width:560px;height:auto;border:0;">
            </td>
        </tr>

        <!-- 通知标题 -->
        <tr>
            <td style="padding:20px 24px 40px;">
            <div style="font-size:25px;font-weight:800;line-height:1.5;color:#111111;">
                您的博客中收到一条新消息，快去看看吧！
            </div>
            </td>
        </tr>

        <!-- 评论内容 -->
        <tr>
            <td align="left" style="padding:15px 24px 25px;">
            <div style="font-size:16px;color:#111111;margin-bottom:12px;">
                ${NICK}
            </div>

            <table cellpadding="0" cellspacing="0" border="0" style="width:auto;max-width:100%;">
                <tr>
                <td width="52" valign="top">
                    <img src="${IMG}" width="48" height="48" alt="" style="display:block;width:48px;height:48px;border-radius:50%;">
                </td>
                <td width="12"></td>
                <td valign="top">
                    <table cellpadding="0" cellspacing="0" border="0" width="auto" style="width:auto;max-width:100%;background:#eeeeee;border-radius:18px;">
                    <tr>
                        <td style="padding:18px 22px;font-size:16px;font-weight:600;line-height:1.8;color:#111111;word-break:break-word;overflow-wrap:anywhere;">
                        ${COMMENT}
                        </td>
                    </tr>
                    </table>
                </td>
                </tr>
            </table>
            </td>
        </tr>

        <!-- 跳转 -->
        <tr>
            <td align="center" style="padding:55px 20px 25px;">
            <a href="${POST_URL}" style="font-size:23px;font-weight:800;color:#111111;text-decoration:none;">
                真的假的？去看看！
            </a>
            </td>
        </tr>

        <!-- 分割线 -->
        <tr>
            <td style="padding:0 24px;">
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                <td style="border-top:1px solid #888888;font-size:0;line-height:0;">&nbsp;</td>
                </tr>
            </table>
            </td>
        </tr>

        <!-- 页脚 -->
        <tr>
            <td style="padding:14px 24px 35px;">
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                <td align="left" style="font-size:13px;line-height:1.8;color:#111111;">
                    系统邮件，请勿直接回复。<br>
                    2026 © liWanr
                </td>
                <td align="right" valign="top" style="font-size:13px;">
                    <a href="${SITE_URL}" style="color:#111111;text-decoration:none;">访问网站</a>
                </td>
                </tr>
            </table>
            </td>
        </tr>

        </table>
    </td></tr>
    </table>
    ```

## 模板变量说明

模板使用 Twikoo 提供的变量占位符，发送邮件时会自动替换为对应的数据。

| 变量 | 说明 |
| --- | --- |
| `${SITE_NAME}` | 博客名称 |
| `${SITE_URL}` | 博客首页地址 |
| `${NICK}` | 当前评论或回复者的昵称 |
| `${COMMENT}` | 当前评论或回复的内容 |
| `${IMG}` | 当前评论或回复者的头像 |
| `${POST_URL}` | 对应文章的链接 |
| `${PARENT_NICK}` | 原评论者的昵称 |
| `${PARENT_COMMENT}` | 原评论内容 |
| `${PARENT_IMG}` | 原评论者的头像 |

其中，`${PARENT_NICK}`、`${PARENT_COMMENT}` 和 `${PARENT_IMG}` 主要用于新回复通知模板。

由于邮件客户端对 CSS 的支持并不完全一致，模板主要使用 HTML 表格布局和内联 CSS，以提高兼容性。不同邮件客户端中的实际显示效果可能略有差异。