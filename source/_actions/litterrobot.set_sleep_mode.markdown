---
title: "设置睡眠模式"
action: litterrobot.set_sleep_mode
domain: litterrobot
description: "设置 Litter-Robot 的睡眠模式和开始时间。"
---

**Whisker: 设置睡眠模式** 动作可为 Litter-Robot 开启或关闭睡眠模式。当睡眠模式启用后，Litter-Robot 会从你选择的时间开始，在 8 小时内不执行自动清洁循环。

这便于在夜间或你在附近时让设备保持安静，而无需在 Whisker 应用中更改设置。

{% include actions/ui_header.md %}

要从自动化或脚本中设置睡眠模式：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在其他内容调用它们时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Whisker: 设置睡眠模式**。
6. 在 **目标** 下，选择要控制的 Litter-Robot 实体。
7. 开启或关闭 **启用**，并可选择设置 **开始时间**。
8. 选择 **保存**。

{% include actions/targets.md domain="vacuum" %}

### UI 中的选项

{% options_ui %}
启用:
  description: 是否应启用睡眠模式。
  required: true
开始时间:
  description: Litter-Robot 进入睡眠模式并阻止自动清洁循环 8 小时的时间。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `litterrobot.set_sleep_mode`。基本示例如下：

{% example %}
action: |
  action: litterrobot.set_sleep_mode
  target:
    entity_id: vacuum.litter_robot_litter_box
  data:
    enabled: true
    start_time: "22:30:00"
{% endexample %}

这会在晚上 10:30 启用睡眠模式。

### YAML 中的选项

{% options_yaml %}
enabled:
  description: >
    是否应启用睡眠模式。
  required: true
  default: true
  type: boolean
start_time:
  description: >
    Litter-Robot 进入睡眠模式并阻止自动清洁循环 8 小时的时间。请根据你的 Home Assistant 时区，使用 24 小时格式
    `%H:%M:%S`，其中秒是可选的。例如，`22:30:00` 表示晚上 10:30。
  required: false
  type: string
{% endoptions_yaml %}

## 须知

- 通过此动作进行睡眠模式调度目前仅限于 Litter-Robot 3。要更改 Litter-Robot 4 的睡眠时间表，请使用 Whisker 应用。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
