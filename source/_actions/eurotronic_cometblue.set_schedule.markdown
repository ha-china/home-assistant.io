---
title: "设置计划"
action: eurotronic_cometblue.set_schedule
domain: eurotronic_cometblue
description: 将计划推送到温控器。
since: "2026.7"
related_actions:
  - eurotronic_cometblue.get_schedule
---

**Eurotronic Comet Blue: Set schedule** 动作会将新的计划推送到 Eurotronic Comet Blue 温控器。

在计划生效的时间段内，设备会自动尝试达到**舒适（Comfort）**预设温度。
在非生效时间段，则使用**节能（Eco）**预设。

您可以为每天设置最多四个时间段。如果省略某一天，那天的计划将保持不变。如果为某天发送空列表，那天的计划将被清除。

时间段不能重叠。设备支持 10 分钟的间隔，因此其他时间会向下取整到之前的 10 分钟刻度。

{% include actions/ui_header.md %}

要从自动化或脚本中推送设备计划：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Eurotronic Comet Blue: Set schedule**。
6. 选择您要控制的对象。在**按目标**下（参见[目标](#targets)），选择一个或多个温控器。
7. 为每一天设置所需的计划。
8. 选择**保存**。

### 用户界面中的选项

对于每一天，通过输入开始时间和结束时间来添加一个或多个供暖时段。

{% options_ui %}
Monday:
  description: "周一的供暖时间段。最多可设置 4 个供暖时间。"
Tuesday:
  description: "周二的供暖时间段。最多可设置 4 个供暖时间。"
Wednesday:
  description: "周三的供暖时间段。最多可设置 4 个供暖时间。"
Thursday:
  description: "周四的供暖时间段。最多可设置 4 个供暖时间。"
Friday:
  description: "周五的供暖时间段。最多可设置 4 个供暖时间。"
Saturday:
  description: "周六的供暖时间段。最多可设置 4 个供暖时间。"
Sunday:
  description: "周日的供暖时间段。最多可设置 4 个供暖时间。"
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `eurotronic_cometblue.set_schedule`。一个基本示例如下：

{% example %}
action: |
  action: eurotronic_cometblue.set_schedule
  target:
    entity_id: climate.kitchen
  data:
    monday:
      - from: "05:00"
        to: "07:00"
      - from: "16:00"
        to: "23:30"
{% endexample %}

这会更新 `climate.kitchen` 周一的计划。
该气候实体（climate entity）将在凌晨 5:00 到早上 7:00 之间，以及下午 4:00 到晚上 11:30 之间使用**舒适（Comfort）**预设。
由于未定义其他日期，它们的计划不会更改。

### YAML 中的选项

{% options_yaml %}
monday:
  description: >
    周一的供暖时段。使用 `from` 和 `to` 提供最多四个时间段。
  required: false
  type: list
tuesday:
  description: >
    周二的供暖时段。使用 `from` 和 `to` 提供最多四个时间段。
  required: false
  type: list
wednesday:
  description: >
    周三的供暖时段。使用 `from` 和 `to` 提供最多四个时间段。
  required: false
  type: list
thursday:
  description: >
    周四的供暖时段。使用 `from` 和 `to` 提供最多四个时间段。
  required: false
  type: list
friday:
  description: >
    周五的供暖时段。使用 `from` 和 `to` 提供最多四个时间段。
  required: false
  type: list
saturday:
  description: >
    周六的供暖时段。使用 `from` 和 `to` 提供最多四个时间段。
  required: false
  type: list
sunday:
  description: >
    周日的供暖时段。使用 `from` 和 `to` 提供最多四个时间段。
  required: false
  type: list
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Eurotronic Comet Blue thermostat" example="climate.kitchen" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
