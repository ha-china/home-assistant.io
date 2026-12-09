---
description: 将数据和事件发送到 Datadog。
ha_release: 0.45
ha_domain: datadog
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Datadog** {% term integration %} 使用 [Datadog Agent](https://docs.datadoghq.com/guides/basic_agent_usage/) 将所有状态变更发送到 [Datadog](https://www.datadoghq.com/)。

Datadog 允许你对自己的数据进行分析、监控、交叉引用并设置告警。你可以使用它来检测统计异常、实时查看来自多个数据源的图表，并将关键告警发送到 Slack。

<p class='img'>
  <img src='/home-assistant/images/screenshots/datadog-board-example.png' />
</p>

该集成还会将活动跟踪产生的事件发送到 Datadog，让你能够将这些事件与你的数据关联起来。

<p class='img'>
  <img src='/home-assistant/images/screenshots/datadog-event-stream.png' />
</p>

## 设置

你需要在 Home Assistant 可访问的网络中安装 Datadog agent。

在 [Datadog Agent 配置](https://github.com/DataDog/datadog-agent/blob/main/pkg/config/config_template.yaml#L2203-L2207)中，你必须启用 [DogStatsD](https://docs.datadoghq.com/developers/dogstatsd/) 非本地流量，以允许从 `localhost` 之外收集 StatsD 数据。

{% include integrations/config_flow.md %}

{% configuration_basic %}
host:
  description: 你的 Datadog 主机的 IP 地址或主机名，例如 `192.168.1.23`。
port:
  description: 要使用的端口。
prefix:
  description: 要使用的指标前缀。
rate:
  description: 发送到 Datadog 的 UDP 数据包的采样率。
{% endconfiguration_basic %}

## 移除集成

该集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
