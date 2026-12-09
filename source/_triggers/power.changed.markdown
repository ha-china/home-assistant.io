---
title: "功率变化"
trigger: power.changed
domain: power
description: "当一个或多个功率值发生变化时触发。"
related_triggers:
  - power.crossed_threshold
---

**功率变化**（Power changed）触发器在功率读数发生变化且新值符合你设置的条件时触发。你可以对任何变化做出反应，也可以仅在新读数高于或低于某个限值时触发，或者仅在新读数落在某个范围内或范围外时触发。

当你想立即对最新的功率读数做出反应时，请使用**功率变化**，例如在电器开始消耗明显功率时收到提醒，或在电路超出其正常工作范围时得到通知。

{% include triggers/ui_header.md %}

要在自动化中使用**功率变化**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**（When）部分，选择**添加触发器**。
4. 选择你要监控的对象。在**按目标**（By target）下（参见[目标](#targets)），选择你的功率传感器所在的区域。你也可以选择设备、特定实体或标签。
5. 在该目标显示的触发器中，选择**功率变化**。
6. 在**阈值类型**（Threshold type）下，配置哪种变化会触发该触发器：
   - 选择**任何变化**（Any change），在任何功率变化时触发。
   - 选择**高于**（Above）或**低于**（Below）并输入一个值，仅在新读数高于或低于该值时触发。
   - 选择**在范围内**（In range）并输入下限和上限，仅在新读数落在该范围内时触发。
   - 选择**在范围外**（Outside range）并输入下限和上限，仅在新读数落在该范围外时触发。
   - 对于每个选项，你可以输入固定的功率值，选择一个传感器或数字实体，或选择一个用户创建的[数字辅助元素](/home-assistant/integrations/input_number/)作为阈值。
7. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Threshold type:
  description: |
    控制哪些变化会触发该触发器：

    - **任何变化**：任何变化都会触发，与方向或新值无关。
    - **高于**或**低于**（不含边界）：仅在新读数严格高于或低于阈值时触发。读数等于阈值时不触发。
    - **在范围内**（含边界）：新读数介于两个边界之间时触发。读数等于任一边界时也会触发。
    - **在范围外**（不含边界）：新读数低于下限或高于上限时触发。读数等于任一边界时不触发。

    对于每种模式，你可以输入固定的功率值，或引用一个传感器实体、数字实体，或用户创建的[数字辅助元素](/home-assistant/integrations/input_number/)。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**功率变化**表示为 `power.changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: power.changed
  target:
    entity_id: sensor.washing_machine_power
  options:
    threshold:
      type: above
      value:
        number: 10
        unit_of_measurement: "W"
{% endexample %}

只要洗衣机功率读数变化为高于 10 W 的值，就会触发。若要在任何变化时触发（与方向或值无关），请使用 `type: any` 并省略 `value`。

若要仅在新读数落在正常工作范围内时触发：

{% example %}
trigger: |
  trigger: power.changed
  target:
    entity_id: sensor.server_rack_power
  options:
    threshold:
      type: between
      value_min:
        number: 150
        unit_of_measurement: "W"
      value_max:
        number: 350
        unit_of_measurement: "W"
{% endexample %}

只要机架功率读数变化为介于 150 W 和 350 W 之间的值，就会触发。

要使用用户创建的 {% term helper %} 作为动态阈值，无需编辑自动化即可调整：

{% example %}
trigger: |
  trigger: power.changed
  target:
    entity_id: sensor.oven_power
  options:
    threshold:
      type: above
      value:
        entity: input_number.high_power_alert_threshold
{% endexample %}

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    一个映射，定义哪种变化会触发该触发器：

    - `type: any`：任何功率变化都会触发（无需其他键）。
    - `type: above`（不含边界）：设置一个最小值。新读数严格高于 `value` 时触发。读数等于 `value` 时不触发。`value` 可以提供 `number` 和 `unit_of_measurement`（用于字面功率值），或提供 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
    - `type: below`（不含边界）：设置一个最大值。新读数严格低于 `value` 时触发。读数等于 `value` 时不触发。`value` 可以提供 `number` 和 `unit_of_measurement`（用于字面功率值），或提供 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
    - `type: between`（含边界）：定义一个范围。新读数介于 `value_min` 和 `value_max` 之间时触发。读数等于任一边界时也会触发。`value_min` 和 `value_max` 各自可以提供 `number` 和 `unit_of_measurement`（用于字面功率值），或提供 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。
    - `type: outside`（不含边界）：定义一个范围外条件。新读数低于 `value_min` 或高于 `value_max` 时触发。读数等于任一边界时不触发。`value_min` 和 `value_max` 各自可以提供 `number` 和 `unit_of_measurement`（用于字面功率值），或提供 `entity` 键（用于 `input_number`、`number` 或 `sensor` 实体）。

    使用字面数字时，请添加 `unit_of_measurement`，并使用支持的功率单位之一。

    支持的单位有 `mW`、`W`、`kW`、`MW`、`GW`、`TW` 和 `BTU/h`。
  required: true
  type: map
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="power sensor" example="sensor.washing_machine_power" %}

## 了解更多

- 当你想在最新读数变化后对其做出反应时，请使用**功率变化**。如果你只需要在读数进入或离开某个阈值区域时做出反应，请改用[功率越过阈值](/home-assistant/triggers/power.crossed_threshold/)。
- 支持的阈值可以使用固定值、具有功率设备类别的传感器、具有功率设备类别的数字实体，或来自[数字输入集成](/home-assistant/integrations/input_number/)的用户创建的 {% term helper %}。
- 支持的功率单位有 `mW`、`W`、`kW`、`MW`、`GW`、`TW` 和 `BTU/h`。
- 如果目标实体处于 `unknown` 或 `unavailable` 状态，则在其重新报告有效的功率值之前无法触发该触发器。
- 此触发器适用于具有功率设备类别的传感器。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：烘干机开始耗电时打开状态灯

当烘干机功率变化为高于 20 W 的值时，打开一盏状态灯，以便你看到洗涤周期正在运行。

- **触发器**：功率变化
  - **目标**：烘干机功率传感器
  - **阈值类型**：高于 20 W
- **动作**：打开灯
  - **目标**：light.utility_room_status

{% details "烘干机运行状态灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on dryer status light when a cycle starts"
  triggers:
    - trigger: power.changed
      target:
        entity_id: sensor.dryer_power
      options:
        threshold:
          type: above
          value:
            number: 20
            unit_of_measurement: "W"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.utility_room_status
{% endexample %}

{% enddetails %}

### 自动化：机架功率超出正常范围时发送通知

当机架功率变化为 150 W 至 350 W 范围之外的值时，发送通知，以便你检查是否发生了意外情况。

- **触发器**：功率变化
  - **目标**：机架功率传感器
  - **阈值类型**：在范围外（150-350 W）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "机架功率警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Alert when server rack power leaves its normal range"
  triggers:
    - trigger: power.changed
      target:
        entity_id: sensor.server_rack_power
      options:
        threshold:
          type: outside
          value_min:
            number: 150
            unit_of_measurement: "W"
          value_max:
            number: 350
            unit_of_measurement: "W"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Server rack power moved outside its normal range."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
