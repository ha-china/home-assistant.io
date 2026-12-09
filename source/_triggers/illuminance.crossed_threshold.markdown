---
title: "照度越过阈值"
trigger: illuminance.crossed_threshold
domain: illuminance
description: "当一个或多个照度值越过阈值时触发。"
related_triggers:
  - illuminance.changed
  - illuminance.detected
  - illuminance.cleared
---

**照度越过阈值**（Illuminance crossed threshold）触发器在光照读数越过您定义的区域时触发。支持的场景包括：露台传感器在太阳出来时读数升到 30,000 lx 以上、办公桌传感器在办公室变暗时读数降到 200 lx 以下，或读数脱离该范围。

使用**照度越过阈值**可以在阳光过强时自动控制窗帘、在房间过暗时打开灯光，或协调对特定光照水平作出响应的设备。越过阈值的实体必须是照度传感器。您可以使用带有照度设备类别的数字实体（number entity）作为阈值。

当您针对多个实体时，触发器的**触发时机**（Trigger when）选项控制其何时触发。

{% include triggers/ui_header.md %}

要在自动化中使用**照度越过阈值**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**（When）部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**（By target）下（参见[目标](#targets)），选择您的光照传感器所在的区域（例如办公室或露台）。您也可以选择设备、特定实体或标签。
5. 在该目标显示的触发器中，选择**照度越过阈值**。
6. 在**阈值类型**（Threshold type）下，配置读数必须进入的区域，触发器才会触发：
   - 选择**高于**（Above）或**低于**（Below）并输入一个值，在读数越过该水平时触发。
   - 选择**在范围内**（In range）并输入下限和上限，在读数从外部进入该范围时触发。
   - 选择**在范围外**（Outside range）并输入下限和上限，在读数离开该范围（越过任一边界）时触发。
   - 对于每个选项，您可以输入以 lux 为单位的固定值、选择传感器实体、选择数字实体，或选择[数字辅助元素](/home-assistant/integrations/input_number/)实体作为阈值。如果您还没有数字辅助元素，可以通过选择**创建新的数字辅助元素**来创建一个。
7. 在**触发时机**（Trigger when）下（参见[行为](#behavior-with-multiple-targets)），选择**每个**（Each）、**首个**（First）或**全部**（All），以控制针对多个实体时触发器的行为。
8. 在**至少持续**（For at least）下，设置读数必须超过阈值多长时间后触发器才触发。保持为零则立即触发。
9. 选择**保存**。

### 界面中的选项

{% options_ui %}
Threshold type:
  description: |
    控制哪些阈值越越会触发触发器：

    - **高于**（Above）（排他）：在读数越过并严格高于阈值时触发。读数等于阈值不算越过。
    - **低于**（Below）（排他）：在读数越过并严格低于阈值时触发。读数等于阈值不算越过。
    - **在范围内**（In range）（包含）：在读数越过进入该范围时触发。读数等于任一边界视为在范围内。
    - **在范围外**（Outside range）（排他）：在读数越过离开该范围时触发。读数等于任一边界仍视为在范围内。

    对于每种模式，您可以输入以 lux 为单位的固定值，或引用传感器实体、数字实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
Trigger when:
  description: |
    当针对多个实体时，控制触发器何时触发：

    - **每个**（Each）：任何目标实体每次越过阈值时都触发。
    - **首个**（First）：仅在第一次越过时触发。
    - **全部**（All）：仅在所有目标实体都越过阈值后触发。

    这对应于 YAML 中的 `behavior` 字段。默认为**每个**（Each）。
  required: false
For at least:
  description: 读数必须超过阈值多长时间后触发器才触发。有助于避免因短暂的光照波动而触发。例如，设置为 `0:05:00` 表示仅在读数超过阈值持续 5 分钟后才触发。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**照度越过阈值**表示为 `illuminance.crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: illuminance.crossed_threshold
  target:
    entity_id: sensor.office_illuminance
  options:
    threshold:
      type: below
      value:
        number: 200
{% endexample %}

只要办公室照度传感器降到 200 lx 以下，就会触发。

要在读数离开舒适的阅读范围（升到 750 lx 以上或降到 300 lx 以下）时触发：

{% example %}
trigger: |
  trigger: illuminance.crossed_threshold
  target:
    entity_id:
      - sensor.office_illuminance
      - sensor.study_illuminance
  options:
    threshold:
      type: outside
      value_min:
        number: 300
      value_max:
        number: 750
{% endexample %}

只要任一照度传感器越过阅读范围之外，就会触发。

要使用数字辅助元素作为动态阈值，无需编辑自动化即可调整：

{% example %}
trigger: |
  trigger: illuminance.crossed_threshold
  target:
    label_id: outdoor_light_sensors
  options:
    threshold:
      type: above
      value:
        entity: input_number.brightness_alert_threshold
    behavior: first
{% endexample %}

当第一个室外照度传感器越过数字辅助元素中设置的阈值时触发。

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    定义触发触发器的阈值越过的映射：

    - `type: above`（排他）：设置最小值。在读数越过并严格高于 `value` 时触发。读数等于 `value` 不算越过。`value` 可使用 `number` 键（以 lux 为单位的字面值）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: below`（排他）：设置最大值。在读数越过并严格低于 `value` 时触发。读数等于 `value` 不算越过。`value` 可使用 `number` 键（以 lux 为单位的字面值）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: between`（包含）：定义一个范围。在读数越过进入该范围时触发。读数等于任一边界视为在范围内。提供 `value_min` 和 `value_max`，各自使用 `number` 键（以 lux 为单位的字面值）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。
    - `type: outside`（排他）：定义一个范围外条件。在读数越过离开该范围时触发。读数等于任一边界仍视为在范围内。提供 `value_min` 和 `value_max`，各自使用 `number` 键（以 lux 为单位的字面值）或 `entity` 键（`input_number`、`number` 或 `sensor` 实体）。

    例如：

    ```yaml
    threshold:
      type: above
      value:
        number: 30000
    ```
  required: true
  type: map
behavior:
  description: |
    当针对多个实体时，控制触发器何时触发：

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

{% include triggers/targets.md entity_type="illuminance sensor" example="sensor.living_room_illuminance" %}

{% include triggers/behavior.md %}

## 了解更多

- 使用带有照度设备类别的传感器。
- 照度以 lux（lx）为单位。供参考：明亮的办公室约为 500 lx，间接日光为数千 lx，直射阳光可超过 100,000 lx。
- 如果您使用实体作为阈值，其实体必须使用 `lx` 作为单位。如果单位不同或没有单位，触发器不会响应。
- 数字实体支持适用于阈值，而不适用于被检查的目标。数字实体必须使用照度设备类别。
- **高于**（Above）和**低于**（Below）仅在越过的那一刻触发。一旦读数高于阈值，触发器不会再次触发，直到读数回落到阈值以下并再次越过。
- **在范围内**（`between`）在读数从边界外移动到边界内时触发。**在范围外**（`outside`）在读数从边界内移动越过任一边界时触发。
- 如果您还想对越过之间的较小波动作出反应，可将此触发器与[照度变化](/home-assistant/triggers/illuminance.changed/)配合使用。
- 使用**至少持续**来忽略短暂的光照波动，例如云层飘过或有人短暂遮挡室外传感器。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：办公室变暗时打开台灯

当办公室照度降到 200 lx 以下并保持至少一分钟时，打开台灯。

- **触发器**：照度越过阈值
  - **目标**：办公室照度传感器
  - **阈值类型**：低于 200 lx
  - **至少持续**：00:01:00
- **动作**：打开灯
  - **目标**：light.desk_lamp

{% details "YAML example for turning on a desk lamp when it gets dark" %}

{% example %}
automation: |
  alias: "Desk lamp on when office gets dark"
  triggers:
    - trigger: illuminance.crossed_threshold
      target:
        entity_id: sensor.office_illuminance
      options:
        threshold:
          type: below
          value:
            number: 200
        for: "00:01:00"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.desk_lamp
{% endexample %}

{% enddetails %}

### 自动化：烈日下关闭露台百叶窗

当露台照度升到 30,000 lx 以上并持续至少 5 分钟时关闭百叶窗，以保护露台家具。

- **触发器**：照度越过阈值
  - **目标**：露台照度传感器
  - **阈值类型**：高于 30000 lx
  - **至少持续**：00:05:00
- **动作**：关闭遮罩
  - **目标**：cover.patio_blinds

{% details "YAML example for closing patio blinds in bright sun" %}

{% example %}
automation: |
  alias: "Close patio blinds in bright sun"
  triggers:
    - trigger: illuminance.crossed_threshold
      target:
        area_id: patio
      options:
        threshold:
          type: above
          value:
            number: 30000
        for: "00:05:00"
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.patio_blinds
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
