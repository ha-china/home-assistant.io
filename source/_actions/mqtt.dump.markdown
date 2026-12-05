---
title: "导出"
action: mqtt.dump
domain: mqtt
description: "将某个主题上的所有消息写入文件以进行调试。"
related_actions:
  - mqtt.publish
  - mqtt.reload
---

使用此动作（action）可以捕获在某个主题上发布的每条消息，并将它们写入文件。一个常见的用途是调试设备或集成（integration），这样你就能确切地看到它通过 MQTT 发送了什么。

消息会被写入配置文件夹中的 `mqtt_dump.txt` 文件。Home Assistant 会监听你设置的时长，然后将收集到的消息写入文件。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中导出消息：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **MQTT: 导出**。
6. 输入要监听的 **主题**。你可以使用通配符，例如 `zigbee2mqtt/#`。
7. 可选：设置监听的 **时长**（以秒为单位）。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Topic:
  description: 要监听的主题。你可以使用通配符（例如 `#` 或 `+`）来捕获来自多个主题的消息。
Duration:
  description: 监听消息的时长（以秒为单位）。默认情况下，Home Assistant 监听 5 秒。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `mqtt.dump`。一个基本示例如下：

{% example %}
action: |
  action: mqtt.dump
  data:
    topic: zigbee2mqtt/#
{% endexample %}

### YAML 中的选项

{% options_yaml %}
topic:
  description: 要监听的主题。你可以使用通配符（例如 `#` 或 `+`）来捕获来自多个主题的消息。
  required: true
  type: string
duration:
  description: 监听消息的时长（以秒为单位）。默认情况下，Home Assistant 监听 5 秒。
  required: false
  type: integer
  default: 5
{% endoptions_yaml %}

## 了解更多

- 此动作主要是一个调试工具。当你想查看设备发送了什么时，通常可以从 {% my tools_actions title="**设置** > **工具** > **动作**" %} 运行它。
- 收集到的消息会被写入配置文件夹中的 `mqtt_dump.txt` 文件。每次运行都会覆盖之前的文件。

{% include actions/stuck.md %}

{% include actions/related.md %}
