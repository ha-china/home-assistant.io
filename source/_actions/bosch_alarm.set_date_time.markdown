---
title: "设置日期和时间"
action: bosch_alarm.set_date_time
domain: bosch_alarm
description: "在 Bosch 报警主机上设置日期和时间。"
---

使用此动作在您的 Bosch 报警主机上设置日期和时间。当您不提供日期和时间时，将使用您 Home Assistant 实例当前的日期和时间。

这非常方便，可以让主机上的时钟保持同步，例如通过自动化在停电后或按固定计划更新它。

{% include actions/ui_header.md %}

要从自动化或脚本中设置主机的日期和时间：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您要设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在别处调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Bosch Alarm: Set date & time**。
6. 选择要更新的主机的 **配置条目**。可选地，设置您想要的 **日期和时间**。
7. 选择 **保存**。

此动作不支持目标。在界面中，您不会被提示选择区域、设备、实体或标签。

### 界面中的选项

{% options_ui %}
Config entry:
  description: 要更新的 Bosch 报警主机。
  required: true
Date & time:
  description: 要设置的日期和时间。未提供时，使用当前的日期和时间。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `bosch_alarm.set_date_time`。一个基本示例如下：

{% example %}
action: |
  action: bosch_alarm.set_date_time
  data:
    config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    datetime: "2025-05-01T12:00:00"
{% endexample %}

这会将所选主机的日期和时间设置为给定的值。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要更新的 Bosch 报警主机。
  required: true
  type: string
datetime:
  description: >
    要设置的日期和时间。假定使用您 Home Assistant 实例的时区。
    未提供时，使用当前的日期和时间。
  required: false
  type: string
{% endoptions_yaml %}

## 须知

- 当您不提供日期和时间时，将使用您 Home Assistant 实例当前的日期和时间。
- 对于您提供的值，假定使用您 Home Assistant 实例的时区。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：保持主机时钟同步

Bosch 报警主机可能会随时间漂移。此自动化每晚将主机时钟重新同步到您的 Home Assistant 时间，因此主机始终显示正确的日期和时间。由于未提供日期和时间，因此使用当前的 Home Assistant 时间。

- **触发器**：时间
  - **在时间**：`04:00`
- **动作**：Bosch Alarm: Set date & time

{% details "每晚同步主机时钟的 YAML 示例" %}

{% example %}
automation: |
  alias: "Sync Bosch alarm panel clock"
  triggers:
    - trigger: time
      at: "04:00:00"
  actions:
    - action: bosch_alarm.set_date_time
      data:
        config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
