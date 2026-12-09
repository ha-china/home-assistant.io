---
title: "热水器运行模式改变"
trigger: water_heater.operation_mode_changed
domain: water_heater
description: "当一个或多个热水器的运行模式改变为特定模式时触发。"
related_triggers:
  - water_heater.turned_on
  - water_heater.turned_off
---

当热水器{% term entity %}改变为你选择的某种运行模式时，**热水器运行模式改变**触发器就会触发。当你希望自动化对特定模式做出反应时可以使用它，例如当热水器切换到**节能（Eco）**模式时，将相关设备切换到节能设置。

当你以多个热水器为目标时，**触发时机**选项控制自动化是针对每次匹配的变化运行、仅针对第一次变化运行，还是仅在所有目标热水器都达到所选模式后运行。

{% include triggers/ui_header.md %}

要在自动化中使用**热水器运行模式改变**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择热水器所在的区域，或选择设备、特定实体、楼层或标签。
5. 在该目标显示的触发器中，选择**热水器运行模式改变**。
6. 在**运行模式**下，选择一个或多个要监控的模式。仅显示目标热水器支持的模式。
7. 在**触发时机**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**。
8. 在**至少持续**下，输入触发器触发前热水器必须保持在所选模式的时长。
9. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Operation mode:
  description: 应触发触发器的一个或多个运行模式。仅显示目标热水器支持的模式。
Trigger when:
  description: |
    当以多个热水器为目标时，控制触发器何时触发：

    - **每个**（默认）：每当任一目标热水器改变为所选模式之一时触发。
    - **第一个**：仅当第一个目标热水器改变为所选模式之一时触发。
    - **全部**：仅在所有目标热水器都已改变为所选模式之一后触发。
  required: false
For at least:
  description: 触发器触发前热水器必须保持在所选模式的时长。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**热水器运行模式改变**表示为 `water_heater.operation_mode_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: water_heater.operation_mode_changed
  target:
    entity_id: water_heater.utility_room
  options:
    operation_mode: eco
{% endexample %}

当 `water_heater.utility_room` 改变为 `eco` 模式时触发。

要监控多个模式：

{% example %}
trigger: |
  trigger: water_heater.operation_mode_changed
  target:
    entity_id: water_heater.utility_room
  options:
    operation_mode:
      - eco
      - heat_pump
    behavior: first
    for: "00:05:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
operation_mode:
  description: >
    应触发触发器的一个或多个运行模式。接受单个模式字符串或模式字符串列表。仅目标热水器支持的模式有效。
  required: true
  type: string
behavior:
  description: |
    当以多个热水器为目标时，控制触发器何时触发：

    - `each`（默认）：每当任一目标热水器改变为所选模式之一时触发。
    - `first`：仅当第一个目标热水器改变为所选模式之一时触发。
    - `all`：仅在所有目标热水器都已改变为所选模式之一后触发。
  required: false
  type: string
  default: each
for:
  description: >
    触发器触发前热水器必须保持在所选模式的时长。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示等待 5 分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 良好实践

- 目标热水器实体必须支持你要使用的运行模式。
- 触发器仅在运行模式改变为所选模式之一时做出反应，而不是当它从所选模式改变为未选模式时。当热水器在两个所选模式之间切换时，它也不会做出反应。
- `unavailable` 和 `unknown` 不作为可选模式提供。
- 要在热水器简单开启或关闭时做出反应，请使用[热水器已开启](/home-assistant/triggers/water_heater.turned_on/)或[热水器已关闭](/home-assistant/triggers/water_heater.turned_off/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当热水器进入强力模式时发送通知

当热水器改变为高需求或强力类模式时，发送通知，让你知道热水恢复正在被优先处理。

- **触发器**：热水器运行模式改变
  - **目标**：杂物间热水器
  - **运行模式**：performance
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a boost mode notification" %}

{% example %}
automation: |
  alias: "Notify when water heater enters performance mode"
  triggers:
    - trigger: water_heater.operation_mode_changed
      target:
        entity_id: water_heater.utility_room
      options:
        operation_mode: performance
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The water heater switched to performance mode."
{% endexample %}

{% enddetails %}

### 自动化：当第一个热水器进入节能模式时降低循环泵速度

当第一个目标热水器改变为**节能（Eco）**模式时，降低循环泵速度以节省能源。

- **触发器**：热水器运行模式改变
  - **目标**：带有 energy 标签的热水器
  - **运行模式**：eco
  - **触发时机**：第一个
  - **至少持续**：00:05:00
- **动作**：开启开关

{% details "YAML example for lowering pump speed in Eco mode" %}

{% example %}
automation: |
  alias: "Lower recirculation pump in Eco mode"
  triggers:
    - trigger: water_heater.operation_mode_changed
      target:
        label_id: energy_water_heaters
      options:
        operation_mode: eco
        behavior: first
        for: "00:05:00"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.recirculation_pump_low_speed
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
