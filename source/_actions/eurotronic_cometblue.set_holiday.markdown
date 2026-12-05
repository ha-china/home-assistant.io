---
title: "设置度假/离家模式"
action: eurotronic_cometblue.set_holiday
domain: eurotronic_cometblue
description: "在温控器上设置度假/离家模式。"
since: "2026.7"
---

**Eurotronic Comet Blue: 设置度假/离家模式**动作可在 Eurotronic Comet Blue 温控器上启用度假模式。

在度假模式激活期间，温控器将使用您在此处设置的温度，而不再遵循其正常计划。

{% important %}

如果温控器处于度假模式，您将无法从 Home Assistant 控制它。要重置它，请长按温控器上的 `MENU` 按钮，直到其重置。

{% endimportant %}

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Eurotronic Comet Blue: 设置度假/离家模式**。
6. 选择您要控制的对象。在**按目标**下（参见[目标](#targets)），选择一个或多个温控器。
7. 设置**从**、**到**和**温度**。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
From:
  description: 度假模式的开始日期和时间。必须是未来的时间。
  required: true
To:
  description: 度假模式的结束日期和时间。
  required: true
Temperature:
  description: 度假模式激活期间要保持的温度。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `eurotronic_cometblue.set_holiday`。一个基本示例如下：

{% example %}
action: |
  action: eurotronic_cometblue.set_holiday
  target:
    entity_id: climate.living_room_radiator
  data:
    from: "2026-12-24 17:00:00"
    to: "2026-12-31 23:30:00"
    temperature: 17
{% endexample %}

这会将 `climate.living_room_radiator` 从 12 月 24 日下午 5:00 到 12 月 31 日晚上 11:30 置于度假模式，并在此期间将温控器保持在 17°C。

### YAML 中的选项

{% options_yaml %}
from:
  description: >
    度假模式的开始日期和时间。必须是未来的时间。
  required: true
  type: datetime
to:
  description: >
    度假模式的结束日期和时间。
  required: true
  type: datetime
temperature:
  description: >
    度假模式激活期间要保持的温度。接受 8 到 28 之间的值。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Eurotronic Comet Blue thermostat" example="climate.living_room_radiator" %}

## 温馨提示

- 在度假模式激活期间，温控器不会遵循其正常计划。
- 此动作的温度范围为 8°C 至 28°C，步长为 0.5°C。
- 要提前结束度假模式，您需要在温控器本身上进行重置。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
