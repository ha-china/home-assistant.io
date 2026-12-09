---
description: 有关如何在 Home Assistant 中集成 Home Assistant Analytics Insights 的说明。
ha_release: '2024.2'
ha_domain: analytics_insights
---

**Analytics Insights** {% term integration %} 集成（integration）可让您将集成使用统计信息获取到 Home Assistant 中。
数据来自 [Home Assistant Analytics](https://analytics.home-assistant.io/)。
有关收集分析数据的组件的更多信息，请查看 [Analytics](/home-assistant/integrations/analytics)。

自定义集成（custom integration）要显示出来，必须列在 [Marketplace](/home-assistant/integrations/marketplace/) 中。列入之后，其统计数据可能需要几天时间才能可用。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Apps:
  description: "您想要跟踪的应用。"
Integrations:
  description: "您想要跟踪的集成。"
Custom integrations:
  description: "您想要跟踪的自定义集成。"
{% endconfiguration_basic %}

您需要至少选择一个应用、集成或自定义集成。

{% include integrations/option_flow.md %}

选项就是同样的三个列表，因此您可以随时更改要跟踪的内容。

## 数据更新

该集成每 12 小时{% term polling polls %}（轮询）一次 Home Assistant 分析服务。如果对分析服务的请求失败，集成将在 15 分钟后重试更新。

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

{% include integrations/remove_device_service.md %}
