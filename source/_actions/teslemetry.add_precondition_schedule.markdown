---
title: "添加预热计划"
action: teslemetry.add_precondition_schedule
domain: teslemetry
description: "为车辆添加或修改预热计划。"
related_actions:
  - teslemetry.remove_precondition_schedule
  - teslemetry.add_charge_schedule
  - teslemetry.set_scheduled_departure
---

**Teslemetry: Add precondition schedule** 动作会为您的 Tesla 车辆创建一个基于位置的预热计划，或修改现有计划。预热可以加热电池以提升性能，并加热或冷却座舱，使车辆在您所选日期的指定时间前保持舒适。

您可以用它让座舱为您的日常安排做好准备，例如在工作日早晨出门上班前进行预热。要修改现有计划，请传入其计划 ID。

{% include actions/ui_header.md %}

要在自动化或脚本中添加预热计划：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Teslemetry: Add precondition schedule**。
6. 选择要设置计划的 **车辆**。
7. 选择计划应在哪些 **星期几** 运行。
8. 打开 **启用**，使计划生效。
9. 设置车辆应准备就绪的 **预热时间**。
10. *可选*：为计划设置 **位置** 和 **名称**。
11. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Vehicle:
  description: 要设置计划的车辆。
Days of week:
  description: 此计划运行的日期。您可以选择多天。
Enable:
  description: 此计划是否应处于启用状态。
Location:
  description: 车辆必须所处的近似位置才能使用此计划。默认为您的 Home Assistant 位置。
  required: false
Precondition time:
  description: 车辆应完成预热的时间，例如 01:05 表示凌晨 1:05。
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

在 YAML 中，此动作写作 `teslemetry.add_precondition_schedule`。一个基本示例如下：

{% example %}
action: |
  action: teslemetry.add_precondition_schedule
  data:
    device_id: 0d462c0c4c0b064b1a91cdbd1ffcbd31
    days_of_week:
      - monday
      - tuesday
      - wednesday
      - thursday
      - friday
    enable: true
    precondition_time: "07:30"
{% endexample %}

这会使座舱在工作日早上 7:30 前完成预热。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要设置计划的车辆 ID。
  required: true
  type: string
days_of_week:
  description: >
    此计划运行的日期。使用小写的星期名称，例如 `monday` 或 `saturday`。
  required: true
  type: list
enable:
  description: >
    此计划是否应处于启用状态。
  required: true
  type: boolean
location:
  description: >
    车辆必须所处的近似位置才能使用此计划，以包含 `latitude` 和 `longitude` 的映射表示。默认为您的 Home Assistant 位置。
  required: false
  type: map
precondition_time:
  description: >
    车辆应完成预热的时间，格式为 `HH:MM`。
  required: true
  type: string
id:
  description: >
    计划的 ID。使用现有 ID 可修改计划。
  required: false
  type: integer
one_time:
  description: >
    这是否为一次性计划。
  required: false
  type: boolean
  default: false
name:
  description: >
    计划的名称。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
