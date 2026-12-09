---
title: "加湿器正在干燥"
condition: humidifier.is_drying
domain: humidifier
description: "测试一个或多个加湿器是否正在干燥。"
related_conditions:
  - humidifier.is_on
  - humidifier.is_humidifying
  - humidifier.is_mode
---

当加湿器{% term entity %}正在主动从空气中去除水分时，**加湿器正在干燥**条件通过。这通常适用于除湿机以及设置为除湿模式的设备。就像加湿器在达到目标后会闲置一样，除湿机在空气足够干燥时会暂停，并在湿度再次上升时恢复运行。使用**加湿器正在干燥**来确认设备处于主动干燥循环中，而不仅仅是已通电。

当你将多个加湿器作为目标时，条件的**条件通过依据**选项控制检查如何组合结果。你可以要求任意一个目标设备正在主动干燥，或要求所有目标设备都正在主动干燥。

{% include conditions/ui_header.md %}

要在自动化中使用**加湿器正在干燥**：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 选择你要检查的内容。在**按目标**下（参见[目标](#targets)），选择除湿机所在的区域（例如地下室或浴室）。你也可以选择设备、特定实体或标签。
5. 从该目标显示的条件中，选择**加湿器正在干燥**。
6. 在**条件通过依据**下（参见[行为](#behavior-with-multiple-targets)），选择**任意**或**全部**，以控制当以多个设备为目标时检查的行为方式。
7. 在**至少持续**下，设置加湿器必须已持续主动干燥多长时间后条件才通过。将其保留为零即可立即通过。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当以多个加湿器为目标时，控制结果如何组合。选择**任意**可在至少一个目标设备正在主动干燥时通过，或选择**全部**仅在每个目标设备都正在主动干燥时通过。默认是**任意**。
For at least:
  description: 加湿器必须持续干燥多长时间后条件才通过。默认是 `0`（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，**加湿器正在干燥**被称为 `humidifier.is_drying`。一个基本示例如下：

{% example %}
condition: |
  condition: humidifier.is_drying
  target:
    entity_id: humidifier.basement
{% endexample %}

当地下室除湿机正在主动从空气中去除水分时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当以多个加湿器为目标时，控制结果如何组合。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    加湿器必须持续干燥多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化与脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 须知

- 除湿机可能已开启但并未在干燥，如果它已达到目标湿度并正在闲置。如果你只关心设备是否通电，请使用[加湿器已开启](/home-assistant/conditions/humidifier.is_on/)。
{% include conditions/unavailable_targets.md entities="humidifiers" %}
- 此条件适用于处于干燥循环中的设备。对于正在主动增加水分的加湿器，请改用[加湿器正在加湿](/home-assistant/conditions/humidifier.is_humidifying/)。
{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在除湿机运行时打开窗户通风口

当地下室除湿机正在主动去除水分时，打开地下室通风口以帮助空气流通。这样可在主动干燥循环期间保持通风口开启，并避免在除湿机闲置时进行不必要的运行。

- **触发器**：时间模式：每 5 分钟
- **条件**：加湿器正在干燥
  - **目标**：地下室除湿机
  - **条件通过依据**：任意
- **动作**：打开窗帘

{% details "在除湿机运行时打开通风口的 YAML 示例" %}

{% example %}
automation: |
  alias: "Open vent while dehumidifier is active"
  triggers:
    - trigger: time_pattern
      minutes: "/5"
  conditions:
    - condition: humidifier.is_drying
      target:
        entity_id: humidifier.basement
      options:
        behavior: any
  actions:
    - action: cover.open_cover
      target:
        entity_id: cover.basement_vent
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
