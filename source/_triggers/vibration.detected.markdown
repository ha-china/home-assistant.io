---
title: "检测到振动"
trigger: vibration.detected
domain: vibration
description: "当一个或多个振动传感器开始检测到振动时触发。"
related_triggers:
  - vibration.cleared
---

当**检测到振动**触发器在一个或多个振动传感器开始检测到振动时触发。

使用它来自动执行操作，例如在物体开始摇晃或移动时打开或关闭设备，或发送通知。例如，对敲门声、开始运行的家电，或被移动的包裹做出反应。可以为单个物体使用一个传感器，也可以使用一组传感器同时覆盖多个物体。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**检测到振动**。
5. 选择**添加目标**（参见[目标](#targets)），并选择要监视的振动传感器。您也可以选择区域、楼层、设备或标签。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制多个传感器作为目标时触发器的行为。
7. 在**至少持续**下，您可以设置传感器必须持续检测到振动多长时间后触发器才会触发。保持为零则立即触发。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Trigger when:
  description: |
    当多个振动传感器作为目标时，控制触发器何时触发：

    - **每个**（默认）：任何目标传感器开始检测到振动时都会触发。
    - **第一个**：仅在第一个传感器开始检测到振动时触发。
    - **全部**：仅在所有目标传感器都开始检测到振动后触发。
  required: false
For at least:
  description: 传感器必须持续检测到振动多长时间后触发器才会触发。默认为 `0` 小时、`00` 分钟和 `00` 秒（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `vibration.detected`。基本示例如下：

{% example %}
trigger: |
  trigger: vibration.detected
  target:
    entity_id: binary_sensor.washing_machine_vibration
  options:
    for:
      minutes: 1
{% endexample %}

这将在传感器实体 `binary_sensor.washing_machine_vibration` 开始检测到振动 1 分钟后触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当多个振动传感器作为目标时，控制触发器何时触发：

    - `each`：任何目标传感器开始检测到振动时都会触发。
    - `first`：仅在第一个传感器开始检测到振动时触发。
    - `all`：仅在所有目标传感器都开始检测到振动后触发。
  required: false
  type: string
  default: each
for:
  description: |
    传感器必须持续检测到振动多长时间后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="vibration sensor" example="binary_sensor.washing_machine_vibration" %}

{% include triggers/behavior.md %}

## 良好实践

- 振动传感器非常适合检测家电开始运行、敲门声，或物体被移动或被篡改的情况。
- 添加**至少持续**选项可避免因短暂的一次性振动而触发，例如驶过的卡车或附近关门的声音。
- 要同时覆盖多台机器或大型物体，可以将多个振动传感器作为目标，并使用**触发条件**选项来决定触发器是为每个传感器触发，还是仅在所有传感器都检测到振动时触发一次。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：夜间有人敲门时打开门廊灯

当前门的振动传感器在深夜检测到敲门时，此自动化会打开门廊灯。

- **触发器**：检测到振动
  - **目标**：前门振动传感器
- **条件**：时间（22:00:00 之后且 06:00:00 之前）
- **动作**：打开灯
  - **目标**：门廊灯

{% details "YAML example for turning on the porch light on a knock at night" %}

{% example %}
automation: |
  alias: "Porch light on a knock at night"
  triggers:
    - trigger: vibration.detected
      target:
        entity_id: binary_sensor.front_door_vibration
  conditions:
    - condition: time
      after: "22:00:00"
      before: "06:00:00"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
