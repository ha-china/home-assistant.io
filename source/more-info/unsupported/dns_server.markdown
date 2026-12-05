---
title: "DNS 服务器问题"
description: "有关 DNS 服务器问题为何导致安装被标记为不受支持的更多信息。"
---

## 问题

Home Assistant 需要一个正常工作的 DNS 服务器才能运行。如果没有，它可能无法提供诸如检查和执行更新、显示文档，以及访问加载项（add-on）和集成（integration）所需的外部服务等功能。

## 解决方案

最简单的解决方案是通过在 CLI 中执行以下命令来重新启用回退 DNS 选项：

```sh
ha dns options --fallback=true
```

或者，通过在 CLI 中执行以下命令来查看你的系统问题：

```sh
ha resolution info
```

你将看到与 `dns_server` 相关的一个或多个问题。对于每个问题，请根据问题类型采取以下操作。

### `dns_server_failed`

1. 确保 DNS 服务器运行正常
2. 确保 DNS 服务器可以访问互联网
3. 确保主机名 `_checkdns.home-assistant.io` 未被屏蔽

### `dns_server_ipv6_error`

如果看到此问题，说明你用于 DNS 的应用程序未能正确处理 A 和 AAAA 请求。你可以通过执行以下命令来测试：

```sh
server="<IP address of DNS server>"
dig "@$server" _checkdns.home-assistant.io +noall +comments +answer A
dig "@$server" _checkdns.home-assistant.io +noall +comments +answer AAAA
```

一个正确处理 A 和 AAAA 请求的 DNS 服务器会对这两个查询都返回 `NOERROR` 状态，即使 AAAA 请求没有任何应答。而错误处理此请求的 DNS 服务器只会对第一个查询返回 `NOERROR` 响应，并对第二个查询返回 `NXDOMAIN`、`REFUSED`、`SERVFAIL` 或其他错误状态。

使用能正确处理这种情况的 DNS 服务器非常重要，因为 Home Assistant 的许多容器都使用 Alpine Linux。Alpine 遵循 DNS 规范，如果任一查询收到错误状态，它将把整个域名视为无法解析。在这种情况下，Home Assistant 会遇到许多意外问题，尤其是在更新和安装软件方面。
