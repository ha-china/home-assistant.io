---
description: 如何设置 Volumio 媒体播放器集成
ha_release: 0.41
ha_domain: volumio
---

**Volumio** {% term integration %} 集成允许您从 Home Assistant 控制 [Volumio](https://volumio.org/) 媒体播放器。

{% include integrations/config_flow.md %}

{% note %}
Volumio 2.799 及更早版本在手动配置时没有唯一 ID，因此您将无法重命名您的 {% term entity %} 实体或将设备添加到区域。如果自动发现对您不起作用，建议在配置之前先升级 Volumio。
{% endnote %}
