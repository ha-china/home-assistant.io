---
description: 将 LibreNMS 实例集成到 Home Assistant 的说明。
ha_release: 2026.9
ha_domain: librenms
---

此{% term integration %}允许您将 [LibreNMS](https://www.librenms.org/) 实例添加到 Home Assistant。

## 前提条件

您需要为您的 LibreNMS 实例[获取 API 密钥（token）](https://docs.librenms.org/API/#tokens)。

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: "您的 LibreNMS 实例的 URL。例如 `https://librenms.example.com`。"
API key:
  description: "用于连接到您的 LibreNMS 实例的用户账户的 API 密钥。"
Verify SSL certificate:
  description: "当使用 SSL 加密连接到您的 LibreNMS 实例时，是否验证 SSL 证书。"
{% endconfiguration_basic %}

## 数据更新

该集成每 60 秒轮询一次数据。

## 二进制传感器

将创建以下{% term "binary sensor" %}实体（entity）。

| 实体 | 描述 | 默认启用 |
| --- | --- | --- |
| **Status** | 显示设备是否已连接的状态 | ✅ |

## 传感器

将创建以下{% term sensor %}实体。

| 实体 | 描述 | 默认启用 |
| --- | --- | --- |
| **Database version** | 显示 LibreNMS 实例所使用的数据库版本 | ❌ |
| **NetSNMP version** | 显示 LibreNMS 实例所使用的 NetSNMP 客户端版本 | ❌ |
| **PHP version** | 显示 LibreNMS 实例所使用的 PHP 版本 | ❌ |
| **RRDTool version** | 显示 LibreNMS 实例所使用的 RRDTool 版本 | ❌ |
| **Python version** | 显示 LibreNMS 实例所使用的 Python 版本 | ❌ |
| **Total device count** | 显示 LibreNMS 实例监控的设备总数 | ✅ |

## 故障排除

在报告问题时，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，重启该集成，待问题再次出现后，再次禁用调试日志（调试日志将自动开始下载）。如果可能，还请下载[诊断](/home-assistant/integrations/diagnostics/)数据，并在您的问题报告中同时附上调试日志和诊断数据。

## 已知限制

没有已知的限制。

## 移除集成

{% include integrations/remove_device_service.md %}

如果您不再使用该 API 密钥，可以从您的 LibreNMS 实例中将其删除。
