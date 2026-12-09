---
title: "计数器递增"
trigger: counter.incremented
domain: counter
description: "当一个或多个计数器递增时触发。"
related_triggers:
  - counter.decremented
  - counter.maximum_reached
---

**计数器递增**（Counter incremented）触发器会在计数器{% term helper %}的值增加任意数量时作出反应。这会在使用[递增计数器](/home-assistant/actions/counter.increment/)动作时发生，也会在[设置计数器值](/home-assistant/actions/counter.set_value/)或[重置计数器](/home-assistant/actions/counter.reset/)设置了更高的值时发生。

当你希望另一个自动化在计数每次上升时都作出反应时，可以使用它，比如更新灯光、发送提醒，或在按下按钮或其他事件使计数器递增后启动后续任务。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择你想要监控的对象。在**按目标**下（参见[目标](#targets)），选择你想要监控的计数器辅助元素（helper）。你也可以选择一个区域、楼层、设备或标签。
5. 从该目标显示的触发器中，选择**计数器递增**。
6. 选择**保存**。

### 界面中的选项

此触发器在界面中没有其他选项。

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `counter.incremented`。一个基本示例如下：

{% example %}
trigger: |
  trigger: counter.incremented
  target:
    entity_id: counter.mail_arrivals
{% endexample %}

当 `counter.mail_arrivals` 递增时，此触发器会触发。

### YAML 中的选项

此触发器没有其他 YAML 选项。

{% include triggers/targets.md %}

## 了解更多

- 例如，使用**设置计数器值**将计数器从 2 设置为 10，只会触发一次。计数器的步长无关紧要。
- 处于 `unknown` 或 `unavailable` 状态的计数器在重新拥有有效值之前不会触发此触发器。
- 使值增加的重置操作也会触发它。同时，[计数器重置](/home-assistant/triggers/counter.reset/)也会作出反应，因为无论是什么动作导致的，只要计数器回到其初始值它就会作出反应。
- 若只想在计数器达到其配置的最大值时作出反应，请使用[计数器达到最大值](/home-assistant/triggers/counter.maximum_reached/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：访客计数器递增后打开门廊灯

如果你创建了一个用于记录前门来访次数的计数器辅助元素，可以在天黑后每次计数增加时打开门廊灯。

- **触发器**：计数器递增
  - **目标**：访客计数器
- **条件**：太阳位于地平线以下
- **动作**：打开灯光

{% details "使用计数器打开门廊灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the porch light when the visitor counter increments"
  triggers:
    - trigger: counter.incremented
      target:
        entity_id: counter.visitors_today
  conditions:
    - condition: sun
      after: sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

### 自动化：包裹计数器递增时发送通知

如果你使用计数器辅助元素来记录包裹扫描，可以在每次计数增加时给自己发送一条通知。

- **触发器**：计数器递增
  - **目标**：包裹计数器
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "包裹计数器通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the package counter increments"
  triggers:
    - trigger: counter.incremented
      target:
        entity_id: counter.packages_today
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The package counter increased."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
