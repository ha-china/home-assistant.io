---
description: 关于如何为 Home Assistant 配置 usage prediction 集成的说明。
ha_release: '2025.10'
ha_domain: usage_prediction
---

**Usage Prediction**（使用预测）{% term integration %} 是一个内部集成，用于预测用户最有可能与哪些实体（entity）进行交互。它被用于前端，以便向用户展示最相关的实体。

## 配置

虽然该集成是 [`default_config:`](/home-assistant/integrations/default_config/) 的一部分，用于在默认体验中启用相关功能，但只有通过配置流程进行设置，或手动将其添加到您的 {% term "`configuration.yaml`" %} 文件中，它才会被启用。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
usage_prediction:
```
