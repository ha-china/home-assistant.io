---
title: "检查日期"
action: workday.check_date
domain: workday
response: required
description: "检查给定日期是否为工作日。"
---

使用此动作（action）根据您为 Workday 传感器配置的工作日和节假日，检查某个特定日期是否为工作日。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中检查某个日期：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您的 Workday 传感器。
6. 在该目标显示的动作中，在 **Workday** 下，选择 **Check date**。
7. 设置您想要检查的 **Date**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Date:
  description: 要检查的日期，例如 2023-12-25。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `workday.check_date`。将结果存储在一个响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: workday.check_date
  target:
    entity_id: binary_sensor.workday
  data:
    check_date: "2023-12-25"
  response_variable: check_date
{% endexample %}

这会检查 2023-12-25 对于 `binary_sensor.workday` 是否为工作日。

### YAML 中的选项

{% options_yaml %}
check_date:
  description: 要检查的日期，例如 2023-12-25。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Workday binary sensor" example="binary_sensor.workday" %}

## 响应数据

{% include actions/response.md %}

此动作返回一个 `workday` 字段，当该日期是工作日时为 `true`，否则为 `false`。

响应的简化示例如下：

```yaml
binary_sensor.workday:
  workday: true
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
