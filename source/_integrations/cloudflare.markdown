---
description: 自动更新您的 Cloudflare DNS 记录。
ha_release: 0.74
ha_domain: cloudflare
---

通过 **Cloudflare** {% term integration %}（集成），您可以让您的 Cloudflare DNS 记录保持最新。

该集成每小时运行一次，也可以通过运行 {% my tools_actions title="`cloudflare.update_records` action" service="cloudflare.update_records" %} 来手动触发。

## 前提条件

设置需要一个 API 令牌（Token），该令牌需为账户中的所有区域（Zone）授予 `Zone:Zone:Read` 和 `Zone:DNS:Edit` 权限。

创建此令牌的简便方法是使用“Edit zone DNS”模板，然后在权限中添加 `Zone:Zone:Read`。

[Cloudflare API 令牌指南](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/)

{% include integrations/config_flow.md %}

## 更多信息

### 使用外部服务

此集成使用来自 [home-assistant/services.home-assistant.io](https://github.com/home-assistant/services.home-assistant.io) 的 whoami 服务来获取公网 IP 地址。

### 限制

#### 不可用的顶级域名（TLD）

由于 Cloudflare API 的限制，您无法将此集成用于以下任何顶级域名（TLD）：

- `.cf`
- `.ga`
- `.gq`
- `.ml`
- `.tk`

#### 记录类型

此集成只能更新 A 记录。

#### 区域（Zone）

此集成只能有 1 个实例，并且只能管理 1 个区域/顶级域名（Zone/TLD）。

#### 重新配置

如需更改区域和 A 记录的选择，必须删除并重新添加此集成。
集成配置完成后，您无法查看选择了哪些记录，也无法查看 API 令牌。
