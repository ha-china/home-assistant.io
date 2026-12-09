---
title: "运动解除"
trigger: motion.cleared
domain: motion
description: "当一个或多个运动传感器停止检测到运动时触发。"
related_triggers:
  - motion.detected
---

当**运动解除**触发器在一个或多个运动传感器停止检测到运动时触发。

使用它可以根据家中某个区域的不活动状态来自动执行操作，例如打开或关闭设备，或发送通知。可以使用单个传感器检测特定位置的运动，使用一组传感器覆盖较大的区域。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**运动解除**。
5. 选择**添加目标**（参见[目标](#targets)），并选择要监视的运动传感器。你也可以选择区域、楼层、设备或标签。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制多个传感器作为目标时触发器的行为。
7. 在**至少持续**下，你可以设置传感器必须保持未检测到运动多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当多个运动传感器作为目标时，控制触发器何时触发：

    - **每个**（默认）：任何目标传感器停止检测到运动时都会触发。
    - **第一个**：仅在第一个传感器停止检测到运动时触发。
    - **全部**：仅在所有目标传感器都停止检测到运动后触发。
  required: false
For at least:
  description: 传感器必须保持未检测到运动多长时间后触发器才触发。默认为 `0` 小时、`00` 分钟和 `00` 秒（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `motion.cleared`。一个基本示例如下：

{% example %}
trigger: |
  trigger: motion.cleared
  target:
    entity_id: binary_sensor.movement_backyard
  options:
    for:
      hours: 1
      minutes: 5
      seconds: 2
{% endexample %}

这将在传感器实体 `binary_sensor.movement_backyard` 停止检测到运动 1 小时 5 分钟 2 秒后触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当多个运动传感器作为目标时，控制触发器何时触发：

    - `each`：任何目标传感器停止检测到运动时都会触发。
    - `first`：仅在第一个传感器停止检测到运动时触发。
    - `all`：仅在所有目标传感器都停止检测到运动后触发。
  required: false
  type: string
  default: each
for:
  description: |
    传感器必须保持未检测到运动多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

<!-- Keep the "include" below if your integration supports targets -->
{% include triggers/targets.md entity_type="motion sensor" example="binary_sensor.hallway_motion" %}

{% include triggers/behavior.md %}

## 背景知识

- 在过道区域（如走廊或入口）或非常具体的位置（如办公桌）使用单个传感器进行运动检测。
- 在自动化中添加**至少持续**选项，以避免在有人仍在房间内时过快关闭设备。
- 要在较大区域内实现可靠的运动检测，可以使用分组的运动传感器和 [input boolean](/home-assistant/integrations/input_boolean/) 辅助元素。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：办公室 15 分钟无运动时关闭 HVAC

当办公室 15 分钟内未检测到任何移动时，此自动化会关闭办公室的 HVAC（供暖、通风与空调）实体。

- **触发器**：运动解除
  - **目标**：办公室运动传感器（按标签）
- **动作**：设置恒温器 HVAC 模式
  - **HVAC 模式**：关闭

{% details "YAML example for turning off office HVAC after inactivity" %}

{% example %}
automation: |
  alias: "Turn off office HVAC after inactivity"
  triggers:
    - trigger: motion.cleared
      target:
        label_id: motion_sensors_office
      options:
        for:
          minutes: 15
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.hvac_office
      data:
        hvac_mode: "off"
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
