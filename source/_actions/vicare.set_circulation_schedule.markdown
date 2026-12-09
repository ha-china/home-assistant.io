---
title: "设置生活热水循环计划"
action: vicare.set_circulation_schedule
domain: vicare
description: "设置生活热水循环泵的计划。"
related_actions:
  - vicare.get_circulation_schedule
---

使用此动作配置 Viessmann 设备上生活热水（<abbr title="domestic hot water">DHW</abbr>）循环泵的每周计划。循环泵让热水在管道中保持流动，从而更快地到达水龙头，但会增加能耗，因此大多数人只在实际需要即热式热水的时段运行它。

{% include actions/ui_header.md %}

要从自动化或脚本中设置循环计划：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在创建新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 选择您要控制的设备。在 **按目标** 下（参见[目标](#targets)），选择您的 Viessmann 设备的热水器实体（entity）。
6. 在该目标显示的动作中，选择 **设置循环计划**。
7. 对于您要更改的每一天，添加该天的时间段。未填写的日期将保留其当前计划。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Monday:
  description: 周一的循环时间段。每个时间段包含一个 **from**（开始）时间、一个 **to**（结束）时间和一个 **mode**（模式）。详情参见[须知](#good-to-know)。如果省略，周一将保留其当前计划。
  required: false
Tuesday:
  description: 周二的循环时间段。如果省略，周二将保留其当前计划。
  required: false
Wednesday:
  description: 周三的循环时间段。如果省略，周三将保留其当前计划。
  required: false
Thursday:
  description: 周四的循环时间段。如果省略，周四将保留其当前计划。
  required: false
Friday:
  description: 周五的循环时间段。如果省略，周五将保留其当前计划。
  required: false
Saturday:
  description: 周六的循环时间段。如果省略，周六将保留其当前计划。
  required: false
Sunday:
  description: 周日的循环时间段。如果省略，周日将保留其当前计划。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `vicare.set_circulation_schedule`。每个星期字段都是该天的时间段列表。一个基本示例如下：

{% example %}
action: |
  action: vicare.set_circulation_schedule
  target:
    entity_id: water_heater.main_water_heater
  data:
    monday:
      - from: "06:00"
        to: "22:00"
        mode: "on"
    sunday: []
{% endexample %}

这会在周一从早上 6:00 到晚上 10:00 运行循环泵，并在周日将其关闭。其他所有日期保留其当前计划。

### YAML 中的选项

{% options_yaml %}
monday:
  description: >
    周一的循环时间段。每个时间段所需的字段参见[须知](#good-to-know)。
    如果省略，周一将保留其当前计划。
  required: false
  type: list
tuesday:
  description: >
    周二的循环时间段。如果省略，周二将保留其当前计划。
  required: false
  type: list
wednesday:
  description: >
    周三的循环时间段。如果省略，周三将保留其当前计划。
  required: false
  type: list
thursday:
  description: >
    周四的循环时间段。如果省略，周四将保留其当前计划。
  required: false
  type: list
friday:
  description: >
    周五的循环时间段。如果省略，周五将保留其当前计划。
  required: false
  type: list
saturday:
  description: >
    周六的循环时间段。如果省略，周六将保留其当前计划。
  required: false
  type: list
sunday:
  description: >
    周日的循环时间段。如果省略，周日将保留其当前计划。
  required: false
  type: list
{% endoptions_yaml %}

{% include actions/targets.md domain="water_heater" %}

## 须知

每天列表中的每个时间段包含以下字段：

- `from`：必填。泵开启的时间，例如 `06:00` 或 `06:10`。时间必须以 10 分钟为间隔。
- `to`：必填。泵关闭的时间，以 10 分钟为间隔。一天结束时使用 `00:00` 或 `24:00`。它必须晚于 `from`。
- `mode`：必填。此时间段的循环模式：`on`（泵持续运行）、`cycles_5_25`（运行 5 分钟，停止 25 分钟）或 `cycles_5_10`（运行 5 分钟，停止 10 分钟）。在 UI 中，它们显示为 **On**、**5/25 cycles** 和 **5/10 cycles**。您的设备支持哪些模式因型号而异。如果您使用了设备不支持的模式，该动作将失败，错误消息会列出它支持的模式。

要关闭某一天的循环，请为该天传入一个空列表，例如 `sunday: []`。

每天的最大时间段数量取决于您的设备。如果超出限制，该动作将失败，错误消息来自您的设备。

要查看当前计划，请使用[获取循环计划](/home-assistant/actions/vicare.get_circulation_schedule/)动作。其响应以实体 ID 为键，每个热水器的值使用与此动作相同的格式。要恢复已保存的计划，请仅将该值作为 `data` 传入，例如 {% raw %}`data: "{{ saved['water_heater.main_water_heater'] }}"`{% endraw %}，而不是整个响应。

并非所有设备都有循环泵。如果您的设备没有，该动作将失败，并显示设备不支持生活热水循环计划的错误。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：周末关闭循环

此自动化在每周五晚上关闭周六和周日的循环泵，例如当您周末通常不在家时。工作日的计划保持不变。

- **触发器**：时间
  - **时间**：`20:00:00`
  - **星期**：周五
- **动作**：Viessmann ViCare：设置循环计划
  - **目标**：主热水器
  - **周六** 和 **周日**：已选中，无时间段

{% details "显示示例 YAML" %}

{% example %}
automation: |
  alias: "Turn off circulation on weekends"
  triggers:
    - trigger: time
      at: "20:00:00"
      weekday: fri
  actions:
    - action: vicare.set_circulation_schedule
      target:
        entity_id: water_heater.main_water_heater
      data:
        saturday: []
        sunday: []
{% endexample %}

{% enddetails %}

### 自动化：恢复周末计划

此自动化在每周一早上恢复周末的循环计划，以便泵在下一个周末再次运行。请调整时间以匹配您希望泵运行的时段。

- **触发器**：时间
  - **时间**：`06:00:00`
  - **星期**：周一
- **动作**：Viessmann ViCare：设置循环计划
  - **目标**：主热水器
  - **周六** 和 **周日**：一个时间段，从早上 8:00 到晚上 10:00，模式为 `on`

{% details "显示示例 YAML" %}

{% example %}
automation: |
  alias: "Restore weekend circulation schedule"
  triggers:
    - trigger: time
      at: "06:00:00"
      weekday: mon
  actions:
    - action: vicare.set_circulation_schedule
      target:
        entity_id: water_heater.main_water_heater
      data:
        saturday:
          - from: "08:00"
            to: "22:00"
            mode: "on"
        sunday:
          - from: "08:00"
            to: "22:00"
            mode: "on"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
