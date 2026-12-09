---
title: "获取预报"
action: stookwijzer.get_forecast
domain: stookwijzer
response: required
description: "从 Stookwijzer 获取建议预报。"
---

**Stookwijzer: Get forecast** 动作会获取 Stookwijzer 建议预报，并将其作为[响应数据](/home-assistant/docs/automation/action/#action-response-data)返回。

当您希望自动化或模板读取即将到来的 Stookwijzer 建议时，此功能非常有用，例如用于决定当天晚些时候是否点燃木柴火。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体（entity）或标签。相反，您可以通过 **Stookwijzer instance** 选项选择要查询的 Stookwijzer 实例。

{% include actions/ui_header.md %}

要在自动化或脚本中获取预报：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Stookwijzer: Get forecast**。
6. 选择要从中获取预报的 **Stookwijzer instance**。
7. 在 **Response variable** 字段中，输入一个用于存储预报的名称，例如 `stookwijzer_forecast`。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Stookwijzer instance:
  description: 要从中获取预报的 Stookwijzer 实例。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `stookwijzer.get_forecast`。由于此动作会返回响应，请使用 `response_variable` 来捕获结果。一个基本示例如下：

{% example %}
action: |
  action: stookwijzer.get_forecast
  data:
    config_entry_id: 1b4a46c6d0f3406c80d275f5b0c6483b
  response_variable: stookwijzer_forecast
{% endexample %}

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要从中获取预报的 Stookwijzer 配置条目的 ID。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含一个 `forecast` 字段。`forecast` 是一个建议条目列表，每个条目包含以下字段：

- `datetime`: 预报建议的时间，例如 `2025-02-12T17:00:00+01:00`。
- `advice`: 预报的建议代码，例如 `code_yellow`。
- `final`: 该建议是最终结果还是仍可能变化，取值为 `true` 或 `false`。

一个响应示例如下：

```yaml
forecast:
  - datetime: "2025-02-12T17:00:00+01:00"
    advice: code_yellow
    final: true
  - datetime: "2025-02-12T23:00:00+01:00"
    advice: code_yellow
    final: true
  - datetime: "2025-02-13T05:00:00+01:00"
    advice: code_orange
    final: false
  - datetime: "2025-02-13T11:00:00+01:00"
    advice: code_red
    final: false
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
