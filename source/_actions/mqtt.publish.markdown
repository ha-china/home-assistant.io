---
title: "发布"
action: mqtt.publish
domain: mqtt
description: "向 MQTT 主题发布一条消息。"
related_actions:
  - mqtt.dump
  - mqtt.reload
---

使用此操作向 MQTT 主题发布一条消息。常见用途是向监听 MQTT 的设备发送命令，例如开关灯或继电器，或者发布一个其他系统可以订阅的值。

{% include actions/ui_header.md %}

要从自动化或脚本中发布一条消息：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 搜索并选择 **MQTT: Publish**。
6. 输入要发布到的**主题**。
7. 可选：输入要发送的**载荷**。在**发布选项**下，您还可以设置服务质量、保留标志以及其他选项。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Topic:
  description: 要发布消息到的主题。
Payload:
  description: 要发布的消息。留空时，将发布一条空消息。
  required: false
Evaluate payload:
  description: 当载荷是 Python bytes 字面量时，对其进行求值并发布原始数据。默认关闭。
  required: false
QoS:
  description: "要使用的服务质量：0（至多一次）、1（至少一次）或 2（恰好一次）。默认为 0。"
  required: false
Retain:
  description: 开启后，代理（broker）会在该主题上存储最近一条消息，并将其发送给新的订阅者。默认关闭。
  required: false
Message Expiry Interval:
  description: 代理在消息过期前保留该消息的时长，单位为秒。仅支持 MQTT 协议版本 5.0。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `mqtt.publish`。一个基本示例如下：

{% example %}
action: |
  action: mqtt.publish
  data:
    topic: "homeassistant/light/1/command"
    payload: "ON"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
topic:
  description: 要发布消息到的主题。
  required: true
  type: string
payload:
  description: 要发布的消息。省略时，将发布一条空消息。
  required: false
  type: string
evaluate_payload:
  description: 当载荷是 Python bytes 字面量时，对其进行求值并发布原始数据。
  required: false
  type: boolean
  default: false
qos:
  description: "要使用的服务质量：0（至多一次）、1（至少一次）或 2（恰好一次）。"
  required: false
  type: integer
  default: 0
retain:
  description: 设置后，代理会在该主题上存储最近一条消息，并将其发送给新的订阅者。
  required: false
  type: boolean
  default: false
message_expiry_interval:
  description: 代理在消息过期前保留该消息的时长，单位为秒。仅支持 MQTT 协议版本 5.0。
  required: false
  type: integer
{% endoptions_yaml %}

## 值得了解

- 载荷必须是字符串。MQTT 集成支持[模板](/home-assistant/docs/templating/where-to-use/#mqtt)，因此您可以根据实体的状态构建载荷。
- 要发布 JSON，请将其格式化为字符串并进行转义。使用折叠块可以保持其可读性：

  ```yaml
  topic: "homeassistant/light/1/state"
  payload: >-
    {"Status": "off", "Data": "something"}
  ```

- 当载荷是 Python bytes 字面量，而您想发布原始数据而非文本时，请开启 **Evaluate payload**。
- 在开启 **Retain** 的情况下发布一条空消息，会清除该主题上先前保留的消息。

{% include actions/more_examples.md %}

### 自动化：到家时打开设备

一到家，就通过 MQTT 向设备发送一条命令。

- **触发器**：状态改变
  - **实体**：Me person
  - **到**：Home
- **动作**：MQTT: Publish
  - **主题**：`homeassistant/light/porch/command`
  - **载荷**：`ON`
  - **Retain**：开启

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Turn on the porch light when I get home"
  triggers:
    - trigger: state
      entity_id: person.me
      to: "home"
  actions:
    - action: mqtt.publish
      data:
        topic: "homeassistant/light/porch/command"
        payload: "ON"
        retain: true
{% endexample %}

{% enddetails %}

### 发布 MQTT 发现配置

您可以通过发布一条配置消息，使用此操作来设置设备，即 [MQTT 发现](/home-assistant/integrations/mqtt/#mqtt-discovery)。下面的示例设置了一个温度传感器。

{% details "Show example YAML" %}

{% example %}
action: |
  action: mqtt.publish
  data:
    topic: "homeassistant/sensor/bathroom_temperature/config"
    payload: >-
      {"device_class": "temperature",
      "unit_of_measurement": "\u00b0C",
      "value_template": "{{ value | float }}",
      "state_topic": "sensors/bathroom/temperature",
      "unique_id": "bathroom_temperature",
      "device": {
      "identifiers": "bathroom_sensor",
      "name": "Bathroom",
      "manufacturer": "rtl_433" }
      }
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
