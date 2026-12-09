---
title: "振动清除"
trigger: vibration.cleared
domain: vibration
description: "当一个或多个振动传感器停止检测到振动时触发。"
related_triggers:
  - vibration.detected
---

当**振动清除**（Vibration cleared）触发器在一个或多个振动传感器停止检测到振动时触发。

使用它可以在某物停止晃动或移动时自动执行动作，例如在洗衣机完成洗涤程序时发送通知，或当正在运行的电器安静下来时收到提醒。可以为单个对象使用一个传感器，也可以使用一组传感器同时覆盖多个对象。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**（When）部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**振动清除**。
5. 选择**添加目标**（参见[目标](#targets)），然后选择要监视的振动传感器。你也可以选择区域、楼层、设备或标签。
6. 在**触发条件**（Trigger when）下（参见[行为](#behavior-with-multiple-targets)），选择**每个**（Each）、**首个**（First）或**全部**（All），以控制多个传感器作为目标时触发器的行为。
7. 在**至少持续**（For at least）下，你可以设置传感器必须保持未检测到振动多长时间后触发器才触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当多个振动传感器作为目标时，控制触发器何时触发：

    - **每个**（Each）（默认）：任何目标传感器停止检测到振动时都会触发。
    - **首个**（First）：仅在第一个传感器停止检测到振动时触发。
    - **全部**（All）：仅在所有目标传感器都停止检测到振动后触发。
  required: false
For at least:
  description: 传感器必须保持未检测到振动多长时间后触发器才触发。默认为 `0` 小时、`00` 分钟和 `00` 秒（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `vibration.cleared`。基本示例如下：

{% example %}
trigger: |
  trigger: vibration.cleared
  target:
    entity_id: binary_sensor.washing_machine_vibration
  options:
    for:
      minutes: 5
{% endexample %}

这会在传感器实体 `binary_sensor.washing_machine_vibration` 停止检测到振动 5 分钟后触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当多个振动传感器作为目标时，控制触发器何时触发：

    - `each`：任何目标传感器停止检测到振动时都会触发。
    - `first`：仅在第一个传感器停止检测到振动时触发。
    - `all`：仅在所有目标传感器都停止检测到振动后触发。
  required: false
  type: string
  default: each
for:
  description: |
    传感器必须保持未检测到振动多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="vibration sensor" example="binary_sensor.washing_machine_vibration" %}

{% include triggers/behavior.md %}

## 背景知识

- 洗衣机或烘干机在洗涤程序的各个阶段之间常常会暂停。将**至少持续**设置为几分钟，以避免在这些暂停期间收到错误的"已完成"通知。
- 将此触发器与[振动检测](/home-assistant/triggers/vibration.detected/)配合使用，可以同时跟踪机器何时开始和何时停止。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：洗衣机完成时发送通知

当洗衣机的振动传感器连续 5 分钟未检测到振动时，此自动化会发送一条通知，告知洗衣已完成。

- **触发器**：振动清除
  - **目标**：洗衣机振动传感器
  - **至少持续**：00:05:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a laundry-done notification" %}

{% example %}
automation: |
  alias: "Notify when the washing machine finishes"
  triggers:
    - trigger: vibration.cleared
      target:
        entity_id: binary_sensor.washing_machine_vibration
      options:
        for:
          minutes: 5
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The washing machine has finished. Time to hang the laundry.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
