---
title: "重置滤芯寿命"
action: wemo.reset_filter_life
domain: wemo
description: "将 WeMo 加湿器的滤芯寿命重置为 100%。"
related_actions:
  - wemo.set_humidity
---

使用此操作将 Belkin WeMo（Holmes）智能加湿器的滤芯寿命重置回 100%。在更换加湿器滤芯后运行此操作。

{% include actions/ui_header.md %}

要在自动化（automation）或脚本（script）中重置滤芯寿命：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的设备。在 **By target** 下（参见 [Targets](#targets)），选择您想要控制的加湿器。
6. 在该目标显示的动作中，在 **Belkin WeMo** 下，选择 **Reset filter lifetime**。
7. 选择 **Save**。

### 界面中的选项

此操作除目标外没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `wemo.reset_filter_life`。一个基本示例如下：

{% example %}
action: |
  action: wemo.reset_filter_life
  target:
    entity_id: fan.bedroom_humidifier
{% endexample %}

这会将 `fan.bedroom_humidifier` 的滤芯寿命重置为 100%。

### YAML 中的选项

此操作除目标外没有其他附加 YAML 选项。

{% include actions/targets.md domain="fan" %}

## 了解更多

- 仅在您实际更换滤芯之后才运行此操作，以确保显示的滤芯寿命保持准确。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
