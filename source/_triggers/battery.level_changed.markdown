---
title: "电池电量变化"
trigger: battery.level_changed
domain: battery
description: "当一个或多个电池的电量发生变化时触发。"
related_triggers:
  - battery.level_crossed_threshold
---

**电池电量变化**触发器在电池电量读数发生变化后触发。电池电量会随着设备的使用逐渐耗尽，在插入电源时充电，或在传感器报告新读数时短暂跳变。使用阈值类型来筛选哪些变化对你的自动化有意义。

阈值类型控制新读数必须落在什么范围内触发器才会触发。你可以要求新值高于某个电量、低于某个电量、在某个范围内，或在某个范围之外。你也可以选择**任何变化**，在任何变化时都触发。

使用**电池电量变化**可以在设备电量开始不足时收到通知、记录电池随时间的耗电情况，或触发更换常用传感器电池的提醒。

{% include triggers/ui_header.md %}

要在自动化中使用**电池电量变化**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择你的电池供电设备所在的区域（例如走廊或花园）。你也可以选择设备、特定实体或标签。当你以多个实体为目标（通过区域、标签或多个实体选择）时，其中任何一个发生变化都会触发。
5. 从该目标显示的触发器中，选择**电池电量变化**。
6. 在**阈值类型**下，配置哪种变化会触发触发器：
   - 选择**任何变化**，无论方向或新值如何，任何变化都会触发。
   - 选择**高于**或**低于**并输入一个值，仅当新读数高于或低于该值时触发。
   - 选择**在范围内**并输入下限和上限，仅当新读数落在该范围内时触发。
   - 选择**在范围外**并输入下限和上限，仅当新读数在该范围之外时触发。
   - 对于每个选项，你可以输入固定的百分比（0–100%）、选择一个传感器实体，或一个[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果你还没有数字辅助元素，可以通过选择**创建新的数字辅助元素**来创建一个。
7. 选择**保存**。

### 界面中的选项

{% options_ui %}
Threshold type:
  description: |
    控制哪些变化会触发触发器：

    - **任何变化**：任何变化都会触发，无论方向或新值如何。
    - **高于**或**低于**（不含边界）：仅当新读数严格高于或低于阈值时触发。读数等于阈值时不触发。
    - **在范围内**（含边界）：当新读数介于两个边界之间时触发。读数等于任一边界时也会触发。
    - **在范围外**（不含边界）：当新读数低于下限或高于上限时触发。读数等于任一边界时不触发。

    对于每种模式，你可以输入固定的百分比（0–100%）、引用一个传感器实体，或一个[数字辅助元素](/home-assistant/integrations/input_number/)实体。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**电池电量变化**表示为 `battery.level_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: battery.level_changed
  target:
    entity_id: sensor.front_door_sensor_battery
  options:
    threshold:
      type: below
      value:
        number: 20
{% endexample %}

当前门传感器电池电量变化到低于 20% 的值时，触发器就会做出反应。

要仅在充电后新读数落在健康电量范围内时触发：

{% example %}
trigger: |
  trigger: battery.level_changed
  target:
    entity_id:
      - sensor.front_door_sensor_battery
      - sensor.garden_camera_battery
  options:
    threshold:
      type: between
      value_min:
        number: 80
      value_max:
        number: 100
{% endexample %}

只要任一设备充电回到 80% 到 100% 的范围内，就会触发。该范围包含两个边界，因此读数为 80% 或 100% 时也会触发。

要使用数字辅助元素作为可动态调整的阈值而无需编辑自动化：

{% example %}
trigger: |
  trigger: battery.level_changed
  target:
    entity_id: sensor.front_door_sensor_battery
  options:
    threshold:
      type: below
      value:
        entity: input_number.low_battery_alert_threshold
{% endexample %}

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    一个映射，定义哪种变化会触发触发器：

    - `type: any`：任何变化都会触发（无需其他键）。
    - `type: above` 或 `type: below`（不含边界）：当读数严格高于或低于 `value` 时触发。读数等于 `value` 时不触发。`value` 需提供 `number` 键（字面百分比）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: between`（含边界）：当读数介于 `value_min` 和 `value_max` 之间时触发。读数等于任一边界时也会触发。
    - `type: outside`（不含边界）：当读数低于 `value_min` 或高于 `value_max` 时触发。读数等于任一边界时不触发。

    对于 `type: between` 和 `type: outside`，需提供 `value_min` 和 `value_max`，每个都带 `number` 键（字面百分比）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  required: true
  type: map
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="battery level sensor" example="sensor.phone_battery" %}

## 须知

- 使用带有电池设备类别的传感器。
- 如果使用实体作为阈值，其实体单位必须是 `%`。如果单位不同或没有单位，触发器不会做出反应。
- 阈值类型只检查新值，而不检查变化的方向。使用**高于**时，只要新值高于阈值，无论数值是上升还是下降，触发器都会做出反应。例如，使用**高于** 50% 时，从 80% 变化到 70% 也会使触发器做出反应。**低于**、**在范围内**和**在范围外**的工作方式相同。
- 使用**任何变化**可在每次读数更新时触发，无论方向或新值落在何处。
- 要仅在电池电量首次越过特定值时做出反应，请改用[电池电量越过阈值](/home-assistant/triggers/battery.level_crossed_threshold/)。
- 将此触发器与电池电量条件配合使用，以在继续自动化之前验证读数是否满足阈值。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：门传感器电量不足时通知

门传感器通常安装在角落里，很少受到关注，直到它们停止响应。此自动化在前门传感器电池电量低于 25% 时发送通知，以便你可以在其失效前更换电池。

- **触发器**：电池电量变化
  - **目标**：前门传感器电池实体
  - **阈值类型**：低于 25%
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a low battery notification" %}

{% example %}
automation: |
  alias: "Notify when front door sensor battery is low"
  triggers:
    - trigger: battery.level_changed
      target:
        entity_id: sensor.front_door_sensor_battery
      options:
        threshold:
          type: below
          value:
            number: 25
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Front door sensor battery is below 25%. Time to replace it."
{% endexample %}

{% enddetails %}
