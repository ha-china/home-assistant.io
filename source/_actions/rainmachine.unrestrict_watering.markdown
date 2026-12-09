---
title: "解除所有浇水限制"
action: rainmachine.unrestrict_watering
domain: rainmachine
description: "移除所有浇水限制。"
related_actions:
  - rainmachine.restrict_watering
---

**RainMachine: Unrestrict all watering** 动作会移除之前通过[限制所有浇水](/home-assistant/actions/rainmachine.restrict_watering/)在 RainMachine 控制器上设置的所有浇水限制。此后，浇水将根据控制器的计划重新开始。

{% include actions/ui_header.md %}

要从自动化或脚本中移除浇水限制：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **RainMachine: Unrestrict all watering**。
6. 选择 **Controller**。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Controller:
  description: 需要解除浇水活动限制的控制器。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `rainmachine.unrestrict_watering`。一个基本示例如下：

{% example %}
action: |
  action: rainmachine.unrestrict_watering
  data:
    device_id: 4de41b1e3d8f0b6e3c0e2a3b1f5a7c9d
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    需要解除浇水活动限制的控制器。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
