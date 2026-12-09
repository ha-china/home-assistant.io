---
title: "使用 Let's Encrypt 设置加密"
description: "关于如何使用 Home Assistant 加密连接的教程。"
date: 2015-12-13 10:05:00 -0800
date_formatted: "December 13, 2015"
author:
  - Paulus Schoutsen
  - Martin Hjelmare
author_twitter: balloob
categories: How-To
og_image: /images/blog/2015-12-lets-encrypt/letsencrypt-secured-fb.png
---

{% note %}
本博客文章中的说明已过时。请查看<a href='/home-assistant/blog/2017/09/27/effortless-encryption-with-lets-encrypt-and-duckdns/'>新的说明</a>。
{% endnote %}

将你的 Home Assistant 实例暴露在网络之外一直都不是件容易的事。你必须在路由器上设置端口转发，而且很可能还要添加动态 DNS 服务，以应对你的 ISP 更改你的 IP 地址。完成这些之后，你就可以在任何地方使用 Home Assistant 了，但有一个很大的隐患：没有加密。

本教程将带你逐步为你的 IP 设置动态 DNS，并允许通过受信任的加密连接访问它——完全免费，使用 [DuckDNS] 和 [Let's Encrypt]。

<p class='img'>
<img src='/home-assistant/images/blog/2015-12-lets-encrypt/letsencrypt-secured.png' />
</p>

<!--more-->

**2016-06-18 更新**

### 要求

本教程中 DuckDNS 部分没有任何要求，但目前运行 Let's Encrypt 客户端有一些要求。

 - 直接连接互联网，或者拥有路由器的管理员访问权限以设置端口转发。
 - 一台运行类 Unix 操作系统并包含 Python 2.6 或 2.7 的机器（可以使用 Docker）。
 - Root 访问权限，以便写入默认配置、日志和库目录，并绑定端口 80。

<img src='/home-assistant/images/supported_brands/duckdns.png' style='clear: right; border:none; box-shadow: none; float: right; margin-left: 8px; margin-bottom: 8px;' width='60' />

### DuckDNS

第一步是设置 [DuckDNS]。这是一个免费的动态 DNS 服务，你可以用它获得一个指向你家的 DuckDNS.org 子域名。动态 DNS 服务的工作原理是让你的家用计算机每 5 分钟告诉 DuckDNS.org 一次它的 IP 地址，以便 DuckDNS 确保你的域名设置正确。

在本示例中，我们假设我们的域名是 hass-example.duckdns.org。

第一步是获取并设置我们的域名。为此，请前往 [DuckDNS]，使用任意受支持的登录提供商登录并添加一个域名。之后，请查看他们的[安装说明][duckdns-install]以完成 DuckDNS 的安装。如果你使用的是 Raspberry Pi，请查看类别"Operating Systems"中的"Pi"。

<img src='/home-assistant/images/supported_brands/letsencrypt.png' style='clear: right; border:none; box-shadow: none; float: right; margin-left: 8px; margin-bottom: 8px;' width='60' />

### Let's Encrypt

[Let's Encrypt] 是一个免费、自动化且开放的证书颁发机构（CA）。我们将使用它来获取一个证书，用于加密我们与 Home Assistant 的连接。

如果你通过他们的域名验证挑战，Let's Encrypt 将为你提供一张免费的 90 天证书。域名验证的方式是让某些数据在你的域名上可被 Let's Encrypt 访问（[他们自己的描述更好][letsencrypt-technology]）。

假设你的家位于路由器之后，首先要做的是设置从路由器到将运行 Let's Encrypt 的计算机的端口转发。对于 Let's Encrypt 的设置，我们需要将外部端口 `80` 转发到内部端口 `80`（http 连接）。这可以通过访问你的路由器管理界面来完成（[按路由器提供端口转发说明的网站][port-forward]）。每当你想从 Let's Encrypt 请求新证书时（通常每三个月一次），这个端口转发都必须处于活动状态。如果你平时不使用或没有应用监听端口 `80`，保持该端口开放应该是安全的。这会让续期证书变得更容易。

现在你已准备好安装并运行从 Let's Encrypt 请求证书的客户端。以下示例将使用平台无关的脚本安装并运行来自 Let's Encrypt 的 [certbot][certbot] 客户端。如果你的操作系统有 certbot 软件包，建议安装该软件包，而不是使用平台无关的脚本。阅读[文档][certbot]以获取更多信息。还有其他客户端可能提供更多自定义和选项。请参阅 Let's Encrypt 的[客户端选项页面][letsencrypt-clients]。

```bash
$ mkdir certbot
$ cd certbot/
$ wget https://dl.eff.org/certbot-auto
$ chmod a+x certbot-auto
$ ./certbot-auto certonly --standalone \
                          --standalone-supported-challenges http-01 \
                          --email your@email.address \
                          -d hass-example.duckdns.org
```

如果你使用 Docker，请运行以下命令生成所需的密钥：

```bash
sudo mkdir /etc/letsencrypt /var/lib/letsencrypt
sudo docker run -it --rm -p 80:80 --name certbot \
                -v "/etc/letsencrypt:/etc/letsencrypt" \
                -v "/var/lib/letsencrypt:/var/lib/letsencrypt" \
                quay.io/letsencrypt/letsencrypt:latest certonly \
                --standalone --standalone-supported-challenges http-01 \
                --email your@email.address -d hass-example.duckdns.org
```

无论使用哪种方法，你的证书都将生成并放置在目录 `/etc/letsencrypt/live/hass-example.duckdns.org` 中。由于有效期只有 90 天，你将需要每 90 天重复一次此操作。有一个特殊命令可以简化证书续期：

```bash
./certbot-auto renew --quiet --no-self-upgrade --standalone \
                     --standalone-supported-challenges http-01
```

<img width="60" src="/home-assistant/images/favicon-192x192.png" style='float: right; border:none; box-shadow: none;'>

### Home Assistant

在更新 Home Assistant 配置之前，我们必须将端口 `443`（https 连接）转发到将运行 Home Assistant 的计算机上的端口 `8123`。请像之前为端口 `80` 所做的那样，在路由器配置中执行此操作。

最后一步是让 Home Assistant 指向生成的证书。在此之前，请确保运行 Home Assistant 的用户对存放证书的文件夹具有读取权限。

```yaml
http:
  api_password: YOUR_SECRET_PASSWORD
  ssl_certificate: /etc/letsencrypt/live/hass-example.duckdns.org/fullchain.pem
  ssl_key: /etc/letsencrypt/live/hass-example.duckdns.org/privkey.pem
```

现在你可以访问 `https://hass-example.duckdns.org` 并享受加密了！

_非常感谢 Fabian Affolter 对本文的帮助和反馈。_

[DuckDNS]: https://duckdns.org
[duckdns-install]: https://www.duckdns.org/install.jsp
[Let's Encrypt]: https://letsencrypt.org
[letsencrypt-technology]: https://letsencrypt.org/how-it-works/
[letsencrypt-clients]: https://letsencrypt.org/docs/client-options/
[port-forward]: http://portforward.com
[certbot]: https://certbot.eff.org/
