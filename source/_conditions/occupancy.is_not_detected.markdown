---
title: "未检测到占用"
condition: occupancy.is_not_detected
domain: occupancy
description: "测试一个或多个占用传感器是否报告空间未被占用。"
related_conditions:
  - occupancy.is_detected
---

当**未检测到占用**条件在一个或多个占用传感器报告空间未被占用时通过。在自动化中使用它，以便仅在房间或区域为空时运行动作，例如关闭设备或启动清理例程。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**未检测到占用**。
5. 在**目标**下（参见[目标](#targets)），选择一个或多个占用实体、设备、一个区域、一个楼层或一个标签。
6. 如果选择了多个目标，在**条件通过条件**下，选择**任意**或**全部**。
7. 在**至少持续**下，你可以设置一个或多个传感器必须持续报告空间未被占用多长时间后条件才通过。保持为零，则空间一变空条件即通过。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个占用传感器时，控制结果的组合方式。选择**任意**表示只要至少一个目标传感器报告空间未被占用即通过，或选择**全部**表示只有当所有传感器都报告空间未被占用时才通过。
For at least:
  description: 一个或多个传感器必须持续报告空间未被占用多长时间后条件才通过。默认为零（立即通过）。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `occupancy.is_not_detected`。一个基本示例如下：

{% example %}
condition: |
  condition: occupancy.is_not_detected
  target:
    entity_id: binary_sensor.occupancy_office
  options:
    for: "00:30:00"
{% endexample %}

当传感器 `binary_sensor.occupancy_office` 持续报告办公室未被占用 30 分钟后，此条件通过。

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
    一个或多个占用传感器必须持续报告空间未被占用多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md entity_type="occupancy sensor" example="binary_sensor.office_occupancy" %}

{% include conditions/behavior.md %}

## 须知

- 使用**至少持续**确保房间确实已空置后再运行动作，这样短暂的离开不会触发自动化。
- 对于较大的空间，将多个占用传感器与**全部**行为结合使用，以确认整个空间为空。
- 与时间条件配合使用，避免在夜间运行清理动作，因为夜间占用传感器可能会在人们睡觉时将房间报告为空。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：无人时暂停游戏室音箱

当游戏室已空置 10 分钟时，此自动化会暂停游戏室音箱。

- **触发器**：时间模式（每 5 分钟）
- **条件**：未检测到占用
  - **目标**：游戏室占用传感器
  - **至少持续**：00:10:00
- **动作**：暂停媒体
  - **目标**：游戏室音箱

{% details "YAML example for pausing the playroom speaker when empty" %}

{% example %}
automation: |
  alias: "Pause playroom speaker when empty"
  triggers:
    - trigger: time_pattern
      minutes: "/5"
  conditions:
    - condition: occupancy.is_not_detected
      target:
        entity_id: binary_sensor.occupancy_playroom
      options:
        for: "00:10:00"
  actions:
    - action: media_player.media_pause
      target:
        entity_id: media_player.playroom_speaker
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
