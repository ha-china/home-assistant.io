---
title: "开关设置电源模式"
action: xiaomi_miio.switch_set_power_mode
domain: xiaomi_miio
description: "设置小米插线板的电源模式。"
related_actions:
  - xiaomi_miio.switch_set_power_price
---

**Xiaomi Home: 开关设置电源模式** 动作用于设置小米插线板的电源模式。此动作仅适用于支持电源模式的插线板。

{% include actions/ui_header.md %}

要在自动化或脚本中设置电源模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Xiaomi Home: 开关设置电源模式**。
6. 选择 **模式**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，请使用 **实体 ID** 字段来选择要操作的小米插线板。如果留空，该动作将应用于所有插线板。

### 用户界面中的选项

{% options_ui %}
Entity ID:
  description: 要操作的小米插线板。如果留空，则会影响所有插线板。
Mode:
  description: "要设置的电源模式。可选择 green（绿色）或 normal（普通）。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `xiaomi_miio.switch_set_power_mode`。一个基本示例如下：

{% example %}
action: |
  action: xiaomi_miio.switch_set_power_mode
  data:
    entity_id: switch.power_strip
    mode: green
{% endexample %}

这会将 `switch.power_strip` 设置为绿色电源模式。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 要操作的小米插线板。如果省略此项，则会影响所有插线板。
  required: false
  type: [string, list]
mode:
  description: "要设置的电源模式。可选择 green（绿色）或 normal（普通）。"
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
