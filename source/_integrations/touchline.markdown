---
description: 有关如何在 Home Assistant 中集成 Roth Touchline 的说明。
ha_release: 0.61
ha_domain: touchline
---

**Roth Touchline** {% term integration %} 集成可让您控制来自 Roth 的 [ROTH Touchline](https://www.roth-uk.com/en/roth-touchline.htm) 地暖恒温器。

{% include integrations/config_flow.md %}

{% configuration_basic %}
host:
  description: 您的 Roth Touchline 控制器的 URL，例如 `http://192.168.1.1`。
{% endconfiguration_basic %}

## 实体

该集成会将每个 Roth Touchline 恒温器呈现为一个气候实体（entity），它可以：

- 显示当前温度
- 设置目标温度
- 使用 Home Assistant 气候实体预设将其分配给已配置的 **Global Schedule**（全局计划）。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
