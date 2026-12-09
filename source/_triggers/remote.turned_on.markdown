---
title: "遥控器已打开"
trigger: remote.turned_on
domain: remote
description: "在一个或多个遥控器打开后触发。"
related_triggers:
  - remote.turned_off
---

**遥控器已打开**（Remote turned on）触发器在遥控器{% term entity %}打开后触发。当媒体遥控器、红外发射器或射频桥接器变为活动状态时，无论是通过用户界面、动作调用还是物理按键，都可以使用它来启动自动化。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择要监控的对象。在 **By target** 下（参见[目标](#targets)），选择要监控的遥控器。你也可以选择区域、楼层、设备或标签。
5. 从该目标显示的触发器中，选择 **Remote turned on**。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**。
7. 在 **For at least** 下，设置遥控器必须保持打开多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当目标为多个遥控器时，控制触发器何时触发：

    - **Each**（默认）：任何目标遥控器每次打开时都触发。
    - **First**：仅当一组中的第一个打开时触发。
    - **All**：仅在所有目标遥控器都打开后触发。
  required: false
For at least:
  description: 遥控器必须保持打开多长时间后触发器才触发。默认为零（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**遥控器已打开**被称为 `remote.turned_on`。一个基本示例如下：

{% example %}
trigger: |
  trigger: remote.turned_on
  target:
    entity_id: remote.living_room
{% endexample %}

每当 `remote.living_room` 从关闭状态转换为打开状态时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个遥控器时，控制触发器何时触发：

    - `each`（默认）：任何目标遥控器每次打开时都触发。
    - `first`：仅当第一个遥控器打开时触发。
    - `all`：仅在所有目标遥控器都打开后触发。
  required: false
  type: string
  default: each
for:
  description: |
    遥控器必须保持打开多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:00:10` 表示仅在遥控器保持打开 10 秒后才触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 背景知识

- 处于不可用（`unavailable`）或未知状态（`unknown`）的遥控器会被跳过，不计为打开。触发器仅在从已知有效状态转换为打开时触发。
- 如果遥控器在 **For at least** 时间结束前关闭，计时器将重置。
- 若要在遥控器停止时做出反应，请使用[遥控器已关闭](/home-assistant/triggers/remote.turned_off/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：客厅遥控器打开时调暗灯光

当你打开客厅遥控器时，调暗灯光以营造适合观影的氛围。

- **触发器**：遥控器已打开
  - **目标**：客厅遥控器
- **动作**：打开灯
  - **目标**：客厅的灯

{% details "调暗灯光的 YAML 示例" %}

{% example %}
automation: |
  alias: "Dim lights when living room remote turns on"
  triggers:
    - trigger: remote.turned_on
      target:
        entity_id: remote.living_room
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room
      data:
        brightness_pct: 30
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
