---
title: "开始会话"
action: saunum.start_session
domain: saunum
description: "以自定义时长、目标温度和风扇运行时长启动桑拿会话。"
---

使用此动作以自定义时长、目标温度和风扇运行时长启动桑拿会话。它比气候（climate）实体提供更细粒度的控制，让您可以在一次调用中设置所有会话参数。

{% include actions/ui_header.md %}

要从自动化或脚本中启动桑拿会话：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **那么执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Saunum: Start session**。
6. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您的 Saunum 气候实体。
7. 可选：设置 **时长**、**目标温度** 和 **风扇时长**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Duration:
  description: 桑拿会话运行的时长。默认为 2 小时。
  required: false
Target temperature:
  description: 以摄氏度为单位的温度。必须在 40 到 100 之间。默认为 80。
  required: false
Fan duration:
  description: 风扇运行的时长。默认为 10 分钟。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `saunum.start_session`。一个基本示例如下：

{% example %}
action: |
  action: saunum.start_session
  target:
    entity_id: climate.saunum_leil
  data:
    duration:
      hours: 2
    target_temperature: 80
    fan_duration:
      minutes: 10
{% endexample %}

这将以 80°C 启动一个两小时的会话，风扇在前 10 分钟运行。

### YAML 中的选项

{% options_yaml %}
duration:
  description: >
    桑拿会话运行的时长。接受包含 `hours`、
    `minutes` 和 `seconds` 键的时长对象。默认为 2 小时。
  required: false
  type: time
target_temperature:
  description: >
    以摄氏度为单位的温度。必须在 40 到 100 之间。
    默认为 80。
  required: false
  type: integer
fan_duration:
  description: >
    风扇运行的时长。接受包含 `hours`、`minutes`
    和 `seconds` 键的时长对象。默认为 10 分钟。
  required: false
  type: time
{% endoptions_yaml %}

{% include actions/targets.md domain="climate" %}

## 了解更多

- 当桑拿房门打开时，您无法启动桑拿会话。控制单元会作为安全措施阻止加热。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
