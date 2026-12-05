---
title: "设置热水时间表"
action: bsblan.set_hot_water_schedule
domain: bsblan
description: "为 BSB-LAN 设备设置热水加热时间表。"
related_actions:
  - bsblan.sync_time
---

使用此动作（action）为您的 BSB-LAN 设备设置热水加热时间表。每周的每一天都可以有一个或多个启用热水加热的时间段。您只需设置想要更改的日期。

这在自动化（automation）中非常实用，例如根据季节在冬季和夏季加热时间表之间切换。

{% include actions/ui_header.md %}

要从自动化或脚本（script）中设置热水时间表：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **BSB-LAN: Set hot water schedule**。
6. 选择要配置的 **设备**。
7. 对于每个想要更改的日期，添加一个或多个带有开始和结束时间的时间段。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要配置的 BSB-LAN 设备。
  required: true
Monday time slots:
  description: 周一的时间段。可为一天中不同的加热时段添加多个时间段。
  required: false
Tuesday time slots:
  description: 周二的时间段。
  required: false
Wednesday time slots:
  description: 周三的时间段。
  required: false
Thursday time slots:
  description: 周四的时间段。
  required: false
Friday time slots:
  description: 周五的时间段。
  required: false
Saturday time slots:
  description: 周六的时间段。
  required: false
Sunday time slots:
  description: 周日的时间段。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `bsblan.set_hot_water_schedule`。每一天的时间段是一个时间段列表，其中每个时间段都有一个 `start_time` 和一个 `end_time`。一个基本示例如下所示：

{% example %}
action: |
  action: bsblan.set_hot_water_schedule
  data:
    device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    monday_slots:
      - start_time: "06:00:00"
        end_time: "08:00:00"
      - start_time: "17:00:00"
        end_time: "21:00:00"
{% endexample %}

这为周一设置了两个加热时段，其他日期保持不变。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要配置的 BSB-LAN 设备。
  required: true
  type: string
monday_slots:
  description: >
    周一的时间段。每个时间段都有一个 `start_time` 和一个
    `end_time`。可为一天中不同的加热时段添加多个时间段。
  required: false
  type: list
tuesday_slots:
  description: >
    周二的时间段。
  required: false
  type: list
wednesday_slots:
  description: >
    周三的时间段。
  required: false
  type: list
thursday_slots:
  description: >
    周四的时间段。
  required: false
  type: list
friday_slots:
  description: >
    周五的时间段。
  required: false
  type: list
saturday_slots:
  description: >
    周六的时间段。
  required: false
  type: list
sunday_slots:
  description: >
    周日的时间段。
  required: false
  type: list
{% endoptions_yaml %}

## 了解更多

- 您只需设置想要更改的日期。未设置的日期将保留其当前时间表。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 设置工作日和周末时间表

此示例为工作日设置一个时间表，为周末设置另一个不同的时间表。

{% details "YAML example for a weekday and weekend schedule" %}

{% example %}
action: |
  action: bsblan.set_hot_water_schedule
  data:
    device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    monday_slots:
      - start_time: "06:00:00"
        end_time: "08:00:00"
      - start_time: "17:00:00"
        end_time: "21:00:00"
    tuesday_slots:
      - start_time: "06:00:00"
        end_time: "08:00:00"
      - start_time: "17:00:00"
        end_time: "21:00:00"
    wednesday_slots:
      - start_time: "06:00:00"
        end_time: "08:00:00"
      - start_time: "17:00:00"
        end_time: "21:00:00"
    thursday_slots:
      - start_time: "06:00:00"
        end_time: "08:00:00"
      - start_time: "17:00:00"
        end_time: "21:00:00"
    friday_slots:
      - start_time: "06:00:00"
        end_time: "08:00:00"
      - start_time: "17:00:00"
        end_time: "21:00:00"
    saturday_slots:
      - start_time: "08:00:00"
        end_time: "22:00:00"
    sunday_slots:
      - start_time: "08:00:00"
        end_time: "22:00:00"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
