---
icon: material/directions-fork
title: HomeProxy 直连域名
subtitle: OpenWrt 配置 HomeProxy 直连域名
tags: [VPN]
description: 记录 HomeProxy 直连域名规则不生效的问题及解决方法，介绍通过重启服务使规则生效的操作，并整理 Apple Music 常用直连域名列表，说明域名后缀匹配规则、输入格式及配置注意事项。
---

## 前言

之前一直觉得 HomeProxy 的直连域名功能很鸡肋，因为完全没效果，我每次都是用 IP 直连功能，直到我发现一个细节：

更新或者新增 IP 直连之后，`HomeProxy (sing-box v1.12.17) 运行中` 都会变成 `HomeProxy (sing-box v1.12.17) 未运行`，**这表示 HomeProxy 重启过**。但是新增或更新直连域名之后并没有这个反应，所以我在猜测是不是没有重启 HomeProxy 的原因。

于是我尝试了重启 HomeProxy，结果，生效了。

是的，就是这么狗血，因为没重启，所以没生效...

## 解决方案

```bash {title="重启 HomeProxy 命令"}
/etc/init.d/homeproxy restart
```

## 推荐直连域名

我一定要直连域名的原因就是因为Apple Music，因为 Apple 的 IP 是动态的，我不可能随时去更新，所以必须直连域名。

```text {title="Apple Music 列表"}
music.apple.com
applemusic.com
applemusic.apple
blobstore.apple.com

aod.itunes.apple.com
aod-ssl.itunes.apple.com
audio.itunes.apple.com
audio-ssl.itunes.apple.com
streamingaudio.itunes.apple.com
mvod.itunes.apple.com
hls.itunes.apple.com
hls-svod.itunes.apple.com
hls-amt.itunes.apple.com
np-edge.itunes.apple.com
play-edge.itunes.apple.com

classical-music.v.aaplimg.com
prod-live-musicapple.v.aaplimg.com
```

## One More Thing

「直连域名」这个输入框**只接受纯主机名，一行一个**。不要加 `DOMAIN,`、`DOMAIN-SUFFIX,` 之类的 YAML 前缀，也不要贴 JSON 进去。表单验证只认「有效主机名」，格式不对会直接报错。

但匹配语义仍然是 sing-box 那一套：**在这个框里直接写 `apple.com`，等效于后缀匹配，`music.apple.com`、`www.apple.com` 以及所有子域名都会被覆盖**。sing-box 从 1.9.0 起，不带前导点的 `domain_suffix` 值按 `(domain|.+\.domain)` 匹配，所以不需要额外加 `.` 或 `*.`。

| 你在框里写 | 实际匹配范围 | `music.apple.com` 是否直连 |
| :--- | :--- | :--- |
| `apple.com` | 后缀匹配，覆盖所有子域名 | ✅ 命中 |
| `music.apple.com` | 只覆盖这棵子树 | ✅ 命中，但 `api.apple.com` 不会命中 |
| `*.apple.com` | 星号被当作字面字符，**不是通配符** | ❌ 不允许输入 |

所以如果你想用最少的行数覆盖 Apple 全家桶，直接把 `apple.com` 和 `applemusic.com` 写进去，效果和列一长串子域名是一样的。上面那份 Apple Music 列表虽然冗余，但放在直连框里每一条都会按后缀匹配解析，不影响使用。

最后别忘了：**直连域名列表更新后不会自动触发重启**。