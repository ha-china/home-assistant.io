---
title: "加湿器模式已更改"
trigger: humidifier.mode_changed
domain: humidifier
description: "当一个或多个加湿器的模式发生更改时触发。"
related_triggers:
  - humidifier.turned_on
  - humidifier.turned_off
---

**加湿器模式已更改**触发器在加湿器{% term entity %}的运行模式发生更改后触发。模式因设备而异，通常包括**Normal**（正常）、**Eco**（节能）、**Sleep**（睡眠）、**Auto**（自动）或**Baby**（婴儿）等选项，但具体可用的模式取决于您的设备。使用**加湿器模式已更改**可以在模式更改时做出响应，例如当其中一个加湿器切换到**Eco**模式时，自动降低所有加湿器的目标湿度，让整个家通过一次模式更改保持同步。

您可以选择一个或多个模式，当加湿器切换到其中之一时，触发器就会响应。

{% include triggers/ui_header.md %}

要在自动化中使用**加湿器模式已更改**，请按照以下步骤操作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择您要监控的对象。在**按目标**下（参见[目标](#targets)），选择您的加湿器所在的区域（例如卧室或客厅）。您也可以选择设备、特定实体或标签。
5. 从该目标显示的触发器中，选择**加湿器模式已更改**。
6. 在**模式**下，选择您要监控的一个或多个模式。
7. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制当目标为多个加湿器时触发器的行为。
8. 在**至少持续**下，设置加湿器必须在新模式下保持多长时间后触发器才会触发。保持为零则立即触发。
9. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Mode:
  description: 加湿器必须切换到的模式，触发器才会触发。典型模式包括**Normal**（正常）、**Eco**（节能）、**Away**（离家）、**Boost**（强力）、**Comfort**（舒适）、**Home**（在家）、**Sleep**（睡眠）、**Auto**（自动）和**Baby**（婴儿），但具体可用的模式取决于您的设备。
  required: true
Trigger when:
  description: |
    当目标为多个加湿器时，控制触发器何时触发：

    - **每个**（默认）：任何目标加湿器更改模式时都会触发。
    - **第一个**：仅在第一次模式更改时触发。
    - **全部**：仅在所有目标加湿器都更改模式后触发。
  required: false
For at least:
  description: 加湿器必须在新模式下保持多长时间后触发器才会触发。可用于忽略某些设备在启动期间循环经历的短暂过渡模式。如果您设置几秒钟的短延迟，可以防止自动化因那一瞬间的波动而触发。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**加湿器模式已更改**表示为 `humidifier.mode_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: humidifier.mode_changed
  target:
    entity_id: humidifier.bedroom
  options:
    mode: "sleep"
{% endexample %}

当卧室加湿器切换到**Sleep**（睡眠）模式时，此配置会做出响应。

### YAML 中的选项

{% options_yaml %}
mode:
  description: >
    加湿器必须切换到的模式，触发器才会触发。接受单个模式字符串或模式列表。典型模式包括 `normal`、`eco`、`away`、`boost`、`comfort`、`home`、`sleep`、`auto` 和 `baby`，但具体可用的模式取决于您的设备。
  required: true
  type: string
behavior:
  description: |
    当目标为多个加湿器时，控制触发器何时触发：

    - `each`（默认）：任何目标加湿器更改模式时都会触发。
    - `first`：仅在第一次模式更改时触发。
    - `all`：仅在所有目标加湿器都更改模式后触发。
  required: false
  type: string
  default: each
for:
  description: |
    加湿器必须在新模式下保持多长时间后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:00:10` 表示仅在加湿器在新模式下保持 10 秒后才触发，这有助于忽略某些设备在启动期间循环经历的短暂过渡模式。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 值得了解

- 目标加湿器实体必须支持您要使用的模式。
- 可用的模式完全取决于设备。请查看您的加湿器文档或 Home Assistant 实体的属性，以了解支持哪些模式。
- 触发器仅在加湿器更改为所选模式之一时响应，而不是在它从所选模式更改为未选模式时响应。当加湿器在两个所选模式之间切换时，它也不会响应。
- 要在条件步骤中检查加湿器当前是否处于特定模式，请使用**加湿器处于模式**条件。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当加湿器进入睡眠模式时设置场景

当卧室加湿器切换到睡眠模式时，调暗灯光并激活夜间场景，让房间营造出适合休息的氛围。

- **触发器**：加湿器模式已更改
  - **目标**：卧室加湿器
  - **模式**：sleep
  - **触发条件**：每个
- **动作**：激活场景
  - **目标**：卧室夜间场景

{% details "睡眠模式场景的 YAML 示例" %}

{% example %}
automation: |
  alias: "Activate night scene on sleep mode"
  triggers:
    - trigger: humidifier.mode_changed
      target:
        entity_id: humidifier.bedroom
      options:
        mode: "sleep"
        behavior: each
  actions:
    - action: scene.turn_on
      target:
        entity_id: scene.bedroom_night
{% endexample %}

{% enddetails %}

### 自动化：当任何加湿器切换到 Eco 模式时发送通知

当家中的加湿器切换到 Eco 模式时，发送一条通知，确认节能运行已开始。

- **触发器**：加湿器模式已更改
  - **目标**：所有加湿器（按标签）
  - **模式**：Eco
  - **触发条件**：每个
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "Eco 模式通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify on Eco mode"
  triggers:
    - trigger: humidifier.mode_changed
      target:
        label_id: all_humidifiers
      options:
        mode: "eco"
        behavior: each
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "A humidifier switched to eco mode."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
