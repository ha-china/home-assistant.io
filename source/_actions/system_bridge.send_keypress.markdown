---
title: "发送键盘按键"
action: system_bridge.send_keypress
domain: system_bridge
response: optional
description: "向 System Bridge 服务器发送键盘按键。"
related_actions:
  - system_bridge.send_text
---

**System Bridge: Send keyboard keypress** 动作会向 System Bridge 服务器发送单个键盘按键，就像在服务器的键盘上按下了该按键一样。

{% include actions/ui_header.md %}

要从自动化或脚本发送按键：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 来开始新的自动化或脚本。
3. 如果正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **System Bridge: Send keyboard keypress**。
6. 选择 **Bridge** 服务器，然后选择或输入要按下的 **Key**。
7. 选择 **保存**。

此动作不支持目标。在界面中，你通过 **Bridge** 字段选择 System Bridge 服务器，而不是选择区域、设备、实体或标签。

### 界面中的选项

{% options_ui %}
Bridge:
  description: 要向其发送按键的 System Bridge 服务器。
  required: true
Key:
  description: 要按下的按键，例如 `a`、`enter` 或 `audio_play`。你可以从列表中选择一个按键，也可以输入自己的按键。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `system_bridge.send_keypress`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: system_bridge.send_keypress
  data:
    bridge: 1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d
    key: "a"
  response_variable: result
{% endexample %}

### YAML 中的选项

{% options_yaml %}
bridge:
  description: 要向其发送按键的 System Bridge 服务器的设备 ID。
  required: true
  type: string
key:
  description: >
    要按下的按键，例如 `a`、`enter` 或 `audio_play`。有关支持的
    完整按键列表，请参阅
    [按键文档](https://robotjs.dev/docs/syntax#keys)。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应会确认按下的按键，并包含以下字段：

- `id`：请求的 ID。
- `type`：结果类型，例如 `KEYBOARD_KEY_PRESSED`。
- `data`：发送的数据，例如按下的 `key`。
- `message`：人类可读的结果消息。

响应示例如下：

```yaml
id: abc123
type: KEYBOARD_KEY_PRESSED
data:
  key: a
message: Key pressed
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
