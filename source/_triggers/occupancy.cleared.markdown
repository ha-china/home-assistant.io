---
title: "占用检测已清除"
trigger: occupancy.cleared
domain: occupancy
description: "当一个或多个占用传感器停止检测到占用时触发。"
related_triggers:
  - occupancy.detected
---

当**占用检测已清除**触发器在一个或多个占用传感器报告某个空间不再被占用时触发。

使用它来自动执行操作，例如在房间或区域变空时关闭灯光、调低供暖或运行清理例程。对于特定房间可以使用单个传感器，对于较大的空间可以使用一组传感器。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**占用检测已清除**。
5. 选择**添加目标**（参见[目标](#targets)），并选择要监视的占用传感器。你也可以选择区域、楼层、设备或标签。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制多个传感器作为目标时触发器的行为。
7. 在**至少持续**下，你可以设置传感器必须持续报告空间为空多久后触发器才会触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当多个占用传感器作为目标时，控制触发器何时触发：

    - **每个**（默认）：每当任何目标传感器停止报告空间被占用时触发。
    - **第一个**：仅在第一个传感器停止报告空间被占用时触发。
    - **全部**：仅在所有目标传感器都报告空间不再被占用后触发。
  required: false
For at least:
  description: 传感器必须持续报告空间不再被占用多久后触发器才会触发。默认为零（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `occupancy.cleared`。一个基本示例如下：

{% example %}
trigger: |
  trigger: occupancy.cleared
  target:
    entity_id: binary_sensor.occupancy_office
  options:
    for:
      minutes: 15
{% endexample %}

这将在传感器实体 `binary_sensor.occupancy_office` 报告办公室不再被占用 15 分钟后触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当多个占用传感器作为目标时，控制触发器何时触发：

    - `each`：每当任何目标传感器停止报告空间被占用时触发。
    - `first`：仅在第一个传感器停止报告空间被占用时触发。
    - `all`：仅在所有目标传感器都报告空间不再被占用后触发。
  required: false
  type: string
  default: each
for:
  description: |
    传感器必须持续报告空间不再被占用多久后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="occupancy sensor" example="binary_sensor.office_occupancy" %}

{% include triggers/behavior.md %}

## 背景知识

- 使用**至少持续**选项可以避免在房间短暂显示为空时（例如短暂休息期间）过快关闭设备。
- 对于较大的空间，可以组合多个占用传感器并选择**全部**，这样触发器只会在整个空间都变空后才触发。
- 将此触发器与条件（例如一天中的时间）配合使用，以避免在有人睡觉或预计仍在房间内时运行自动化。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：办公室无人时关闭办公室灯光和 HVAC

当办公室占用传感器报告房间已空 15 分钟时，此自动化会关闭办公室灯光和 HVAC。

- **触发器**：占用检测已清除
  - **目标**：办公室占用传感器
  - **至少持续**：00:15:00
- **动作**：关闭灯光（办公室内）
- **动作**：设置恒温器 HVAC 模式
  - **HVAC 模式**：关闭

{% details "YAML example for turning off the office when empty" %}

{% example %}
automation: |
  alias: "Turn off office lights and HVAC when empty"
  triggers:
    - trigger: occupancy.cleared
      target:
        entity_id: binary_sensor.occupancy_office
      options:
        for:
          minutes: 15
  actions:
    - action: light.turn_off
      target:
        area_id: office
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.hvac_office
      data:
        hvac_mode: "off"
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
