---
title: "设置热水器配置文件"
action: osoenergy.set_profile
domain: osoenergy
description: "设置 OSO Energy 热水器的温度配置文件。"
related_actions:
  - osoenergy.get_profile
---

使用此动作设置热水器的温度配置文件。您需要按照本地时间为一天中的每个小时设置目标温度。每个温度必须在 10 到 75 摄氏度之间。

您只需提供想要更改的小时。未提供的小时将保持其当前值。

{% include actions/ui_header.md %}

要从自动化或脚本中设置热水器配置文件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要设置的热水器。
6. 在该目标显示的动作中，在 **OSO Energy** 下，选择 **Set heater profile**。
7. 为每个想要更改的小时设置目标温度。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Hour 00:
  description: 本地时间 00:00 的目标温度，单位为摄氏度。
  required: false
Hour 01:
  description: 本地时间 01:00 的目标温度，单位为摄氏度。
  required: false
Hour 02:
  description: 本地时间 02:00 的目标温度，单位为摄氏度。
  required: false
Hour 03:
  description: 本地时间 03:00 的目标温度，单位为摄氏度。
  required: false
Hour 04:
  description: 本地时间 04:00 的目标温度，单位为摄氏度。
  required: false
Hour 05:
  description: 本地时间 05:00 的目标温度，单位为摄氏度。
  required: false
Hour 06:
  description: 本地时间 06:00 的目标温度，单位为摄氏度。
  required: false
Hour 07:
  description: 本地时间 07:00 的目标温度，单位为摄氏度。
  required: false
Hour 08:
  description: 本地时间 08:00 的目标温度，单位为摄氏度。
  required: false
Hour 09:
  description: 本地时间 09:00 的目标温度，单位为摄氏度。
  required: false
Hour 10:
  description: 本地时间 10:00 的目标温度，单位为摄氏度。
  required: false
Hour 11:
  description: 本地时间 11:00 的目标温度，单位为摄氏度。
  required: false
Hour 12:
  description: 本地时间 12:00 的目标温度，单位为摄氏度。
  required: false
Hour 13:
  description: 本地时间 13:00 的目标温度，单位为摄氏度。
  required: false
Hour 14:
  description: 本地时间 14:00 的目标温度，单位为摄氏度。
  required: false
Hour 15:
  description: 本地时间 15:00 的目标温度，单位为摄氏度。
  required: false
Hour 16:
  description: 本地时间 16:00 的目标温度，单位为摄氏度。
  required: false
Hour 17:
  description: 本地时间 17:00 的目标温度，单位为摄氏度。
  required: false
Hour 18:
  description: 本地时间 18:00 的目标温度，单位为摄氏度。
  required: false
Hour 19:
  description: 本地时间 19:00 的目标温度，单位为摄氏度。
  required: false
Hour 20:
  description: 本地时间 20:00 的目标温度，单位为摄氏度。
  required: false
Hour 21:
  description: 本地时间 21:00 的目标温度，单位为摄氏度。
  required: false
Hour 22:
  description: 本地时间 22:00 的目标温度，单位为摄氏度。
  required: false
Hour 23:
  description: 本地时间 23:00 的目标温度，单位为摄氏度。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `osoenergy.set_profile`。一个基本示例如下：

{% example %}
action: |
  action: osoenergy.set_profile
  target:
    entity_id: water_heater.heater
  data:
    hour_06: 75
    hour_07: 75
    hour_18: 60
{% endexample %}

这会在早晨设置较高的目标温度，在傍晚设置较低的目标温度。

### YAML 中的选项

{% options_yaml %}
hour_00:
  description: >
    本地时间 00:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_01:
  description: >
    本地时间 01:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_02:
  description: >
    本地时间 02:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_03:
  description: >
    本地时间 03:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_04:
  description: >
    本地时间 04:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_05:
  description: >
    本地时间 05:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_06:
  description: >
    本地时间 06:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_07:
  description: >
    本地时间 07:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_08:
  description: >
    本地时间 08:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_09:
  description: >
    本地时间 09:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_10:
  description: >
    本地时间 10:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_11:
  description: >
    本地时间 11:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_12:
  description: >
    本地时间 12:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_13:
  description: >
    本地时间 13:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_14:
  description: >
    本地时间 14:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_15:
  description: >
    本地时间 15:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_16:
  description: >
    本地时间 16:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_17:
  description: >
    本地时间 17:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_18:
  description: >
    本地时间 18:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_19:
  description: >
    本地时间 19:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_20:
  description: >
    本地时间 20:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_21:
  description: >
    本地时间 21:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_22:
  description: >
    本地时间 22:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
hour_23:
  description: >
    本地时间 23:00 的目标温度，单位为摄氏度。
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="water_heater" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
