---
title: "检测到有人占用"
condition: occupancy.is_detected
domain: occupancy
description: "测试一个或多个占用传感器是否报告某个空间正被占用。"
related_conditions:
  - occupancy.is_not_detected
---

当有一个或多个占用传感器报告某个空间正被占用时，**检测到有人占用**条件通过。在自动化中使用它，可以只在房间或区域当前有人使用时运行动作，例如只在有人时调节温控。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **检测到有人占用**。
5. 在 **目标** 下（参见[目标](#targets)），选择一个或多个占用实体、设备、一个区域、一个楼层或一个标签。
6. 如果你选择了多个目标，在 **条件通过条件** 下，选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，你可以设置一个或多个传感器必须持续报告该空间被占用多长时间，条件才通过。保持为零，则空间一被占用条件即通过。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个占用传感器时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标传感器报告空间被占用即通过，或选择 **全部** 表示只有所有传感器都报告空间被占用才通过。
For at least:
  description: 一个或多个传感器必须持续报告空间被占用多长时间，条件才通过。默认为零（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `occupancy.is_detected`。一个基本示例如下：

{% example %}
condition: |
  condition: occupancy.is_detected
  target:
    entity_id: binary_sensor.occupancy_living_room
  options:
    for: "00:05:00"
{% endexample %}

当实体 `binary_sensor.occupancy_living_room` 已持续报告房间被占用 5 分钟时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个占用传感器时，控制结果的组合方式。接受 `any` 或 `all`。
  required: false
  type: string
  default: any
for:
  description: >
    一个或多个占用传感器必须持续报告空间被占用多长时间，条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="occupancy sensor" example="binary_sensor.office_occupancy" %}

{% include conditions/behavior.md %}

## 了解更多

- 占用传感器适用于人们可能静坐不动的房间，例如客厅、办公室或卧室。它们通常将运动与其他信号相结合，以便在有人在场时持续报告空间被占用。
- 使用 **至少持续** 可以避免对短暂或意外的触发做出反应，例如有人经过门口。
- 将 **全部** 行为与多个传感器结合使用，以确认整个较大空间都被占用。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：晚上客厅有人时保持温暖

在晚上，如果客厅当前有人，此自动化会将客厅温控器设置为舒适的温度。

- **触发器**：时间（19:00）
- **条件**：检测到有人占用
  - **目标**：客厅占用传感器
- **动作**：设置温控器目标温度
  - **目标**：客厅温控器
  - **目标温度**：`21`°C

{% details "YAML example for warming the living room in the evening if occupied" %}

{% example %}
automation: |
  alias: "Warm the living room in the evening if occupied"
  triggers:
    - trigger: time
      at: "19:00:00"
  conditions:
    - condition: occupancy.is_detected
      target:
        entity_id: binary_sensor.occupancy_living_room
  actions:
    - action: climate.set_temperature
      target:
        entity_id: climate.living_room
      data:
        temperature: 21
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
