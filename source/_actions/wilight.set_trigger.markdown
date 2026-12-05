---
title: "设置触发器"
action: wilight.set_trigger
domain: wilight
description: "设置 WiLight 灌溉触发器计划。"
---

使用此动作设置 WiLight 灌溉触发器计划之一。

{% include actions/ui_header.md %}

要从自动化或脚本中设置 WiLight 触发器：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择 WiLight 浇水开关。
6. 在该目标显示的动作中，在 **WiLight** 下，选择 **设置触发器**。
7. 输入触发器索引和触发器规则。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Trigger index:
  description: 要设置的触发器槽位，从 1 到 4。
  required: true
Trigger rules:
  description: 8 字符的触发器规则字符串。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `wilight.set_trigger`。一个基本示例如下：

{% example %}
action: |
  action: wilight.set_trigger
  target:
    entity_id: switch.irrigation_watering
  data:
    trigger_index: 1
    trigger: "12707001"
{% endexample %}

这将为 `switch.irrigation_watering` 设置触发器槽位 1。

### YAML 中的选项

{% options_yaml %}
trigger_index:
  description: 要设置的触发器槽位，从 1 到 4。
  required: true
  type: integer
trigger:
  description: 8 字符的触发器规则字符串。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="switch" %}

## 触发器规则

触发器规则是一个由 `0` 到 `9` 的十进制字符组成的 8 字符字符串：

- 第 1 到第 3 个字符表示一个 0 到 127 之间的数字。该数字是表示星期几的位字段：1 表示星期日，2 表示星期一，4 表示星期二，8 表示星期三，16 表示星期四，32 表示星期五，64 表示星期六。使用 0 可使触发器仅在当天有效。
- 第 4 和第 5 个字符表示触发器的小时，从 0 到 23。
- 第 6 和第 7 个字符表示触发器的分钟，从 0 到 59。
- 第 8 个字符表示触发器是否启用。0 表示禁用，1 表示启用。

## 了解更多

此动作适用于 WiLight 浇水开关实体。

{% include actions/stuck.md %}

{% include actions/related.md %}
