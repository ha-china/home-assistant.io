---
title: "停止所有浇水"
action: rainmachine.stop_all
domain: rainmachine
description: "停止所有浇水活动。"
related_actions:
  - rainmachine.pause_watering
  - rainmachine.stop_program
  - rainmachine.stop_zone
---

**RainMachine: 停止所有浇水**动作会停止 RainMachine 控制器上当前正在运行的所有浇水活动。当您想一次性停止所有程序和区域，而不是逐个停止时，可以使用它。

{% include actions/ui_header.md %}

要在自动化或脚本中停止所有浇水：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **RainMachine: 停止所有浇水**。
6. 选择 **控制器**。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Controller:
  description: 需要停止其浇水活动的控制器。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `rainmachine.stop_all`。基本示例如下：

{% example %}
action: |
  action: rainmachine.stop_all
  data:
    device_id: 4de41b1e3d8f0b6e3c0e2a3b1f5a7c9d
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    需要停止其浇水活动的控制器。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
