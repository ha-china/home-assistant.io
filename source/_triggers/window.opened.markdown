---
title: "窗户打开"
trigger: window.opened
domain: window
description: "当一个或多个窗户打开时触发。"
related_triggers:
  - window.closed
---

**窗户打开**（Window opened）触发器会在目标窗户打开时触发。当你希望 Home Assistant 立即做出反应时可以使用它，例如在天黑后窗户打开时发送提醒，或在新鲜空气开始进入时暂停供暖。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择你要监控的对象。在 **By target** 下（参见[目标](#targets)），选择窗户所在的区域，例如卧室或厨房。你也可以选择楼层、设备、特定实体（entity）或标签（label）。
5. 从该目标显示的触发器中，选择 **Window opened**。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**，以控制目标为多个窗户时触发器的行为。
7. 在 **For at least** 下，设置窗户必须保持打开多长时间后触发器才会触发。保持为零则立即触发。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个窗户时，控制触发器何时触发。选择 **Each** 表示任一目标窗户打开时都触发，**First** 表示仅在第一个目标窗户打开时触发，**All** 表示仅在所有目标窗户都打开后才触发。
  required: false
For at least:
  description: 窗户必须保持打开多长时间后触发器才会触发。设置为零则立即触发。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `window.opened`。一个基本示例如下：

{% example %}
trigger: |
  trigger: window.opened
  target:
    entity_id: binary_sensor.kitchen_window
{% endexample %}

当 `binary_sensor.kitchen_window` 打开时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个窗户时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    窗户必须保持打开多长时间后触发器才会触发。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="window sensor or motorized window" example="binary_sensor.living_room_window" %}

{% include triggers/behavior.md %}

## 了解更多

- 使用带有窗户设备类别（device class）的二进制传感器（binary sensor）或窗帘（cover）。
- 触发器仅在窗户从已知的有效状态发生转换时触发。如果窗户从不可用（`unavailable`）或未知状态（`unknown`）恢复，触发器不会因该恢复而触发。
- 若要在窗户关闭时做出反应，请使用[窗户关闭](/home-assistant/triggers/window.closed/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：日落后厨房窗户打开时发送通知

如果天黑后厨房窗户打开，一条快速通知可以帮助你在夜间锁门前注意到它。

- **触发器**：窗户打开
  - **目标**：厨房窗户传感器
  - **Trigger when**：Each
  - **For at least**：00:00:00
- **条件**：太阳位于地平线以下
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a nighttime window-open notification" %}

{% example %}
automation: |
  alias: "Notify when a kitchen window opens after sunset"
  triggers:
    - trigger: window.opened
      target:
        entity_id: binary_sensor.kitchen_window
      options:
        behavior: each
        for: "00:00:00"
  conditions:
    - condition: sun
      after: sunset
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Kitchen window opened"
        message: "The kitchen window was opened after sunset."
{% endexample %}

{% enddetails %}

### 自动化：天窗打开时暂停制冷

当电动天窗打开时，继续运行空调几乎没有意义。此自动化会在天窗打开 2 分钟后关闭制冷。

- **触发器**：窗户打开
- **目标**：走廊天窗窗帘
- **Trigger when**：Each
- **For at least**：00:02:00
- **动作**：关闭恒温器
  - **目标**：楼上恒温器

{% details "YAML example for pausing cooling when a skylight opens" %}

{% example %}
automation: |
  alias: "Turn off cooling when the skylight opens"
  triggers:
    - trigger: window.opened
      target:
        entity_id: cover.hallway_skylight
      options:
        behavior: each
        for: "00:02:00"
  actions:
    - action: climate.turn_off
      target:
        entity_id: climate.upstairs
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
