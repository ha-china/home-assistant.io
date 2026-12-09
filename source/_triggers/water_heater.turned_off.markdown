---
title: "热水器已关闭"
trigger: water_heater.turned_off
domain: water_heater
description: "当一个或多个热水器关闭时触发。"
related_triggers:
  - water_heater.turned_on
  - water_heater.operation_mode_changed
---

**热水器已关闭**（Water heater turned off）触发器在热水器{% term entity %}变为关闭状态时触发。当你想在热水加热停止时立即做出反应时可以使用它，例如暂停循环泵，或在热水器意外关闭时发送通知。

当你针对多个热水器时，**Trigger when** 选项控制自动化是为每个关闭的热水器运行、仅为第一个运行，还是仅在所有目标热水器都关闭后运行。

{% include triggers/ui_header.md %}

要在自动化中使用**热水器已关闭**：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择你要监控的对象。在 **By target** 下（参见[目标](#targets)），选择热水器所在的区域，或选择设备、特定实体、楼层或标签。
5. 从该目标显示的触发器中，选择 **Water heater turned off**。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**。
7. 在 **For at least** 下，输入触发器触发前热水器必须保持关闭状态的时长。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: |
    当针对多个热水器时，控制触发器何时触发：

    - **Each**（默认）：每当任一目标热水器关闭时触发。
    - **First**：仅在第一个目标热水器关闭时触发。
    - **All**：仅在所有目标热水器都关闭后触发。
  required: false
For at least:
  description: 触发器触发前热水器必须保持关闭状态的时长。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**热水器已关闭**被称为 `water_heater.turned_off`。一个基本示例如下：

{% example %}
trigger: |
  trigger: water_heater.turned_off
  target:
    entity_id: water_heater.utility_room
{% endexample %}

当 `water_heater.utility_room` 关闭时触发。

要等待所有目标热水器保持关闭状态：

{% example %}
trigger: |
  trigger: water_heater.turned_off
  target:
    label_id: vacation_water_heaters
  options:
    behavior: all
    for: "00:15:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当针对多个热水器时，控制触发器何时触发：

    - `each`（默认）：每当任一目标热水器关闭时触发。
    - `first`：仅在第一个目标热水器关闭时触发。
    - `all`：仅在所有目标热水器都关闭后触发。
  required: false
  type: string
  default: each
for:
  description: >
    触发器触发前热水器必须保持关闭状态的时长。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:15:00` 表示等待 15 分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 此触发器在热水器进入关闭状态时触发。除非新状态确实是关闭，否则不会因运行模式更改而触发。
- `unavailable` 和 `unknown` 不算作此触发器的关闭状态。
- 要在热水器重新开启时做出反应，请使用[热水器已开启](/home-assistant/triggers/water_heater.turned_on/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：热水器关闭时关闭循环泵

当热水器关闭时，停止循环泵，以免其不必要地继续运行。

- **触发器**：热水器已关闭
  - **目标**：设备间的热水器
- **动作**：关闭开关

{% details "YAML example for stopping the recirculation pump" %}

{% example %}
automation: |
  alias: "Stop recirculation when the water heater turns off"
  triggers:
    - trigger: water_heater.turned_off
      target:
        entity_id: water_heater.utility_room
  actions:
    - action: switch.turn_off
      target:
        entity_id: switch.hot_water_recirculation
{% endexample %}

{% enddetails %}

### 自动化：所有度假热水器保持关闭时发出警报

当每个目标热水器保持关闭 15 分钟时，发送通知，以便你确认度假设置仍然是有意为之。

- **触发器**：热水器已关闭
  - **目标**：度假热水器
  - **Trigger when**：All
  - **For at least**：00:15:00
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for an off-state alert" %}

{% example %}
automation: |
  alias: "Alert when all vacation water heaters are off"
  triggers:
    - trigger: water_heater.turned_off
      target:
        label_id: vacation_water_heaters
      options:
        behavior: all
        for: "00:15:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "All vacation water heaters have been off for 15 minutes."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
