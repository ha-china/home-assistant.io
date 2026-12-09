---
title: "加湿器已开启"
condition: humidifier.is_on
domain: humidifier
description: "测试一个或多个加湿器是否已开启。"
related_conditions:
  - humidifier.is_off
  - humidifier.is_humidifying
  - humidifier.is_drying
---

当某个加湿器 {% term entity %} 当前处于开启状态时，**加湿器已开启** 条件通过。例如，你可以仅在加湿器已准备好响应更改时调整目标湿度。

当你以多个加湿器为目标时，条件的 **条件通过如果** 选项控制检查如何合并结果。你可以要求任意一个目标加湿器已开启，或要求它们全部开启。

{% include conditions/ui_header.md %}

要在自动化中使用 **加湿器已开启**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择你想要检查的内容。在 **按目标** 下（参见 [目标](#targets)），选择加湿器所在的区域（例如卧室或客厅）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择 **加湿器已开启**。
6. 如果你以多个加湿器为目标，会出现一个额外选项：在 **条件通过如果** 下（参见 [多个目标时的行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部** 来控制检查如何合并结果。
7. 在 **至少持续** 下，设置加湿器必须已开启多长时间后条件才通过。将其保留为零即可立即通过。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Condition passes if:
  description: 仅在以多个加湿器为目标时显示。控制结果如何合并。选择 **任意** 表示至少有一个目标加湿器已开启时通过，选择 **全部** 表示仅当所有目标加湿器都已开启时才通过。默认值为 **任意**。
For at least:
  description: 加湿器必须连续开启多长时间后条件才通过。可用于确认设备在采取动作前已运行了一段有意义的时间。默认值为 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**加湿器已开启** 被称为 `humidifier.is_on`。一个基本示例如下：

{% example %}
condition: |
  condition: humidifier.is_on
  target:
    entity_id: humidifier.bedroom
{% endexample %}

当卧室加湿器当前已开启时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    仅当以多个加湿器为目标时相关。控制结果如何合并。使用 `any` 表示至少有一个目标加湿器已开启时通过，使用 `all` 表示仅当所有目标加湿器都已开启时才通过。
  required: false
  type: string
  default: any
for:
  description: >
    加湿器必须连续开启多长时间后条件才通过。可用于确认设备在采取动作前已运行了一段有意义的时间。接受 `HH:MM:SS` 格式的持续时间字符串。有关所有可接受格式的列表，请参阅 [自动化与脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

- "开启"并不意味着加湿器正在主动运行。已开启的设备在达到目标湿度后可能会空闲，直到空气变干才恢复运行。要检查是否存在活跃的加湿循环，请使用 [加湿器正在加湿](/home-assistant/conditions/humidifier.is_humidifying/)。
{% include conditions/unavailable_targets.md entities="humidifiers" %}
- 若要改为以加湿器已关闭作为自动化条件，请使用 [加湿器已关闭](/home-assistant/conditions/humidifier.is_off/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在加湿器已开启时调整目标湿度

在 22:00，为睡眠降低卧室湿度目标，但仅在加湿器已开启时执行。如果设备已关闭，则完全跳过该动作。

- **触发器**：时间：22:00
- **条件**：加湿器已开启
  - **目标**：卧室加湿器
  - **条件通过如果**：任意
- **动作**：设置加湿器目标湿度
  - **目标**：卧室加湿器
  - **湿度**：`45`%

{% details "受条件限制的湿度调整的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lower humidity at night if humidifier is on"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: humidifier.is_on
      target:
        entity_id: humidifier.bedroom
      options:
        behavior: any
  actions:
    - action: humidifier.set_humidity
      target:
        entity_id: humidifier.bedroom
      data:
        humidity: 45
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
