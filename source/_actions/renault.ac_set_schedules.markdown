---
title: "更新空调时间表"
action: renault.ac_set_schedules
domain: renault
description: "更新 Renault 车辆的空调时间表。"
related_actions:
  - renault.ac_start
  - renault.ac_cancel
---

使用此动作更新 Renault 车辆的空调时间表，让车内在您选择的时间达到适宜温度。您可以在一次调用中更新一个或多个时间表。

空调控制可能需要有效的订阅，例如 *Pack EV Remote Control*，并且并非所有车辆都支持。

{% include actions/ui_header.md %}

要从自动化或脚本中更新空调时间表：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索动作 **Renault: Update A/C schedule** 并选择它。
6. 在 **车辆** 字段中选择车辆，并输入 **时间表**。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Vehicle:
  description: 要向其发送命令的 Renault 车辆。
Schedules:
  description: 要设置的一个或多个时间表。结构请参见[须知](#good-to-know)。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `renault.ac_set_schedules`。一个基本示例如下：

{% example %}
action: |
  action: renault.ac_set_schedules
  data:
    vehicle: abcde1234567890abcde1234567890ab
    schedules:
      - id: 1
        activated: true
        monday:
          readyAtTime: "T12:00Z"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
vehicle:
  description: 要向其发送命令的 Renault 车辆 ID。
  required: true
  type: string
schedules:
  description: 要设置的一个或多个时间表。结构请参见[须知](#good-to-know)。
  required: true
  type: list
{% endoptions_yaml %}

此动作不支持目标。请通过 **车辆** 字段选择车辆。

## 须知

`schedules` 选项接受一个或多个时间表，它们会在同一次调用中全部设置。每个时间表是一个包含以下键的映射：

- `id`：必填。时间表编号，根据车辆不同，范围为 1 到 5。
- `activated`：可选。该时间表是否启用。如果省略，则保留当前设置。
- `monday` 到 `sunday`：可选。每天的时间表。如果省略某一天，则保留其当前设置。如果将某一天设置为空值，则清除其设置。设置某一天时，必须包含一个 UTC 时间的 `readyAtTime` 键，格式为 `THH:MMZ`。

```yaml
- id: 1
  activated: true
  monday:
    readyAtTime: "T12:00Z"
- id: 2
  activated: false
  monday:
    readyAtTime: "T12:00Z"
  tuesday:
    readyAtTime: "T12:00Z"
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
