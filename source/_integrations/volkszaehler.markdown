---
description: 有关如何将 Volkszaehler 传感器集成到 Home Assistant 的说明。
ha_release: 0.78
ha_domain: volkszaehler
---

**Volkszaehler** {% term integration %} 会使用由 [Volkszaehler](https://wiki.volkszaehler.org/) API 提供的系统信息。

{% include integrations/config_flow.md %}

以下配置选项可用：

{% configuration_basic %}
Host:
  description: Volkszaehler 服务器的 IP 地址或主机名。例如，`192.168.1.100` 或 `volkszaehler.local`。
Port:
  description: Volkszaehler 服务器的端口号。默认为 `80`。
UUID:
  description: 要监控的通道的 UUID。在 Volkszaehler Web 界面中，选择通道旁边的“信息”图标即可找到它。
Use middleware.php:
  description: 默认启用。如果您的 Volkszaehler 端点 URL 中不包含 `middleware.php`（例如某些 Docker 安装或自定义端点），请将其关闭。
{% endconfiguration_basic %}

每个通道都会添加平均功率、消耗量、最大功率和最小功率的传感器。要监控其他通道，请选择 **添加通道**，将其添加为 Volkszaehler 集成的子条目。

## 从 YAML 配置迁移

如果您之前在 {% term "`configuration.yaml`" %} 中配置过此集成，Home Assistant 启动时会自动导入该配置。系统会创建一个修复问题，提醒您 YAML 配置已被弃用。

`monitored_conditions` 设置不会被导入。配置流程会为每个通道创建全部四个传感器。

导入完成后，请从 {% term "`configuration.yaml`" %} 中移除 Volkszaehler 传感器配置，并重启 Home Assistant。
