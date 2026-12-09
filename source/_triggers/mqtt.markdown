---
title: "收到 MQTT 消息"
trigger: mqtt
domain: mqtt
description: "当在某个 MQTT 主题上收到消息时触发。"
related_triggers:
  - event
  - state
---

当 Home Assistant 在特定的 MQTT 主题上收到消息时，**收到 MQTT 消息**触发器会触发自动化。当某个设备或服务发布的 MQTT 消息你想在自动化中使用，且该设备尚未由实体（entity）表示时，可以使用此触发器。

{% note %}
此触发器直接监听 MQTT 主题。它与 [MQTT 设备触发器](/home-assistant/integrations/device_trigger.mqtt/)不同，后者是作为 MQTT 设备的一部分被发现的，并在可视化自动化编辑器中显示为设备触发器。
{% endnote %}

## 前提条件

必须已设置 [MQTT 集成](/home-assistant/integrations/mqtt/)并连接到你的 MQTT 代理（broker）。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当……时** 部分，选择 **添加触发器**。
4. 搜索并选择 **收到 MQTT 消息**。
5. 可选：选择 **载荷（Payload）** 并输入触发器触发前必须匹配的载荷。
6. 在 **主题** 中，输入要监听的 MQTT 主题。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Topic:
  description: 要监听的 MQTT 主题。
  required: true
Payload:
  description: 可选的载荷，触发器触发前必须匹配。如果省略，触发器会对该主题上的任何消息触发。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，使用 `trigger: mqtt`。一个基本示例如下：

{% example %}
trigger: |
  trigger: mqtt
  topic: "living_room/switch/ac"
  payload: "on"
{% endexample %}

当在 `living_room/switch/ac` 主题上收到消息 `on` 时，此自动化会运行。

如果消息是 JSON，请使用 `value_template` 来选取要与 `payload` 进行比较的部分。下面的触发器仅在 `living_room/switch/ac` 上的消息是包含 `state` 键且值为 `on` 的有效 JSON 时才会触发。

{% example %}
trigger: |
  trigger: mqtt
  topic: "living_room/switch/ac"
  payload: "on"
  value_template: "{{ value_json.state }}"
{% endexample %}

你可以在 `topic` 和 `payload` 中使用模板，例如配合[触发器变量](/home-assistant/docs/automation/trigger/#trigger-variables)使用。`topic` 仅支持[受限模板](/home-assistant/docs/templating/limited-templates/)。

{% example %}
automation: |
  trigger_variables:
    room: "living_room"
    node: "ac"
    value: "on"
  triggers:
    - trigger: mqtt
      topic: "{{ room ~ '/switch/' ~ node }}"
      payload: "{{ 'state:' ~ value }}"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
trigger:
  description: 触发器类型。对于此触发器，使用 `mqtt`。
  required: true
  type: string
topic:
  description: 要监听的 MQTT 主题。支持受限模板。
  required: true
  type: string
payload:
  description: 消息必须具有的载荷。如果省略，该主题上的任何消息都会启动自动化。支持模板。
  required: false
  type: string
value_template:
  description: 在收到的消息与 `payload` 进行比较之前对其进行处理的模板。使用 `value_json` 访问 JSON 消息。
  required: false
  type: template
encoding:
  description: 消息载荷的编码。将其设置为空字符串（`""`）以接收原始字节，例如用于图像。
  required: false
  type: string
  default: utf-8
qos:
  description: 订阅时使用的 MQTT 服务质量等级。使用 `0`、`1` 或 `2`。
  required: false
  type: integer
  default: 0
{% endoptions_yaml %}

## 了解更多

- 如果未设置 **载荷**（`payload`），触发器会对配置的主题上的任何消息触发。
- `topic` 选项支持[受限模板](/home-assistant/docs/templating/limited-templates/)，`payload` 选项支持模板。两者都在触发器设置时求值，不会为每条传入的 MQTT 消息重新求值。
- 默认情况下，MQTT 载荷按 `utf-8` 解码。如果载荷是二进制数据（例如图像或其他字节载荷），请在 YAML 中将 `encoding` 设置为空字符串。
- 如果传入的载荷包含有效的 JSON，触发器数据将包含 `trigger.payload_json`。

## 自己动手试试

对于此触发器，没有可更改的目标实体。要测试它，请向该主题发布一条消息。你可以从 MQTT 集成中执行此操作：前往 {% my integrations title="**设置** > **设备与服务**" %}，选择 **MQTT**，然后选择你的代理旁边的 {% icon "mdi:cog-outline" %} **配置**。在 **发布数据包** 下，输入主题和载荷，然后选择 **发布**。

{% include triggers/more_examples.md %}

### 自动化：通过 MQTT 按钮切换灯光

如果按钮或遥控器在按下时发布 MQTT 消息，此自动化会在 Home Assistant 收到匹配的载荷时切换灯光。

- **触发器**：收到 MQTT 消息
  - **主题**：`living_room/switch/action`
  - **载荷**：`single`
- **动作**：切换灯光

{% details "通过 MQTT 按钮切换灯光的 YAML 示例" %}

<!-- Disable terminology test, because the MQTT trigger key is lowercase. -->
<!-- textlint-disable terminology -->

{% example %}
automation: |
  alias: "Toggle the living room light from an MQTT button"
  triggers:
    - trigger: mqtt
      topic: "living_room/switch/action"
      payload: "single"
  actions:
    - action: light.toggle
      target:
        entity_id: light.living_room
{% endexample %}

<!-- textlint-enable terminology -->

{% enddetails %}

### 自动化：从 JSON MQTT 消息发送通知

如果设备发布 JSON 数据，此自动化会在检查载荷之前使用值模板读取 `action` 字段。请在 YAML 中设置此示例，因为 `value_template` 是一个 YAML 选项。

- **触发器**：收到 MQTT 消息
  - **主题**：`living_room/remote`
  - **载荷**：`single`
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

<!-- Disable terminology test, because the MQTT trigger key is lowercase. -->
<!-- textlint-disable terminology -->

{% example %}
automation: |
  alias: "Notify when the living room remote sends a single press"
  triggers:
    - trigger: mqtt
      topic: "living_room/remote"
      value_template: "{{ value_json.action }}"
      payload: "single"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The living room remote sent a single press."
{% endexample %}

<!-- textlint-enable terminology -->

{% include triggers/stuck.md %}

{% include triggers/related.md %}
