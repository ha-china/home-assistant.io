---
title: "MQTT 标签扫描器"
description: "有关如何在 Home Assistant 中集成 MQTT 扫描器的说明。"
ha_release: 0.116
ha_iot_class: Configurable
ha_domain: mqtt
---

**MQTT 标签扫描器**{% term integration %}使用 MQTT 消息有效载荷来生成标签扫描事件。

## 配置

{% include integrations/mqtt_config_methods.md item="tag scanner" platform="tag" yaml=false %}

不支持通过{% term "`configuration.yaml`" %}进行手动设置。

{% configuration %}
topic:
  description: 订阅用于接收标签扫描事件的 MQTT 主题。
  required: true
  type: string
value_template:
  description: "定义一个返回标签 ID 的[模板](/home-assistant/docs/templating/where-to-use/#mqtt)。"
  required: false
  type: template
{% include integrations/mqtt_device.md item="tag scanner" unique_id=false %}
{% endconfiguration %}

## 示例

在本节中，您将找到一些关于如何使用此传感器的实际示例。

### 从 JSON 数据中提取标签 ID 的完整配置

这是一个从 JSON 格式的 MQTT 消息中提取标签 ID 的配置示例。
要进行测试，您可以使用 `mosquitto` 或 `mosquitto-clients` 软件包附带的命令行工具 `mosquitto_pub` 来发送 MQTT 消息。

发现标签扫描器：

{% raw %}

```bash
mosquitto_pub -h 127.0.0.1 -t homeassistant/tag/0AFFD2/config -m '{"topic": "0AFFD2/tag_scanned", "value_template": "{{ value_json.PN532.UID }}"}'
```

{% endraw %}

生成标签扫描事件：

{% raw %}

```bash
mosquitto_pub -h 127.0.0.1 -t 0AFFD2/tag_scanned -m '{"Time":"2020-09-28T17:02:10","PN532":{"UID":"E9F35959", "DATA":"ILOVETASMOTA"}}'
```

{% endraw %}
