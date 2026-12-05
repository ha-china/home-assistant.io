---
title: "发送键盘文本"
action: system_bridge.send_text
domain: system_bridge
response: optional
description: "发送文本，让 System Bridge 服务器进行输入。"
related_actions:
  - system_bridge.send_keypress
---

**System Bridge: 发送键盘文本** 动作会发送文本，让 System Bridge 服务器进行输入，就像在服务器的键盘上键入一样。

{% include actions/ui_header.md %}

要从自动化或脚本中发送文本：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **System Bridge: 发送键盘文本**。
6. 选择 **Bridge** 服务器，并输入要键入的 **文本**。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，您通过 **Bridge** 字段选择 System Bridge 服务器，而不是选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Bridge:
  description: 要发送文本到的 System Bridge 服务器。
  required: true
Text:
  description: 要键入的文本。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `system_bridge.send_text`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: system_bridge.send_text
  data:
    bridge: 1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d
    text: "Hello"
  response_variable: result
{% endexample %}

### YAML 中的选项

{% options_yaml %}
bridge:
  description: 要发送文本到的 System Bridge 服务器的设备 ID。
  required: true
  type: string
text:
  description: 要键入的文本。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应会确认已发送的文本，并包含以下字段：

- `id`：请求的 ID。
- `type`：结果类型，例如 `KEYBOARD_TEXT_SENT`。
- `data`：已发送的数据，例如已键入的 `text`。
- `message`：人类可读的结果消息。

响应示例如下：

```yaml
id: abc123
type: KEYBOARD_TEXT_SENT
data:
  text: Hello
message: Text entered
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
