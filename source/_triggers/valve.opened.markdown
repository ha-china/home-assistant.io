---
title: "阀门已打开"
trigger: valve.opened
domain: valve
description: "当一个或多个阀门打开时触发。"
related_triggers:
  - valve.closed
---

**阀门已打开**（Valve opened）触发器在阀门{% term entity %}转换为打开状态后触发。阀门实体代表家中的水阀、燃气阀或气阀。

使用它可以在阀门被打开的那一刻做出反应，无论是手动打开、按计划打开、通过{% term automation %}打开，还是通过语音命令打开。在自动化中使用此触发器可以记录灌溉活动、在主水阀意外打开时发送通知，或启动计时器以便在设定的时间后自动关闭阀门。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下，选择阀门所在的区域，例如花园或设备间。你也可以选择设备、特定实体或标签，如[目标](#targets)中所述。
5. 从该目标显示的触发器中，选择**阀门已打开**。
6. 在**触发条件**下，选择**每个**、**第一个**或**全部**，以控制针对多个阀门时触发器的行为，如[行为](#behavior-with-multiple-targets)中所述。
7. 在**至少持续**下，设置阀门必须保持打开多长时间后触发器才会触发。保持为零则立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当针对多个阀门时，控制触发器何时触发：

    - **每个**（默认）：任何一个目标阀门打开时都会触发。
    - **第一个**：仅当组中第一个阀门打开时触发。
    - **全部**：仅在所有目标阀门都打开后触发。
  required: false
For at least:
  description: 阀门必须保持打开多长时间后触发器才会触发。默认为 0（立即触发）。可用于忽略短暂、意外的打开。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `valve.opened`。一个基本示例如下：

{% example %}
trigger: |
  trigger: valve.opened
  target:
    entity_id: valve.garden_irrigation
{% endexample %}

每当 `valve.garden_irrigation` 转换为**打开**状态时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当针对多个阀门时，控制触发器何时触发：

    - `each`：任何一个目标阀门打开时都会触发。
    - `first`：仅当组中第一个阀门打开时触发。
    - `all`：仅在所有目标阀门都打开后触发。
  required: false
  type: string
  default: each
for:
  description: >
    阀门必须保持打开多长时间后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:00:30` 仅在阀门保持打开 30 秒后触发，这有助于忽略短暂或意外的打开。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 此触发器在阀门达到**打开**状态时做出反应。它不会对阀门仍在移动过程中的过渡状态**正在打开**做出反应。你可以在[阀门状态](/home-assistant/integrations/valve/#valve-states)中查看可用状态。
- 报告位置（0 到 100%）的阀门，只要其位置大于 0 即被视为打开。
- 使用**至少持续**选项可以避免因短暂或意外的打开而产生误报，例如短暂的网络故障导致阀门重新报告其状态。
- 此触发器适用于 Home Assistant 中的任何阀门实体，包括来自 MQTT、Z-Wave、Zigbee 和 ESPHome 等集成的水阀、燃气阀和气阀。
- 你可以将此触发器与计时器配合使用来节约用水。创建一个自动化，当灌溉或花园阀门打开时启动倒计时，并在设定的时长后自动关闭它。这可以防止因阀门未关闭而导致的过度浇水，这是家庭用水浪费最常见的原因之一。
- 将此触发器与水浸传感器条件结合使用，可以检测可能表明管道破裂或阀门故障的意外打开。立即捕获这些事件可以防止严重的水损失和结构损坏。
- 在自动化中将此触发器与天气集成配合使用，让浇灌植物更智能而不是更费力。如果预报有雨或土壤湿度传感器报告水分充足，条件可以完全阻止打开，这样你的花园只会在真正需要时才被浇水。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：主水阀意外打开时发送通知

一个安全自动化，当你的主水阀在计划灌溉时间之外打开时向你发出警报。这是对意外水流的实用预警。

- **触发器**：阀门已打开
  - **目标**：`valve.main_water_shutoff`
- **条件**：非
  - **条件**：时间（06:00 之后且 08:00 之前）
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for an unexpected valve open alert" %}

{% example %}
automation: |
  alias: "Alert when main water valve opens unexpectedly"
  triggers:
    - trigger: valve.opened
      target:
        entity_id: valve.main_water_shutoff
  conditions:
    - condition: not
      conditions:
        - condition: time
          after: "06:00:00"
          before: "08:00:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "⚠️ Water valve opened"
        message: "The main water shutoff valve opened outside the scheduled irrigation window."
{% endexample %}

{% enddetails %}

### 自动化：节水时限后自动关闭灌溉阀门

一个节水自动化，在灌溉阀门打开的那一刻启动倒计时，并在允许的浇水时间结束后自动关闭它。这可以防止过度浇水，并避免因阀门被意外打开或因未考虑近期降雨的计划而造成的水浪费。

- **触发器**：阀门已打开
  - **目标**：`valve.garden_irrigation`
- **条件**：数值状态（低于 5 mm）
  - **目标**：`sensor.rain_last_24h_mm`（天气或雨量传感器实体）
- **动作**：等待时间流逝（延迟：15 分钟）
- **动作**：关闭阀门
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a water-saving auto-close after irrigation opens" %}

{% example %}
automation: |
  alias: "Auto-close irrigation after water-saving limit"
  triggers:
    - trigger: valve.opened
      target:
        entity_id: valve.garden_irrigation
  conditions:
    - condition: numeric_state
      entity_id: sensor.rain_last_24h_mm
      below: 5
  actions:
    - delay: "00:15:00"
    - action: valve.close_valve
      target:
        entity_id: valve.garden_irrigation
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "💧 Irrigation closed"
        message: "Garden valve closed after 15 minutes. Water used wisely!"
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
