---
title: "计数器递减"
trigger: counter.decremented
domain: counter
description: "当一个或多个计数器递减时触发。"
related_triggers:
  - counter.incremented
  - counter.minimum_reached
---

**计数器递减**（Counter decremented）触发器在计数器（counter）{% term helper %} 的值下降任意数量时作出反应。这会在使用 [递减计数器](/home-assistant/actions/counter.decrement/) 动作时发生，也会在 [设置计数器值](/home-assistant/actions/counter.set_value/) 或 [重置计数器](/home-assistant/actions/counter.reset/) 设置了更低的值时发生。

当你希望自动化在计数下降时作出反应时可以使用它，比如关闭某个设备、发送余额即将不足的警告，或者在用户创建的计数被逐步减回零时作出反应。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当**（When）部分，选择 **添加触发器**。
4. 选择你要监控的对象。在 **按目标**（By target）下（参见 [目标](#targets)），选择你要监控的计数器辅助元素。你也可以选择一个区域、楼层、设备或标签。
5. 从该目标显示的触发器中，选择 **计数器递减**。
6. 选择 **保存**。

### 界面中的选项

此触发器在界面中没有额外选项。

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `counter.decremented`。一个基本示例如下：

{% example %}
trigger: |
  trigger: counter.decremented
  target:
    entity_id: counter.items_left
{% endexample %}

当 `counter.items_left` 递减时触发。

### YAML 中的选项

此触发器没有额外的 YAML 选项。

{% include triggers/targets.md %}

## 值得了解

- 例如，使用 **设置计数器值** 将计数器从 10 设置为 2，会触发一次。计数器的步长无关紧要。
- 处于 `unknown` 或 `unavailable` 状态的计数器在重新拥有有效值之前不会触发。
- 降低数值的重置操作也会触发它。同时，[计数器重置](/home-assistant/triggers/counter.reset/) 也会作出反应，因为无论是什么动作导致的，只要计数器回到初始值它就会作出反应。
- 若只想在计数器达到其配置的最小值时作出反应，请使用 [计数器达到最小值](/home-assistant/triggers/counter.minimum_reached/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当休息计数器递减到最后一步时关闭风扇

如果你创建了一个计数器辅助元素来追踪短暂的冷却休息，你可以在计数被逐步减回时关闭风扇。

- **触发器**：计数器递减
  - **目标**：冷却休息计数器
- **动作**：关闭风扇

{% details "通过计数器递减关闭风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the fan when the cooling break counter decrements"
  triggers:
    - trigger: counter.decremented
      target:
        entity_id: counter.cooling_breaks_left
  actions:
    - action: fan.turn_off
      target:
        entity_id: fan.office
{% endexample %}

{% enddetails %}

### 自动化：当队列计数器递减时发送消息

如果你使用计数器辅助元素来追踪待完成的家务，你可以在每次计数下降时发送一条简短的更新。

- **触发器**：计数器递减
  - **目标**：家务队列计数器
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "计数器递减通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the chore queue counter decrements"
  triggers:
    - trigger: counter.decremented
      target:
        entity_id: counter.chores_left
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The chore queue counter went down."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
