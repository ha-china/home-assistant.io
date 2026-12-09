---
title: "保护您的 Home Assistant 安全"
description: "推荐的设置和最佳实践，帮助您保障 Home Assistant 的安全，从强密码到安全的远程访问。"

related:
  - docs: /docs/configuration/
  - docs: /docs/configuration/remote/
    title: 远程访问
  - docs: /docs/authentication/
    title: 身份验证
  - docs: /docs/authentication/multi-factor-auth/
    title: 多重身份验证
  - docs: /docs/configuration/secrets/
    title: Secrets.yaml 文件
  - docs: /link/
    title: Home Assistant Link
  - url: https://nabucasa.com/config/
    title: Nabu Casa
---

Home Assistant 运行在您自己的硬件上，不依赖任何云服务即可工作，这已经消除了联网智能家居平台所带来的一大类风险。即便如此，您仍应采取一些简单的步骤来保障 Home Assistant 的安全，尤其是当您计划从家庭网络之外访问它时。

## 检查清单

保障 Home Assistant 安全最重要的事项：

- 为每个账户使用强而唯一的密码，并启用[多重身份验证](/home-assistant/docs/authentication/multi-factor-auth/)。
- 将敏感数据集中存放在[密钥（secrets）](/home-assistant/docs/configuration/secrets/)中（并记得备份）。
  - **注意**：将密钥存储在 `secrets.yaml` 中并不会对其进行加密。
- 随每次月度发布保持系统更新。

## 关于账户安全基础

您的账户是第一道防线，尤其是当您从家庭网络之外访问 Home Assistant 时。

- 为每个账户选择强而唯一的密码。密码管理器可以让这变得更容易。
- 启用[多重身份验证](/home-assistant/docs/authentication/multi-factor-auth/)以获得额外的保护层。
- 仅向需要管理员权限的账户授予管理员访问权限。

更多信息，请参阅[身份验证](/home-assistant/docs/authentication/)。

## 启用 Home Assistant 远程访问的方法

如果您想从家庭网络之外访问 Home Assistant，请设置一种安全的[远程访问](/home-assistant/docs/configuration/remote/)方式，而不是将其直接暴露在互联网上。

- 最简单、最安全的选择是 [Home Assistant Link](/home-assistant/link/)。它无需端口转发或证书设置，而且您的订阅将支持 [Open Home Foundation](https://www.openhomefoundation.org)——Home Assistant、ESPHome 以及更多开源项目背后的非营利组织。

- 另一种选择是通过 [Duck DNS](/home-assistant/integrations/duckdns/) 应用集成 Let's Encrypt 来使用 TLS/SSL。

- 要远程访问您的实例，请使用 [VPN](https://pivpn.io) 或 [SSH 隧道](/home-assistant/blog/2017/11/02/secure-shell-tunnel/)。请确保在路由器上转发所需的端口。

有关每种选项的更多说明，请参阅[远程访问](/home-assistant/docs/configuration/remote/)。

### 手动安装的额外建议

除上述内容外，我们建议您考虑以下几点以提高安全性：

- 对于使用 SSH 的系统，在 sshd 配置（通常为 `/etc/ssh/sshd_config`）中设置 `PermitRootLogin no`，并使用 SSH 密钥而非密码进行身份验证。如果您启用了对 SSH 服务的远程访问，这一点尤为重要。
- 遵循最佳实践指南锁定主机，例如：
  - [Securing Debian Manual](https://www.debian.org/doc/manuals/securing-debian-manual/index.en.html)（这也适用于 Raspberry Pi OS）
  - [Red Hat Enterprise Linux 7 Security Guide](https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/7/html/security_guide/index)、[CIS Red Hat Enterprise Linux 7 Benchmark](https://www.cisecurity.org/cis-benchmarks/)
