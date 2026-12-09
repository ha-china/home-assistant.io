---
title: "开关已关闭"
trigger: switch.turned_off
domain: switch
description: "当一个或多个开关关闭时触发。"
related_triggers:
  - switch.turned_on
---

当你想在开关被关闭后做出反应时，**开关已关闭**触发器非常有用。可以用它来结束相关的例程、将另一个设备恢复到正常状态，或者在开关意外关闭时发送提醒。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当** 部分，选择 **添加触发器**。
4. 选择要监控的对象。在 **按目标** 下（参见[目标](#targets)），选择要监控的开关。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的触发器中，选择 **开关已关闭**。
6. 在 **触发条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **每个**、**第一个** 或 **全部**。
7. 在 **至少持续** 下，设置开关必须保持关闭多长时间后触发器才会触发。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个开关时，控制触发器是为**每个**开关触发、仅为**第一个**开关触发，还是在**全部**目标开关都关闭后触发。
  required: false
For at least:
  description: 开关必须保持关闭多长时间后触发器才会触发。默认为 `0`（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `switch.turned_off`。一个基本示例如下：

{% example %}
trigger: |
  trigger: switch.turned_off
  target:
    entity_id: switch.porch_light
{% endexample %}

每当 `switch.porch_light` 关闭时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个开关时，控制触发器是为 `each`、`first` 还是 `all` 触发。
  required: false
  type: string
  default: each
for:
  description: 开关必须保持关闭多长时间后触发器才会触发。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="switch or toggle helper" example="switch.coffee_maker" %}

{% include triggers/behavior.md %}

## 了解更多

- 你可以使用开关实体和[开关辅助元素](/home-assistant/integrations/input_boolean/)（`input_boolean`）作为[目标](/home-assistant/docs/automation/targets/)。
- 处于 `unknown` 或 `unavailable` 状态的开关不算作已关闭。
- 如果开关在 **至少持续** 时间结束前重新打开，计时器将重置。
- 如果想在开关打开时做出反应，请使用[开关已打开](/home-assistant/triggers/switch.turned_on/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：淋浴灯关闭后停止浴室排气扇

在淋浴灯关闭几分钟后，待湿气散去，将浴室排气扇关闭以节省能源。

- **触发器**：开关已关闭
  - **目标**：淋浴灯开关
  - **触发条件**：每个
  - **至少持续**：00:05:00
- **动作**：关闭排气扇
  - **目标**：浴室排气扇

{% details "停止浴室排气扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Bathroom fan off after shower light"
  triggers:
    - trigger: switch.turned_off
      target:
        entity_id: switch.shower_light
      options:
        for: "00:05:00"
  actions:
    - action: fan.turn_off
      target:
        entity_id: fan.bathroom
{% endexample %}

{% enddetails %}

### 自动化：冰柜插座断电时发送通知

如果冰柜插座意外关闭，你需要尽快知道，以确保食物保持冷冻。

- **触发器**：开关已关闭
  - **目标**：冰柜插座
  - **至少持续**：00:01:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "冰柜插座警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Freezer outlet turned off"
  triggers:
    - trigger: switch.turned_off
      target:
        entity_id: switch.freezer_outlet
      options:
        for: "00:01:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The freezer outlet has been off for 1 minute."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
