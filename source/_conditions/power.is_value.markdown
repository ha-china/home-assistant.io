---
title: "功率值"
condition: power.is_value
domain: power
description: "测试一个或多个实体的功率值。"
---

当功率读数满足您定义的阈值时，**功率值**条件通过。您可以检查当前读数是高于、低于、在范围内还是在范围外。

当您希望自动化仅当前负载合适时才继续执行时，请使用**功率值**，例如等待电器空闲，或在家用电量已经很高时避免另一个高负载操作。

{% include conditions/ui_header.md %}

要在自动化中使用**功率值**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择您要检查的内容。在**按目标**下（参见[目标](#targets)），选择您的功率传感器所在的区域。您也可以选择设备、特定实体或标签。
5. 在该目标显示的条件中，选择**功率值**。
6. 在**阈值类型**下，设置条件所检查的功率值：
   1. 选择读数必须**高于**、**低于**、**在范围内**还是**在范围外**阈值。
   2. 选择**数字**或**实体**：
      - **数字**：输入固定的功率值。对于**在范围内**或**在范围外**，请输入下限和上限。
      - **实体**：使用传感器实体或用户创建的[数字辅助元素](/home-assistant/integrations/input_number/)作为阈值。
7. 在**条件通过条件**下（参见[行为](#behavior-with-multiple-targets)），选择多个目标传感器的行为方式。默认为**任意**。
8. 在**至少持续**下，设置读数必须满足阈值多长时间后条件才通过。保持为零则立即通过。
9. 选择**保存**。

### UI 中的选项

{% options_ui %}
Threshold type:
  description: |
    条件通过时实体必须满足的功率值。

    - **高于**和**低于**是排他的。等于阈值的读数不会通过。
    - **在范围内**包含两个边界。
    - **在范围外**排除两个边界。等于任一边界的读数不会通过。

    选择**数字**以输入固定的功率值，或选择**实体**以使用传感器或用户创建的[数字辅助元素](/home-assistant/integrations/input_number/)作为动态阈值。
Condition passes if:
  description: |
    当目标为多个实体时，控制结果的组合方式：

    - **任意**：如果至少一个目标实体满足阈值，条件即通过（默认）。
    - **全部**：只有当所有目标实体都满足阈值时，条件才通过。
For at least:
  description: 读数必须满足阈值多长时间后条件才通过。默认为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件称为 `power.is_value`。一个基本示例如下：

{% example %}
condition: |
  condition: power.is_value
  target:
    entity_id: sensor.main_power
  options:
    threshold:
      type: below
      value:
        number: 2500
        unit_of_measurement: "W"
{% endexample %}

当主功率读数低于 2500 W 时，此条件通过。

要检查多个传感器是否都在正常工作范围内：

{% example %}
condition: |
  condition: power.is_value
  target:
    entity_id:
      - sensor.circuit_1_power
      - sensor.circuit_2_power
  options:
    threshold:
      type: between
      value_min:
        number: 100
        unit_of_measurement: "W"
      value_max:
        number: 1500
        unit_of_measurement: "W"
    behavior: all
{% endexample %}

当两个回路的功率读数都在 100 W 到 1500 W 之间时，此条件通过。

要使用用户创建的 {% term helper %} 作为动态阈值，无需编辑自动化即可调整：

{% example %}
condition: |
  condition: power.is_value
  target:
    entity_id: sensor.ev_charger_power
  options:
    threshold:
      type: below
      value:
        entity: input_number.max_charger_power
{% endexample %}

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    条件通过时实体必须满足的功率值：

    - `type: above`（排他）：设置最小值。读数必须严格高于阈值才能通过。`value` 需提供 `number` 和 `unit_of_measurement`（用于字面功率值）或 `entity` 键。
    - `type: below`（排他）：设置最大值。读数必须严格低于阈值才能通过。`value` 需提供 `number` 和 `unit_of_measurement`（用于字面功率值）或 `entity` 键。
    - `type: between`（包含）：定义一个范围。读数必须介于两个边界之间或等于其中一个边界才能通过。`value_min` 和 `value_max` 各需提供 `number` 和 `unit_of_measurement` 或 `entity` 键。
    - `type: outside`（排他）：定义一个范围外。读数必须超出任一边界才能通过。`value_min` 和 `value_max` 各需提供 `number` 和 `unit_of_measurement` 或 `entity` 键。

    使用字面数字时，请添加 `unit_of_measurement`，取值为支持的功率单位之一。

    支持的单位有 `mW`、`W`、`kW`、`MW`、`GW`、`TW` 和 `BTU/h`。

    使用 `entity` 键时，Home Assistant 会将值从实体的单位进行转换。如果实体没有单位，或其单位 Home Assistant 无法转换，则条件不通过。
  required: true
  type: map
behavior:
  description: |
    当目标为多个实体时，控制结果的组合方式：

    - `any`（默认）：如果至少一个目标实体满足阈值，则通过。
    - `all`：只有当所有目标实体都满足阈值时才通过。
  required: false
  type: string
  default: any
for:
  description: 读数必须满足阈值多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 要求读数保持在范围内 5 分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="power sensor" example="sensor.washing_machine_power" %}

{% include conditions/behavior.md %}

## 了解更多

- 使用**功率值**检查条件运行时的当前负载。如果您想在读数变化或越过阈值时做出反应，请使用[功率变化](/home-assistant/triggers/power.changed/)或[功率越过阈值](/home-assistant/triggers/power.crossed_threshold/)。
- 支持的阈值可以使用固定值、具有功率设备类别的传感器、具有功率设备类别的数字实体，或来自[数字输入集成](/home-assistant/integrations/input_number/)的用户创建的 {% term helper %}。
- 支持的功率单位有 `mW`、`W`、`kW`、`MW`、`GW`、`TW` 和 `BTU/h`。
{% include conditions/unavailable_targets.md entities="sensors" %}
- 当您使用传感器或辅助元素作为动态阈值时，其当前值会在条件运行时读取。
- 此条件适用于具有功率设备类别的传感器。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在洗衣机真正完成时通知

在 22:00，仅当洗衣机功率低于 3 W 并持续至少 5 分钟时，才发送通知。

- **触发器**：时间：22:00
- **条件**：功率值（低于 3 W）
  - **目标**：洗衣机功率传感器
  - **至少持续**：00:05:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "检查洗衣机是否空闲的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify only when the washing machine is really finished"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: power.is_value
      target:
        entity_id: sensor.washing_machine_power
      options:
        threshold:
          type: below
          value:
            number: 3
            unit_of_measurement: "W"
        for: "00:05:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The washing machine is idle and the cycle appears to be finished."
{% endexample %}

{% enddetails %}

### 自动化：仅在用电量足够低时开启热水器加热

在 02:00，仅当当前家庭用电量低于 2500 W 时，才开启热水器加热开关。

- **触发器**：时间：02:00
- **条件**：功率值（低于 2500 W）
  - **目标**：主功率传感器
- **动作**：开启开关
  - **目标**：switch.water_heater_boost

{% details "开启热水器加热前检查功率的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on water heater boost when power use is low enough"
  triggers:
    - trigger: time
      at: "02:00:00"
  conditions:
    - condition: power.is_value
      target:
        entity_id: sensor.main_power
      options:
        threshold:
          type: below
          value:
            number: 2500
            unit_of_measurement: "W"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.water_heater_boost
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
