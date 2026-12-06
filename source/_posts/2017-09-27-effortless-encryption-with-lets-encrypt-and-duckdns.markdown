---
title: "使用 Let's Encrypt 和 DuckDNS 轻松实现加密"
description: "在不到 5 分钟内为 Home Assistant 启用加密。"
date: 2017-09-27 00:05:00 +0000
date_formatted: "September 27, 2017"
author: Paulus Schoutsen
author_twitter: balloob
categories: How-To
og_image: /images/blog/2015-12-lets-encrypt/letsencrypt-secured-fb.png
---

当 Let's Encrypt 发布时，我们欣喜若狂：终于有了一种简单且免费的方式，让我们的用户可以安全地远程访问自己的家。Let's Encrypt 大大降低了获取和续订 SSL 证书的门槛。然而，这个过程对我们的用户来说仍然可能是一个不小的障碍。它需要在路由器上开放端口，并且要记得定期续订证书。

多亏了 Andreas Gohr 的一篇[博客文章][splitbrain]，我意识到 DuckDNS 支持设置 TXT 记录，这使其与 Let's Encrypt 的 DNS-01 验证兼容。DNS-01 验证使用域名的 DNS 记录，而不是与服务器交互。这意味着用户无需开放任何端口！

我与 [Pascal Vizeli][pvizeli] 合作更新了 Hass.io 的 DuckDNS 加载项（add-on），今天我们很自豪地宣布，它现在可以为您的 DuckDNS 域名自动生成和更新 Let's Encrypt 证书。您只需在 DuckDNS 配置中添加接受 Let's Encrypt 的[服务条款][terms]，并将 Home Assistant 指向生成的证书，一切就绪。无需其他任何操作。

要立即开始使用，请先确保您已[安装 Hass.io][hassio]。之后，进入 Home Assistant 中的 Hass.io 面板，打开加载项商店，向下滚动找到 DuckDNS 并安装它。在 DuckDNS 设置中将 "accept_terms" 改为 true 并启动它。

接下来，使用下面的配置来配置 Home Assistant 并重启它。现在您就可以开始使用了！请确保在浏览到您的实例时使用正确的协议：`https://<your_domain>.duckdns.org`。祝您安全愉快地掌控您的家！

```yaml
# Example configuration.yaml entry for the HTTP component
http:
  ssl_certificate: /ssl/fullchain.pem
  ssl_key: /ssl/privkey.pem
```

如果您没有使用 Hass.io，请查看 Andreas 的[博客文章][splitbrain]以获取操作说明。

如果您喜欢 DuckDNS 和 Let's Encrypt 提供的免费服务，请考虑为它们的事业捐款：

 - [成为 DuckDNS 的 Patreon 赞助者](https://www.patreon.com/user?u=3209735)
 - [向 Let's Encrypt 捐款](https://letsencrypt.org/donate/)

更多信息：

 - [Hass.io][hassio]
 - [安装 Hass.io][hassio-install]
 - [DuckDNS 加载项][addon-duckdns]
 - [DuckDNS][duckdns]
 - [Let's Encrypt][le]

[splitbrain]: https://www.splitbrain.org/blog/2017-08/10-homeassistant_duckdns_letsencrypt
[terms]: https://letsencrypt.org/repository/
[pvizeli]: https://github.com/pvizeli
[hassio]: /hassio/
[hassio-install]: /hassio/installation/
[addon-duckdns]: /addons/duckdns/
[duckdns]: http://www.duckdns.org/
[le]: https://letsencrypt.org/
