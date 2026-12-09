---
title: "有可用更新"
trigger: update.became_available
domain: update
description: "在一个或多个更新可用后触发。"
---

当目标更新实体（entity）变为可用时，**有可用更新**触发器（trigger）就会触发。当您希望 Home Assistant 在设备或服务有新更新就绪时立即做出响应，可以使用此触发器。

此触发器适用于发送通知、启动提醒，或在采取行动处理可用更新之前稍作等待。

{% include triggers/ui_header.md %}

要在自动化（automation）中使用此触发器：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** >
   **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Update became available**。
5. 选择您要监控的对象。在 **By target** 下（参见 [Targets](#targets)），选择您要监控的更新实体，或您分配给它们的标签（label）。
   如果您改为选择设备（device）、区域（area）或楼层（floor），则标记为配置或诊断实体的更新实体将不包含在内。设备固件更新通常就是这种情况。详情请参阅
   [Entities that are not part of a target](/home-assistant/docs/automation/targets/#entities-that-are-not-part-of-a-target)。
6. 在 **Trigger when** 下（参见 [Behavior](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**。
7. 在 **For at least** 下，输入更新必须保持可用多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个更新实体时，控制触发器何时触发。选择 **Each** 表示每次任何目标更新变为可用时都触发，**First** 表示仅在第一个目标更新变为可用时触发，**All** 表示仅在所有目标更新都可用后才触发。默认值为 **Each**。
  required: false
For at least:
  description: 更新必须保持可用多长时间后触发器才触发。设置为零则立即触发。默认值为 `00:00:00`。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `update.became_available`。一个基本示例如下：

{% example %}
trigger: |
  trigger: update.became_available
  target:
    entity_id: update.office_router_firmware
{% endexample %}

当 `update.office_router_firmware` 变为可用时，此触发器会触发。

### YAML 中的选项

YAML 有时会为更复杂的使用场景提供界面中不可用的额外选项。

{% options_yaml %}
behavior:
  description: >
    当目标为多个更新实体时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    更新必须保持可用多长时间后触发器才触发。使用 `HH:MM:SS` 格式，例如 `00:10:00` 表示 10 分钟。有关所有可接受格式的列表，请参阅 [Durations in automations and scripts](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 背景知识

- 此触发器监控状态（state）变为 `on` 的更新实体，这表示有可用更新。
- 如果实体从 `unavailable` 或 `unknown` 恢复为 `on`，该恢复不会触发此触发器。
- 如果您使用 `for`，更新必须在您设置的整个时间内保持可用。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当有可用更新时发送通知

如果设备或服务有可用更新，此自动化会立即向您的手机发送通知。

- **Trigger**: Update became available
  - **Target**: Office router update
- **Action**: Send a notification message
  - **Target**: My Device (`notify.my_device`)

{% details "YAML example for notifying you about a new update" %}

{% example %}
automation: |
  alias: "Send a notification when an update becomes available"
  triggers:
    - trigger: update.became_available
      target:
        entity_id: update.office_router_firmware
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Update available"
        message: >
          A new update is available for the office router.
{% endexample %}

{% enddetails %}

### 自动化：如果更新保持可用一周，则打开提醒灯

如果您想为一直搁置的更新设置一个视觉提醒，此自动化会在更新保持可用 7 天后打开一盏灯。

- **Trigger**: Update became available
  - **Target**: Guest room speaker update
- **For at least**: 168:00:00
- **Action**: Turn on light

{% details "YAML example for turning on an update reminder light" %}

{% example %}
automation: |
  alias: "Turn on a reminder light if an update stays available for a week"
  triggers:
    - trigger: update.became_available
      target:
        entity_id: update.guest_room_speaker_firmware
      options:
        for: "168:00:00"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway_lamp
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
