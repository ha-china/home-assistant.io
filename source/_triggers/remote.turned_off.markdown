---
title: "遥控器已关闭"
trigger: remote.turned_off
domain: remote
description: "在一个或多个遥控器关闭后触发。"
related_triggers:
  - remote.turned_on
---

**遥控器已关闭**（Remote turned off）触发器在遥控器{% term entity %}关闭后触发。当媒体遥控器、红外发射器或射频桥接器停止活动时，可用它做出响应，例如清理相关场景或关闭其他设备。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择要监控的对象。在 **By target** 下（参见[目标](#targets)），选择要监控的遥控器。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的触发器中，选择 **Remote turned off**。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**。
7. 在 **For at least** 下，设置遥控器必须保持关闭多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: |
    当目标为多个遥控器时，控制触发器何时触发：

    - **Each**（默认）：任一目标遥控器关闭时都会触发。
    - **First**：仅当一组中的第一个遥控器关闭时触发。
    - **All**：仅在所有目标遥控器都关闭后触发。
  required: false
For at least:
  description: 遥控器必须保持关闭多长时间后触发器才触发。默认为零（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，**遥控器已关闭**表示为 `remote.turned_off`。一个基本示例如下：

{% example %}
trigger: |
  trigger: remote.turned_off
  target:
    entity_id: remote.living_room
{% endexample %}

每当 `remote.living_room` 转换为关闭状态时都会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: |
    当目标为多个遥控器时，控制触发器何时触发：

    - `each`（默认）：任一目标遥控器关闭时都会触发。
    - `first`：仅当第一个遥控器关闭时触发。
    - `all`：仅在所有目标遥控器都关闭后触发。
  required: false
  type: string
  default: each
for:
  description: |
    遥控器必须保持关闭多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:00:10` 表示仅在遥控器保持关闭 10 秒后才触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 不可用（`unavailable`）或状态未知（`unknown`）的遥控器会被跳过，不计为关闭。触发器仅在从已知有效状态转换为关闭时触发。
- 如果遥控器在 **For at least** 时间结束前重新开启，计时器将重置。
- 若要在遥控器开启时做出响应，请使用[遥控器已开启](/home-assistant/triggers/remote.turned_on/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：客厅遥控器关闭时恢复灯光

当你关闭客厅遥控器时，将灯光恢复到正常的晚间亮度。

- **触发器**：遥控器已关闭
  - **目标**：客厅遥控器
- **动作**：打开灯
  - **目标**：客厅灯光

{% details "YAML example for restoring the lights" %}

{% example %}
automation: |
  alias: "Restore lights when living room remote turns off"
  triggers:
    - trigger: remote.turned_off
      target:
        entity_id: remote.living_room
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room
      data:
        brightness_pct: 80
{% endexample %}

{% enddetails %}

### 自动化：家中所有遥控器都关闭后发送通知

当家中的最后一个遥控器已关闭五分钟时，发送手机通知，让你知道娱乐区域已完全关闭。

- **触发器**：遥控器已关闭
  - **目标**：所有遥控器（按标签）
  - **触发时机**：All
  - **For at least**：00:05:00
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for an all-remotes-off notification" %}

{% example %}
automation: |
  alias: "Notify when every remote is off"
  triggers:
    - trigger: remote.turned_off
      target:
        label_id: all_remotes
      options:
        behavior: all
        for: "00:05:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "All remotes are off."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
