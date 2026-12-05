---
title: "添加充电计划"
action: teslemetry.add_charge_schedule
domain: teslemetry
description: "为车辆添加或修改充电计划。"
related_actions:
  - teslemetry.remove_charge_schedule
  - teslemetry.add_precondition_schedule
  - teslemetry.set_scheduled_charging
---

**Teslemetry: Add charge schedule** 动作会为您的 Tesla 车辆创建一个基于位置的充电计划，或修改现有计划。计划会告诉车辆在停在特定地点时，在哪些日期和时间段进行充电。

例如，可以用它来设置在家或公司的定期充电，比如仅在工作日夜间电价低谷时段充电。要修改现有计划，请传入其计划 ID。

{% include actions/ui_header.md %}

要在自动化或脚本中添加充电计划：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Teslemetry: Add charge schedule**。
6. 选择要设置计划的 **Vehicle**。
7. 选择计划应运行的 **Days of week**。
8. 打开 **Enable**，使计划生效。
9. _可选_：设置计划的 **Location**、**Start time**、**End time** 和 **Name**。
10. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Vehicle:
  description: 要设置计划的车辆。
Days of week:
  description: 此计划运行的日期。可以选择多个日期。
Enable:
  description: 此计划是否应处于启用状态。
Location:
  description: 车辆必须所在的大致位置才能使用此计划。默认为您 Home Assistant 的位置。
  required: false
Start time:
  description: 计划开始的时间，例如 01:05 表示凌晨 1:05。
  required: false
End time:
  description: 计划结束的时间，例如 01:05 表示凌晨 1:05。
  required: false
One-time:
  description: 这是否为一次性计划。
  required: false
Schedule ID:
  description: 计划的 ID。使用现有 ID 可修改计划。
  required: false
Name:
  description: 计划的名称。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `teslemetry.add_charge_schedule`。一个基本示例如下：

{% example %}
action: |
  action: teslemetry.add_charge_schedule
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    days_of_week:
      - monday
      - tuesday
      - wednesday
      - thursday
      - friday
    enable: true
    start_time: "23:00"
    end_time: "05:00"
{% endexample %}

这会添加一个在工作日从晚上 11:00 运行到凌晨 5:00 的充电计划。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要设置计划的车辆的 ID。
  required: true
  type: string
days_of_week:
  description: >
    此计划运行的日期。使用小写的日期名称，例如 `monday` 或 `saturday`。
  required: true
  type: list
enable:
  description: >
    此计划是否应处于启用状态。
  required: true
  type: boolean
location:
  description: >
    车辆必须所在的大致位置才能使用此计划，以包含 `latitude` 和 `longitude` 的映射表示。默认为您 Home Assistant 的位置。
  required: false
  type: map
start_time:
  description: >
    计划开始的时间，格式为 `HH:MM`。
  required: false
  type: string
end_time:
  description: >
    计划结束的时间，格式为 `HH:MM`。
  required: false
  type: string
one_time:
  description: >
    这是否为一次性计划。
  required: false
  type: boolean
  default: false
id:
  description: >
    计划的 ID。使用现有 ID 可修改计划。
  required: false
  type: integer
name:
  description: >
    计划的名称。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
