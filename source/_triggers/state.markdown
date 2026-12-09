---
title: "状态已更改"
trigger: state
domain: homeassistant
description: "当状态或某个属性发生更改时触发。"
related_triggers:
  - numeric_state
  - time
---

当您希望自动化对实体（entity）或其某个属性的更改做出反应时，**状态已更改**触发器非常有用。当您关心设备开启或关闭、门打开或关闭，或某人到家时，可以使用它。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 搜索并选择 **状态已更改** 触发器。
5. 在 **Entity** 中，选择 Home Assistant 应监视其状态或属性值的实体。
6. 可选：选择 **Add entity** 以监视其他实体。
7. 可选：在 **Attribute** 中，选择一个属性而不是主状态。
8. 可选：在 **From** 中，输入触发器触发前实体必须具有的状态（或属性值）。若要在实体从除某个状态以外的任何状态更改时触发，请选择 **Is not**，然后选择该状态。
9. 可选：在 **To** 中，输入触发器触发时实体必须具有的状态（或属性值）。若要在实体更改为除某个状态以外的任何状态时触发，请选择 **Is not**，然后选择该状态。
10. 可选：在 **For at least** 中，输入实体必须保持新状态（或保持新属性值）多长时间后触发器才触发。您可以使用 **Template** 代替 **Duration**。
11. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Entity:
  description: 要监视其状态或属性值的实体。
  required: true
Attribute:
  description: 要监视的实体属性，而不是主状态。
  required: false
From:
  description: 要匹配的起始状态或起始属性值。选择 **Is not** 可匹配除您所选状态之外的任何起始状态。
  required: false
To:
  description: 要匹配的新状态或新属性值。选择 **Is not** 可匹配除您所选状态之外的任何新状态。
  required: false
For at least:
  description: 触发器触发前，新状态或新属性值必须保持不变的时间。默认为 `0` 小时、`00` 分钟和 `00` 秒（立即触发）。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，使用 `trigger: state`。一个基本示例如下：

{% example %}
trigger: |
  trigger: state
  entity_id: binary_sensor.front_door
  to: "on"
{% endexample %}

当前门更改为 `on` 时，此自动化会运行。

### YAML 中的选项

{% options_yaml %}
trigger:
  description: 触发器类型。对于此触发器，使用 `state`。
  required: true
  type: string
entity_id:
  description: 要监视的实体的 ID，或多个实体的 ID 列表。
  required: true
  type: [string, list]
from:
  description: 要匹配的起始状态或起始属性值。可以使用单个状态、状态列表，或使用 `null` 匹配任何起始状态，同时忽略仅属性的更改。
  required: false
  type: [string, list]
to:
  description: 要匹配的新状态或新属性值。可以使用单个状态、状态列表，或使用 `null` 匹配任何新状态，同时忽略仅属性的更改。
  required: false
  type: [string, list]
not_from:
  description: 要排除的起始状态或起始属性值。可以使用单个状态或状态列表。
  required: false
  type: [string, list]
not_to:
  description: 要排除的新状态或新属性值。可以使用单个状态或状态列表。
  required: false
  type: [string, list]
attribute:
  description: 要监视的实体属性，而不是主状态。
  required: false
  type: string
for:
  description: 触发器触发前，新状态或新属性值必须保持不变的时间。当 `to` 中使用状态列表时，实体必须保持在其更改到的状态；更改为列表中的另一个状态会重新开始计时。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。也可以使用模板。有关所有接受的格式和模板的列表，请参阅 [Durations in automations and scripts](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map, template]
  default: "00:00:00"
{% endoptions_yaml %}

## 触发器的目标

此触发器监视一个或多个实体：

- 使用 UI 选项 **Entity** 或 YAML 选项 `entity_id` 来监视一个实体。
- 在 UI 中选择 **Add entity** 并选择另一个实体，或在 YAML 中使用 `entity_id` 值列表，以监视多个实体。

## 温馨提示

- 如果您未设置 **From** 或 **To**（无论是 **Is** 还是 **Is not**，即 `from`、`to`、`not_from` 或 `not_to`），此触发器会在所有状态更改时触发。当仅有属性更改时也会触发。
- 如果您设置了 **From** 或 **To**（无论是 **Is** 还是 **Is not**，即 `from`、`to`、`not_from` 或 `not_to`），仅属性的更改不会触发此触发器。
- 在 UI 中，**From** 或 **To** 的 **Any state (ignoring attribute changes)** 意为"匹配任何状态，但仅在状态更改时"。在 YAML 中，这显示为 `from: null` 或 `to: null`（键存在，但值为空），这可防止仅属性的更改触发。这对于经常更新属性而主状态较少更改的传感器非常有用。
- **From** 和 **To** 各自要么匹配您选择的状态（**Is**），要么匹配除这些状态之外的所有状态（**Is not**），不能两者兼有。在 YAML 中，这意味着您不能将 `from` 与 `not_from` 组合，或将 `to` 与 `not_to` 组合。
- 如果您使用 **For at least**（`for`）选项，当 Home Assistant 重启或自动化重新加载时，计时器会重置。
- 如果您在 **To**（`to`）中使用多个状态并配合 **For at least**（`for`），实体必须在其更改到的状态中保持整个时间段。时间不会跨状态累加：从一个状态更改为另一个状态会重新开始计时。例如，使用 `to: ["off", "unavailable"]` 和 `for: "00:05:00"`，一盏灯先关闭 3 分钟，然后不可用 3 分钟，在 5 分钟后不会触发触发器。只有当灯不可用达到 5 分钟时才会触发。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：门保持打开 5 分钟时发送提醒

如果门保持打开的时间超过预期，此自动化会向您的手机发送消息。

- **触发器**：状态已更改
  - **Entity**：后门传感器（`binary_sensor.back_door`）
  - **To**：On
  - **For at least**：5 分钟
- **动作**：发送通知消息
  - **Target**：My Device（`notify.my_device`）

{% details "YAML example for a door-left-open reminder" %}

{% example %}
automation: |
  alias: "Remind me when the back door stays open"
  triggers:
    - trigger: state
      entity_id: binary_sensor.back_door
      to: "on"
      for: "00:05:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The back door has been open for 5 minutes."
{% endexample %}

{% enddetails %}

### 自动化：某人到家时发送通知

如果您希望在某人到达时收到消息，此自动化会监视状态更改为 `home` 的情况。

- **触发器**：状态已更改
  - **Entity**：人员实体（`person.sam`）
  - **To**：Home
- **动作**：发送通知消息
  - **Target**：My Device（`notify.my_device`）

{% details "YAML example for an arrival notification" %}

{% example %}
automation: |
  alias: "Notify me when Sam arrives home"
  triggers:
    - trigger: state
      entity_id: person.sam
      to: "home"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Sam has arrived home."
{% endexample %}

{% enddetails %}

### 自动化：传感器值停止变化时发送通知

如果您想知道传感器值在一段时间内没有变化，请将 **To** 设置为 **Any state (ignoring attribute changes)**，并将 **For at least** 设置为您希望等待的时间。

- **触发器**：状态已更改
  - **Entity**：功率传感器（`sensor.current_power`）
  - **To**：Any state (ignoring attribute changes)
  - **For at least**：30 分钟
- **动作**：发送通知消息
  - **Target**：My Device（`notify.my_device`）

{% details "YAML example for a sensor value that stops changing" %}

{% example %}
automation: |
  alias: "Notify me when power stops updating"
  triggers:
    - trigger: state
      entity_id: sensor.current_power
      to: null
      for: "00:30:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The power sensor value has not changed for 30 minutes."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
