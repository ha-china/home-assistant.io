---
title: "设备"
condition: device
domain: device_automation
description: "检查设备所提供的某个条件，例如某个灯是否亮着。"
related_conditions:
  - state
  - numeric_state
---

**设备**条件会检查 {% term device %} 所提供的某项内容。你先选择一个设备，然后选择它提供的某个条件。例如，你可以检查车库门是否打开，或者警报是否已布防。

你可以选择哪些条件，取决于设备及其 {% term integration %}。例如，灯通常会提供 **客厅灯已打开** 和 **客厅灯已关闭**。传感器可以提供对其数值的检查，而窗帘可以提供 **车库门已打开**。并非所有设备都提供条件。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择 **按类型**。在 **通用** 下，选择 **设备**。
   - 你也可以搜索 **设备**。
5. 在 **设备** 下，选择你要检查的设备。
6. 在 **条件** 下，选择你要检查的内容。
   - 某些条件会显示更多选项，例如 **持续时间**、**高于** 或 **低于**。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Device:
  description: 要检查的设备。
  required: true
Condition:
  description: 要在设备上检查的内容。列表会显示此设备提供的条件，例如 **车库门已打开**。
  required: true
Duration:
  description: 仅适用于某些条件，例如灯是打开还是关闭。只有当设备至少在这段时间内一直处于该状态时，条件才会通过。
  required: false
Above:
  description: 仅适用于某些条件，例如传感器数值。如果数值高于此数字，条件就会通过。
  required: false
Below:
  description: 仅适用于某些条件，例如传感器数值。如果数值低于此数字，条件就会通过。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，使用 `condition: device`。设备条件通过内部 ID 而不是名称来引用设备和实体。获取 YAML 最简单的方法是先在编辑器中创建该条件。然后在该条件上，选择 **菜单** {% icon "mdi:dots-vertical" %} > **在 YAML 中编辑**。一个基本示例如下：

{% example %}
condition: |
  condition: device
  device_id: 8a2f5c3e9d1b4f6a7c0e2d4b6f8a1c3e
  entity_id: 4b7d9e1f3a5c7e9b1d3f5a7c9e1b3d5f
  domain: cover
  type: is_open
{% endexample %}

当车库门打开时，此条件通过。

### YAML 中的选项

在 YAML 中，这些选项的名称不同。**设备** 变为 `device_id`。你选择的 **条件** 会变为 `domain`、`type`，并且对大多数条件还会变为 `entity_id`。某些条件类型接受更多选项，例如 `for`、`above` 或 `below`。这些选项对应 UI 中的额外选项。

{% options_yaml %}
condition:
  description: 条件类型。对于此条件，请使用 `device`。
  required: true
  type: string
device_id:
  description: 要检查的设备的 ID。
  required: true
  type: string
domain:
  description: 提供此条件的集成或实体域，例如 `light`、`cover` 或 `sensor`。
  required: true
  type: string
type:
  description: 要检查的内容，例如 `is_on`、`is_off` 或 `is_open`。可用的类型取决于域。
  required: true
  type: string
entity_id:
  description: 要检查的设备实体。编辑器会写入来自实体注册表的 ID。实体 ID（例如 `cover.garage_door`）也可以使用。大多数条件都需要它。
  required: false
  type: string
{% endoptions_yaml %}

## 须知

- 当你在编辑器中创建该条件时，它会使用内部 ID。如果你重命名设备或更改实体 ID，它仍会继续工作。更改实体 ID 后，请重启 Home Assistant 或重新加载你的自动化，以便该条件获取新的实体 ID。
- 如果你在 YAML 中写入了实体 ID（例如 `cover.garage_door`），那么当该实体 ID 发生变化时，请更新该条件。
- 如果你移除了设备或其实体（例如因为你更换了设备），自动化就会停止工作。在下一次重启或重新加载之后，{% my repairs title="**Settings** > **System** > **Repairs**" %} 会显示该自动化设置失败。错误为 `Unknown device` 或 `Unknown entity`，并会附带 ID。
- 对于已移除的设备，编辑器会显示 **未知设备的编辑器不可用**。要修复自动化，请删除该条件，然后用新设备重新添加。
- 如果实体不可用或未知，条件不会通过。例如，检查灯是否打开或窗帘是否打开会失败。
- [状态](/home-assistant/conditions/state/) 和 [数值状态](/home-assistant/conditions/numeric_state/) 条件会直接检查实体。在 YAML 中，它们更易于阅读和分享，因为它们使用实体 ID。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：车库门仍然打开时收到提醒

在 22:00，此自动化会发送通知，但仅当车库门打开时才会发送。

- **触发器**：时间
  - **时间**：22:00:00
- **条件**：设备
  - **设备**：车库门
  - **条件**：车库门已打开
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "车库门提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Garage door reminder"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: device
      device_id: 8a2f5c3e9d1b4f6a7c0e2d4b6f8a1c3e
      entity_id: 4b7d9e1f3a5c7e9b1d3f5a7c9e1b3d5f
      domain: cover
      type: is_open
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The garage door is still open."
{% endexample %}

{% enddetails %}

### 自动化：你外出时门被打开，则收到通知

当后门打开时，此自动化会发送通知，但仅当警报已设为离家布防时才会发送。

- **触发器**：状态变化
  - **实体**：后门（`binary_sensor.back_door`）
  - **变为**：打开
- **条件**：设备
  - **设备**：家庭警报
  - **条件**：家庭警报已离家布防
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "关于后门通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Back door opened while away"
  triggers:
    - trigger: state
      entity_id: binary_sensor.back_door
      to: "on"
  conditions:
    - condition: device
      device_id: 2c4e6a8b0d1f3e5c7a9b1d3f5e7c9a0b
      entity_id: 9e1c3a5b7d9f1e3c5a7b9d1f3e5c7a9d
      domain: alarm_control_panel
      type: is_armed_away
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The back door was opened while the alarm is armed away."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
