---
title: "电池电量"
condition: battery.is_level
domain: battery
description: "测试电池电量是否高于阈值、低于阈值或处于某个数值范围内。"
related_conditions:
  - battery.is_charging
  - battery.is_not_charging
  - battery.is_low
  - battery.is_not_low
---

当电池读数满足你定义的阈值时，**电池电量**条件会通过。你可以检查电池是否高于、低于或处于特定百分比范围内。用它来仅在设备仍有足够电量时运行自动化，或仅在电池电量低到需要关注时才运行自动化。

要直观查看所有电池状态，请打开 {% my maintenance title="**Maintenance** dashboard" %}。

{% include conditions/ui_header.md %}

要在自动化中使用**电池电量**：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择要检查的内容。在**按目标**下（参见[目标](#targets)），选择使用电池的设备所在区域（例如走廊或花园）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择**电池电量**。
6. 在**阈值类型**下，设置条件要检查的电池电量：
   1. 选择读数必须**高于**、**低于**、**在范围内**还是**在范围外**阈值。
   2. 选择**数字**或**实体**：
      - **数字**：直接输入固定百分比，例如输入 `20` 表示 20%。对于**在范围内**或**在范围外**，需要同时输入下限和上限。
      - **实体**：使用传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值：
        - 数字辅助元素：无需编辑自动化即可调整阈值。电池读数会与数字辅助元素的当前值进行比较。
        - 传感器：其当前读数会成为阈值，并随传感器变化自动更新。
        - 对于**在范围内**或**在范围外**，需要两个实体：一个用于下限，一个用于上限（例如两个独立的数字辅助元素）。
        - 如果没有数字辅助元素，可以选择**创建新的数字辅助元素**来创建一个。
7. 在**满足条件时通过**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
阈值类型:
  description: |
    实体必须达到的电池电量，条件才会通过。**高于**和**低于**是排他的：读数等于阈值时不会通过。**在范围内**包含两个边界：读数等于任一边界时通过。**在范围外**排除两个边界：读数等于任一边界时不会通过。选择**数字**可输入固定百分比（0–100），或选择**实体**使用传感器或数字辅助元素作为动态阈值。
满足条件时通过:
  description: |
    当以多个实体为目标时，控制结果如何组合：

    - **任意**：至少有一个目标实体满足阈值时条件通过（默认）。
    - **全部**：只有当所有目标实体都满足阈值时条件才通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `battery.is_level`。基本示例如下：

{% example %}
condition: |
  condition: battery.is_level
  target:
    entity_id: sensor.front_door_sensor_battery
  options:
    threshold:
      type: below
      value:
        number: 20
{% endexample %}

当前门传感器电池读数低于 20% 时，此条件通过。

要检查电池仍有充足电量：

{% example %}
condition: |
  condition: battery.is_level
  target:
    area_id: hallway
  options:
    threshold:
      type: above
      value:
        number: 50
    behavior: all
{% endexample %}

当走廊区域中每个使用电池的设备读数都高于 50% 时，此条件通过。

要检查电池处于健康的电量范围：

{% example %}
condition: |
  condition: battery.is_level
  target:
    entity_id:
      - sensor.front_door_sensor_battery
      - sensor.garden_camera_battery
  options:
    threshold:
      type: between
      value_min:
        number: 20
      value_max:
        number: 100
{% endexample %}

当至少有一个电池读数在 20% 到 100% 之间时，此条件通过。该范围包含两个边界。

要将数字辅助元素用作无需编辑自动化即可调整的动态阈值：

{% example %}
condition: |
  condition: battery.is_level
  target:
    entity_id: sensor.front_door_sensor_battery
  options:
    threshold:
      type: below
      value:
        entity: input_number.low_battery_alert_threshold
{% endexample %}

当前门传感器电池读数低于数字辅助元素的值时，此条件通过。

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    实体必须达到的电池电量，条件才会通过：

    - `type: above`（排他）：设置最小值。读数必须严格高于阈值才能通过。提供 `value`，其中包含 `number` 键（0–100）或 `entity` 键。
    - `type: below`（排他）：设置最大值。读数必须严格低于阈值才能通过。提供 `value`，其中包含 `number` 键（0–100）或 `entity` 键。
    - `type: between`（包含）：定义范围。读数必须处于两个边界之间，或等于其中一个边界，才能通过。提供 `value_min` 和 `value_max`，各自包含 `number` 键或 `entity` 键。
    - `type: outside`（排他）：定义范围外。读数必须超出任一边界才能通过。提供 `value_min` 和 `value_max`，各自包含 `number` 键或 `entity` 键。

    对于 `number` 键，请使用百分比值（0–100）。对于 `entity` 键，请使用 `input_number`、`number` 或 `sensor` 实体。该实体必须使用 `%` 作为单位。如果单位不同或没有单位，条件不会通过。
  required: true
  type: map
behavior:
  description: |
    当以多个实体为目标时，控制结果如何组合：

    - `any`：至少有一个目标实体满足阈值时条件通过。
    - `all`：只有当所有目标实体都满足阈值时条件才通过。
  required: false
  type: string
  default: any
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="battery level sensor" example="sensor.phone_battery" %}

{% include conditions/behavior.md %}

## 须知

- 目标传感器必须具有电池设备类别。
{% include conditions/unavailable_targets.md %}
- 电池电量以 0 到 100 的百分比表示。
- 此条件检查实体的当前电池读数。要对读数变化做出反应，请改用[电池电量已变化](/home-assistant/triggers/battery.level_changed/)或[电池电量越过阈值](/home-assistant/triggers/battery.level_crossed_threshold/)触发器。
- 当使用传感器作为动态阈值时，会在条件运行时读取其值。该阈值不会被持续跟踪；每次自动化触发时都会重新评估。
- 要概览电池{% term entities %}的状态，请打开 [**维护**仪表盘](/home-assistant/dashboards/dashboards/#dashboards-only-shown-in-the-dashboard-list-by-default)。此仪表盘可让你快速查看哪些电池需要更换。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：电池电量低时跳过每周提醒

此自动化每周发送提醒来测试烟雾探测器，但仅当每个探测器仍有超过 25% 的电量时才会发送。如果任一电池电量低，则跳过提醒，以便你先更换电池。

- **触发器**：时间：每周日 10:00
- **条件**：电池电量（高于 25%）
  - **目标**：烟雾探测器电池
  - **满足条件时通过**：全部
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a battery-aware weekly reminder" %}

{% example %}
automation: |
  alias: "Weekly smoke detector test reminder"
  triggers:
    - trigger: time
      at: "10:00:00"
  conditions:
    - condition: time
      weekday:
        - sun
    - condition: battery.is_level
      target:
        label_id: smoke_detectors
      options:
        threshold:
          type: above
          value:
            number: 25
        behavior: all
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Time to test your smoke detectors."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
