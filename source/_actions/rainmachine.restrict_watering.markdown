---
title: "限制所有浇水"
action: rainmachine.restrict_watering
domain: rainmachine
description: "在指定时间段内禁止启动所有浇水活动。"
related_actions:
  - rainmachine.unrestrict_watering
  - rainmachine.pause_watering
---

**RainMachine: Restrict all watering** 动作会在设定的时间段内阻止 RainMachine 控制器启动任何浇水。暂停会中断正在进行的活动，而限制则不同，它会阻止新的浇水开始。

当你确定一段时间内不应进行浇水时，这会很有帮助，例如在户外活动期间或你在花园里劳作时。

{% include actions/ui_header.md %}

要从自动化或脚本中限制浇水：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们会在被其他对象调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **RainMachine: Restrict all watering**。
6. 选择 **Controller** 并输入 **Duration**。
7. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Controller:
  description: 应限制其浇水活动的控制器。
  required: true
Duration:
  description: 限制启动浇水的时间段，例如 01:00:00。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `rainmachine.restrict_watering`。一个基本示例如下：

{% example %}
action: |
  action: rainmachine.restrict_watering
  data:
    device_id: 4de41b1e3d8f0b6e3c0e2a3b1f5a7c9d
    duration: "01:00:00"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    应限制其浇水活动的控制器。
  required: true
  type: string
duration:
  description: >
    限制启动浇水的时间段，例如
    01:00:00。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
