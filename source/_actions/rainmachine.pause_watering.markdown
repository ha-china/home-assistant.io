---
title: "暂停所有浇水"
action: rainmachine.pause_watering
domain: rainmachine
description: "暂停所有浇水活动若干秒。"
related_actions:
  - rainmachine.unpause_watering
  - rainmachine.stop_all
  - rainmachine.restrict_watering
---

**RainMachine: Pause all watering** 动作会暂停 RainMachine 控制器上的所有浇水活动，持续设定的秒数。暂停结束后，之前的浇水活动会自动恢复。

这适用于短暂的中断，例如您在花园里时暂停洒水器，而无需更改底层的时间表。

{% include actions/ui_header.md %}

要从自动化或脚本中暂停浇水：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **RainMachine: Pause all watering**。
6. 选择 **Controller** 并输入暂停的 **Duration**（以秒为单位）。
7. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Controller:
  description: 要暂停其浇水活动的控制器。
  required: true
Duration:
  description: 暂停浇水的时长，以秒为单位。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `rainmachine.pause_watering`。一个基本示例如下：

{% example %}
action: |
  action: rainmachine.pause_watering
  data:
    device_id: 4de41b1e3d8f0b6e3c0e2a3b1f5a7c9d
    seconds: 600
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要暂停其浇水活动的控制器。
  required: true
  type: string
seconds:
  description: >
    暂停浇水的时长，以秒为单位。
  required: true
  type: integer
{% endoptions_yaml %}

## 了解更多

- 控制器最多可暂停 12 小时（43200 秒）。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
