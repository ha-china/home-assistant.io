---
title: "恒温器模式改变"
trigger: climate.hvac_mode_changed
domain: climate
description: "当一个或多个恒温器的模式发生改变时触发。"
related_triggers:
  - climate.turned_on
  - climate.turned_off
---

**恒温器模式改变**触发器在气候（climate）{% term entity %}的 HVAC 模式发生改变后触发。气候实体包括恒温器、空调、热泵和蒸发式冷风机。HVAC 模式决定了设备被设置为执行什么操作：**关闭**、**制热**、**制冷**、**自动**、**除湿**、**仅送风**或**制热/制冷**。当你想要对用户更改设备的运行模式做出反应时，无论设备当前是在制热、制冷还是空闲，都可以使用此触发器。

注意：UI 中将此触发器标记为"恒温器"，但它适用于所有气候实体。

你可以选择一个或多个模式，当恒温器切换到其中之一时，触发器就会做出反应。

{% include triggers/ui_header.md %}

要在自动化中使用**恒温器模式改变**：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个已有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择你想要监控的对象。在**按目标**下（参见[目标](#targets)），选择你的恒温器所在的区域（比如卧室或客厅）。你也可以选择设备、特定实体或标签。
5. 在该目标显示的触发器中，选择**恒温器模式改变**。
6. 在**模式**下，选择一个或多个你想要监控的模式。
7. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**，以控制当目标为多个恒温器时触发器的行为。
8. 在**至少持续**下，设置恒温器必须在新模式下保持多长时间后触发器才触发。保持为零则立即触发。
9. 选择**保存**。

### UI 中的选项

{% options_ui %}
Modes:
  description: 触发器触发时恒温器必须切换到的 HVAC 模式。典型模式包括**关闭**、**制热**、**制冷**、**自动**、**除湿**、**仅送风**和**制热/制冷**，但实际可用的模式取决于你的设备。
  required: true
Trigger when:
  description: |
    当目标为多个恒温器时，控制触发器何时触发：

    - **每个**（默认）：任何目标恒温器改变模式时都会触发。
    - **第一个**：仅在第一次模式改变时触发。
    - **全部**：仅在所有目标恒温器都改变模式后触发。
  required: false
For at least:
  description: 触发器触发前，恒温器必须在新模式下保持的时间。可用于忽略短暂的模式改变。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**恒温器模式改变**写作 `climate.hvac_mode_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: climate.hvac_mode_changed
  target:
    entity_id: climate.living_room
  options:
    hvac_mode: "heat"
{% endexample %}

当 `climate.living_room` 切换到**制热**模式时，此配置会做出反应。

### YAML 中的选项

{% options_yaml %}
hvac_mode:
  description: >
    触发器触发时恒温器必须切换到的 HVAC 模式。接受单个模式字符串或模式列表。典型模式包括 `off`、`heat`、`cool`、`auto`、`dry`、`fan_only` 和 `heat_cool`，但实际可用的模式取决于你的设备。
  required: true
  type: string
behavior:
  description: |
    当目标为多个恒温器时，控制触发器何时触发：

    - `each`（默认）：任何目标恒温器改变模式时都会触发。
    - `first`：仅在第一次模式改变时触发。
    - `all`：仅在所有目标恒温器都改变模式后触发。
  required: false
  type: string
  default: each
for:
  description: |
    触发器触发前，恒温器必须在新模式下保持的时间。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:00:10` 表示只有在恒温器在新模式下保持 10 秒后才触发，这有助于忽略短暂的模式改变。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 目标气候实体必须支持你想要使用的 HVAC 模式。
- 可用的模式完全取决于设备。请查看你的气候实体的文档或实体的属性，以了解支持哪些模式。
- 触发器只在恒温器切换到所选模式之一时做出反应，而不是从所选模式切换到未选模式时。当恒温器在两个所选模式之间切换时，它也不会做出反应。例如，在选择了**制热**和**制冷**的情况下，从**制热**切换到**制冷**不会使触发器做出反应。
- HVAC 模式不同于当前的 HVAC 动作。模式是你设置设备要执行的操作，而动作是设备当前正在执行的操作，例如制热、制冷或空闲。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当第一个恒温器切换到自动模式时调节灯光

当卧室区域中的第一个恒温器切换到自动模式并保持该模式至少 30 秒时，调暗所有灯光，以营造舒适的睡眠氛围。延迟可以防止因意外模式改变而调暗灯光，而在第一个恒温器上触发则避免了多次灯光调节。

- **触发器**：恒温器模式改变
  - **目标**：卧室区域
  - **模式**：自动
  - **触发条件**：第一个
  - **至少持续**：30 秒
- **动作**：打开灯光

{% details "YAML example for adjusting lights on auto mode" %}

{% example %}
automation: |
  alias: "Dim lights on auto mode"
  triggers:
    - trigger: climate.hvac_mode_changed
      target:
        area_id: bedroom
      options:
        hvac_mode: "auto"
        behavior: first
        for: "00:00:30"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.bedroom_ceiling
      data:
        brightness_pct: 30
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
