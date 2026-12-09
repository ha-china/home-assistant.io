---
title: "检测到有人占用"
trigger: occupancy.detected
domain: occupancy
description: "当一个或多个占用传感器开始检测到占用时触发。"
related_triggers:
  - occupancy.cleared
---

**检测到有人占用**（Occupancy detected）触发器在一个或多个占用传感器报告某个空间现在有人占用时触发。

使用它来自动执行操作，例如在房间或区域变得有人占用时打开灯光、调节空调或发送通知。对于特定房间可以使用单个传感器，对于较大的空间可以使用一组传感器。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Occupancy detected**。
5. 选择 **Add target**（参见[目标](#targets)），然后选择要监视的占用传感器。你也可以选择区域、楼层、设备或标签。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**，以控制多个传感器作为目标时触发器的行为。
7. 在 **For at least** 下，你可以设置传感器必须持续报告空间有人占用多长时间后触发器才会触发。保持为零则立即触发。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: |
    当多个占用传感器作为目标时，控制触发器何时触发：

    - **Each**（默认）：每当任何目标传感器开始报告空间有人占用时触发。
    - **First**：仅在第一个传感器开始报告空间有人占用时触发。
    - **All**：仅在所有目标传感器都报告空间有人占用后触发。
  required: false
For at least:
  description: 传感器必须持续报告空间有人占用多长时间后触发器才会触发。默认为零（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `occupancy.detected`。一个基本示例如下：

{% example %}
trigger: |
  trigger: occupancy.detected
  target:
    entity_id: binary_sensor.occupancy_living_room
  options:
    for:
      minutes: 1
{% endexample %}

这会在传感器实体 `binary_sensor.occupancy_living_room` 报告房间有人占用 1 分钟后触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当多个占用传感器作为目标时，控制触发器何时触发：

    - `each`：每当任何目标传感器开始报告空间有人占用时触发。
    - `first`：仅在第一个传感器开始报告空间有人占用时触发。
    - `all`：仅在所有目标传感器都报告空间有人占用后触发。
  required: false
  type: string
  default: each
for:
  description: |
    传感器必须持续报告空间有人占用多长时间后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="occupancy sensor" example="binary_sensor.office_occupancy" %}

{% include triggers/behavior.md %}

## 良好实践

- 占用传感器适用于人们可能静坐不动的房间，例如客厅、办公室或卧室。它们通常将运动与其他信号相结合，以便在有人在场时持续报告空间有人占用，即使没有移动。
- 添加 **For at least** 选项可以避免对短暂或意外的触发做出反应，例如有人经过门口。
- 将占用与光线传感器或时间条件结合使用，以便只在真正天黑时才打开灯光。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：晚上房间有人占用时打开客厅灯光

当客厅在日落后变得有人占用时，此自动化会打开客厅灯光。

- **触发器**：检测到有人占用
  - **目标**：客厅占用传感器
- **条件**：太阳位于地平线以下
- **动作**：打开灯光（在客厅）

{% details "YAML example for turning on living room lights when occupied after sunset" %}

{% example %}
automation: |
  alias: "Turn on living room lights when occupied after sunset"
  triggers:
    - trigger: occupancy.detected
      target:
        entity_id: binary_sensor.occupancy_living_room
  conditions:
    - condition: sun
      after: sunset
  actions:
    - action: light.turn_on
      target:
        area_id: living_room
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
