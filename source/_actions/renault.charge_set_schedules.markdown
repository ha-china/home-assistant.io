---
title: "更新充电计划"
action: renault.charge_set_schedules
domain: renault
description: "更新 Renault 车辆的充电计划。"
related_actions:
  - renault.charge_start
---

使用此动作更新 Renault 车辆的充电计划，使其在您选择的时间充电，例如在电价低谷时段。您可以在一次调用中更新一个或多个计划。

充电控制可能需要有效的订阅，例如 *Pack EV Remote Control*，并且并非所有车辆都支持。

{% include actions/ui_header.md %}

要从自动化或脚本中更新充电计划：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索动作 **Renault: Update charge schedule** 并选择它。
6. 在 **Vehicle** 字段中选择车辆，并输入 **Schedules**。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Vehicle:
  description: 要向其发送命令的 Renault 车辆。
Schedules:
  description: 要设置的一个或多个计划。结构请参见[须知](#good-to-know)。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `renault.charge_set_schedules`。一个基本示例如下：

{% example %}
action: |
  action: renault.charge_set_schedules
  data:
    vehicle: abcde1234567890abcde1234567890ab
    schedules:
      - id: 1
        activated: true
        monday:
          startTime: "T12:00Z"
          duration: 15
{% endexample %}

### YAML 中的选项

{% options_yaml %}
vehicle:
  description: 要向其发送命令的 Renault 车辆的 ID。
  required: true
  type: string
schedules:
  description: 要设置的一个或多个计划。结构请参见[须知](#good-to-know)。
  required: true
  type: list
{% endoptions_yaml %}

此动作不支持目标。请通过 **Vehicle** 字段选择车辆。

## 须知

`schedules` 选项接受一个或多个计划，它们会在同一次调用中全部设置。每个计划是一个包含以下键的映射：

- `id`：必填。计划编号，从 1 到 5，具体取决于车辆。
- `activated`：可选。该计划是否启用。如果省略，则保留当前设置。
- `monday` 到 `sunday`：可选。每天的计划。如果省略某一天，则保留其当前设置。如果将某一天设置为空值，则清除其设置。设置某一天时，必须包含一个 UTC 时间的 `startTime` 键（格式为 `THH:MMZ`）和一个以分钟为单位的 `duration` 键。

```yaml
- id: 1
  activated: true
  monday:
    startTime: "T12:00Z"
    duration: 15
- id: 2
  activated: false
  monday:
    startTime: "T12:00Z"
    duration: 15
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
