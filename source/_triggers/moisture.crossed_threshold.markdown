---
title: "湿度含量越过阈值"
trigger: moisture.crossed_threshold
domain: moisture
description: "当一个或多个湿度含量值越过阈值时触发。"
related_triggers:
  - moisture.changed
  - moisture.detected
  - moisture.cleared
---

**湿度含量越过阈值**（Moisture content crossed threshold）触发器在湿度读数越过您定义的区域时触发。土壤传感器低于"该浇水了"的水平、浇水后传感器进入健康范围、或读数脱离该范围，这些情况都受支持。

使用**湿度含量越过阈值**来自动化浇水、在植物或材料偏离目标范围时提醒您，或协调响应特定湿度水平的设备。

{% include triggers/ui_header.md %}

要在自动化中使用**湿度含量越过阈值**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择湿度传感器（例如土壤湿度探头）。您也可以选择区域、设备或标签。
5. 在该目标显示的触发器中，选择**湿度含量越过阈值**。
6. 在**阈值类型**下，配置读数必须越过的区域才能触发触发器：
   - 选择**高于**或**低于**并输入一个值，在读数越过该水平时触发。
   - 选择**在范围内**并输入下限和上限，在读数从外部进入该范围时触发。
   - 选择**在范围外**并输入下限和上限，在读数离开该范围（越过任一边界）时触发。
   - 对于每个选项，您可以输入固定百分比（0–100%）、选择一个传感器实体，或选择一个[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。
     - 如果您没有数字辅助元素，可以通过选择**创建新的数字辅助元素**来创建一个。
7. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制多个实体被指定为目标时触发器的行为。
8. 在**至少持续**下，设置读数必须超过阈值多长时间后触发器才触发。保持为零则立即触发。
9. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Threshold type:
  description: |
    控制哪些阈值越过会触发触发器：

    - **高于**（不含边界）：当读数越过到严格高于阈值时触发。读数等于阈值不算越过。
    - **低于**（不含边界）：当读数越过到严格低于阈值时触发。读数等于阈值不算越过。
    - **在范围内**（含边界）：当读数越过进入该范围时触发。读数等于任一边界都视为在范围内。
    - **在范围外**（不含边界）：当读数越过离开该范围时触发。读数等于任一边界仍视为在范围内。

    对于每种模式，您可以输入固定百分比（0–100%），或引用一个传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
Trigger when:
  description: |
    当多个实体被指定为目标时，控制触发器何时触发：

    - **每个**：任何目标实体每次越过阈值时都触发。
    - **第一个**：仅在第一次越过时触发。
    - **全部**：仅在所有目标实体都越过阈值后触发。

    这对应于 YAML 中的 `behavior` 字段。默认为**每个**。
  required: false
For at least:
  description: 读数必须超过阈值多长时间后触发器才触发。有助于避免因短暂波动而触发。例如，设置为 `00:05:00` 表示仅在读数超过阈值持续 5 分钟后才触发。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**湿度含量越过阈值**被称为 `moisture.crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: moisture.crossed_threshold
  target:
    entity_id: sensor.tomato_soil_moisture
  options:
    threshold:
      type: below
      value:
        number: 30
{% endexample %}

当番茄土壤湿度传感器越过低于 30% 时触发。

要在读数进入健康范围时触发：

{% example %}
trigger: |
  trigger: moisture.crossed_threshold
  target:
    entity_id:
      - sensor.tomato_soil_moisture
      - sensor.basil_soil_moisture
  options:
    threshold:
      type: between
      value_min:
        number: 40
      value_max:
        number: 70
    behavior: each
{% endexample %}

要使用数字辅助元素作为动态阈值（无需编辑自动化即可调整）：

{% example %}
trigger: |
  trigger: moisture.crossed_threshold
  target:
    label_id: plant_sensors
  options:
    threshold:
      type: below
      value:
        entity: input_number.plant_dry_threshold
    behavior: first
{% endexample %}

当带有 `plant_sensors` 标签的第一个植物传感器越过低于数字辅助元素中设置的阈值时触发。

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    定义触发触发器的阈值越过的映射：

    - `type: above`（不含边界）：设置一个最小值。当读数越过到严格高于 `value` 时触发。读数等于 `value` 不算越过。为 `value` 提供 `number` 键（字面百分比 0–100）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: below`（不含边界）：设置一个最大值。当读数越过到严格低于 `value` 时触发。读数等于 `value` 不算越过。为 `value` 提供 `number` 键（字面百分比 0–100）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: between`（含边界）：定义一个范围。当读数越过进入该范围时触发。读数等于任一边界都视为在范围内。提供 `value_min` 和 `value_max`，每个都使用 `number` 键（字面百分比 0–100）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: outside`（不含边界）：定义一个范围外区域。当读数越过离开该范围时触发。读数等于任一边界仍视为在范围内。提供 `value_min` 和 `value_max`，每个都使用 `number` 键（字面百分比 0–100）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
  required: true
  type: map
behavior:
  description: |
    当多个实体被指定为目标时，控制触发器何时触发：

    - `each`（默认）：任何目标实体每次越过阈值时都触发。
    - `first`：仅在第一次越过阈值时触发。
    - `all`：仅在所有目标实体都越过阈值后触发。
  required: false
  type: string
  default: each
for:
  description: |
    读数必须超过阈值多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示仅在读数超过阈值持续 5 分钟后才触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="moisture sensor" example="sensor.plant_moisture" %}

{% include triggers/behavior.md %}

## 良好须知

- 此触发器适用于具有**湿度**（moisture）设备类别的传感器，例如土壤湿度探头。对于干湿泄漏传感器，请改用[检测到湿度](/home-assistant/triggers/moisture.detected/)或[湿度消除](/home-assistant/triggers/moisture.cleared/)。
- 如果您使用实体作为阈值，其实体必须使用 `%` 作为单位。如果单位不同或没有单位，触发器不会响应。
- 每个方向上的越过只触发一次。读数必须离开该区域并再次返回后才能再次触发。
- 要对每次变化都做出响应而不仅是在越过时，请使用[湿度含量变化](/home-assistant/triggers/moisture.changed/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当土壤湿度下降时提醒您给植物浇水

当植物的土壤湿度越过低于 30% 并保持 30 分钟时，发送提醒通知。

- **触发器**：湿度含量越过阈值
  - **目标**：番茄土壤湿度传感器
  - **阈值类型**：低于 30%
  - **至少持续**：00:30:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a watering reminder" %}

{% example %}
automation: |
  alias: "Remind to water the tomatoes"
  triggers:
    - trigger: moisture.crossed_threshold
      target:
        entity_id: sensor.tomato_soil_moisture
      options:
        threshold:
          type: below
          value:
            number: 30
        for: "00:30:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The tomatoes need watering."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
