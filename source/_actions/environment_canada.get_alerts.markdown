---
title: "获取预警"
action: environment_canada.get_alerts
domain: environment_canada
response: required
description: "获取某个 Environment Canada 位置的当前天气预警。"
related_actions:
  - environment_canada.get_forecasts
  - environment_canada.get_precipitation_forecast
  - environment_canada.set_radar_type
---

使用此动作可获取你某个 Environment Canada 位置的当前天气预警，例如警告、监视、建议、声明和结束通知。

例如，你可以使用返回结果发送包含当前警告详细信息的通知。

{% include actions/ui_header.md %}

要从自动化或脚本中获取预警：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在受到其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Environment Canada: Get alerts**。
6. 选择要获取预警的 **Environment Canada 服务**。
7. 在 **响应变量** 字段中，输入用于存储数据的名称，例如 `alerts`。
8. 选择 **保存**。

此动作不支持目标。在界面中，不会提示你选择区域、设备、实体或标签。

### 界面中的选项

{% options_ui %}
Environment Canada service:
  description: 要获取预警的 Environment Canada 位置。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `environment_canada.get_alerts`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: environment_canada.get_alerts
  data:
    config_entry_id: 1b4ba1c4d8f5e3a29c6e7d2f0a3b8c91
  response_variable: alerts
{% endexample %}

这会将所选位置的当前预警存储在 `alerts` 中。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要获取预警的 Environment Canada 位置。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应是一个以预警类别为键的映射。每个类别包含该类别当前处于活动状态的预警列表：

- `warnings`：活动中的警告。
- `watches`：活动中的监视。
- `advisories`：活动中的建议。
- `statements`：活动中的声明。
- `endings`：最近结束的预警。

没有活动预警的类别包含空列表。每个预警项通过 `title`、`date`、`alert_colour_level` 和 `expiry_time` 等字段描述该预警。

```yaml
warnings:
  - title: Snowfall warning in effect
    date: "2024-01-01T12:00:00+00:00"
    alert_colour_level: red
    expiry_time: "2024-01-02T00:00:00+00:00"
watches: []
advisories: []
statements: []
endings: []
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
