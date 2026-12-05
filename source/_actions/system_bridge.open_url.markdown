---
title: "打开 URL"
action: system_bridge.open_url
domain: system_bridge
response: optional
description: "使用默认应用程序在 System Bridge 服务器上打开 URL。"
related_actions:
  - system_bridge.open_path
---

**System Bridge: Open URL** 操作使用默认应用程序（例如默认 Web 浏览器）在 System Bridge 服务器上打开 URL。

{% include actions/ui_header.md %}

要从自动化或脚本中打开 URL：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create** 以开始创建新的自动化或脚本。
3. 如果您要设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中，搜索并选择 **System Bridge: Open URL**。
6. 选择 **Bridge** 服务器，并输入要打开的 **URL**。
7. 选择 **Save**。

此操作不支持目标。在 UI 中，您需要通过 **Bridge** 字段选择 System Bridge 服务器，而不是选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Bridge:
  description: 要连接的 System Bridge 服务器。
  required: true
URL:
  description: 要打开的 URL。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作为 `system_bridge.open_url`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: system_bridge.open_url
  data:
    bridge: 1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d
    url: "https://www.home-assistant.io"
  response_variable: result
{% endexample %}

### YAML 中的选项

{% options_yaml %}
bridge:
  description: 要连接的 System Bridge 服务器的设备 ID。
  required: true
  type: string
url:
  description: 要打开的 URL。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应会确认已打开的 URL，并包含以下字段：

- `id`：请求的 ID。
- `type`：结果类型，例如 `OPENED`。
- `data`：已发送的数据，例如已打开的 `url`。
- `message`：人类可读的结果消息。

响应的示例如下：

```yaml
id: abc123
type: OPENED
data:
  url: https://www.home-assistant.io
message: URL opened
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
