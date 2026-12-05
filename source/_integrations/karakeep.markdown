---
description: 将 Karakeep 集成到 Home Assistant 的说明。
ha_release: 2026.8
ha_domain: karakeep
related:
  - url: https://karakeep.app/
    title: Karakeep
  - url: https://docs.karakeep.app/
    title: Karakeep 文档
---

**Karakeep** {% term integration %} 允许您将 [Karakeep](https://karakeep.app/) 实例连接到 Home Assistant，并监控书签统计信息。

Karakeep 是一项可自托管的书签和稍后阅读服务，用于保存、整理和标记链接、笔记、图片及其他内容。

## 前提条件

要使用此集成，您需要：

- 一个 Home Assistant 可以访问的、正在运行的 Karakeep 实例。
- 一个 Karakeep API 密钥。

{% details "Create an API key" %}

1. 登录您的 Karakeep 实例。
2. 前往 **Settings**（设置）> **API Keys**（API 密钥）。
3. 创建一个新的 API 密钥。
4. 如果您的 Karakeep 实例版本为 `0.32.0` 或更高，并且使用了细粒度权限范围（scope），请为该 API 密钥授予 **User account**（用户账户）> **read**（读取）权限范围。
5. 复制该 API 密钥，并在 Home Assistant 的设置过程中使用它。

{% enddetails %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: "您的 Karakeep 实例的 URL，例如 `https://karakeep.example.com`。"
API key:
  description: "用于连接到您的实例的 Karakeep API 密钥。"
Verify SSL certificate:
  description: "是否验证您的 Karakeep 实例的 SSL 证书。如果您的实例使用自签名证书，请禁用此选项。"
{% endconfiguration_basic %}

## 支持的功能

Karakeep 集成为账户统计信息提供传感器。当您的实例运行 `0.29.0` 或更高版本时，Karakeep 服务器版本会显示在该集成的设备页面上。

### 传感器

对于每个配置项，该集成会创建以下 {% term sensors %}：

- **Bookmarks**（书签）：Karakeep 中的书签数量。
- **Favorites**（收藏）：收藏书签的数量。
- **Archived**（已归档）：已归档项目的数量。
- **Highlights**（高亮）：高亮标注的数量。
- **Lists**（列表）：列表的数量。
- **Tags**（标签）：标签的数量。

## 数据更新

Karakeep 集成每 5 分钟通过 {% term polling polls %} 从您的 Karakeep 实例获取统计信息。

## 故障排除

### 无法连接到 Karakeep

#### 症状：“无法连接”

在设置过程中，Home Assistant 无法访问 Karakeep 实例。

#### 解决方法

1. 确保 URL 包含 `http://` 或 `https://`。
2. 确保 Home Assistant 可以通过网络访问 Karakeep 实例。
3. 检查是否有反向代理、防火墙或 TLS 证书问题阻止了 Home Assistant 的访问。

### 设置过程中身份验证失败

#### 症状：“身份验证无效”

在设置过程中，Home Assistant 报告所提供的 API 密钥无效。

#### 解决方法

请确认 API 密钥已正确复制，并且在 Karakeep 中仍然有效。

## 移除集成

{% include integrations/remove_device_service.md %}

如果您不再使用该 API 密钥，可以将其从您的 Karakeep 实例中删除。
