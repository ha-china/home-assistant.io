---
title: "开关设置电价"
action: xiaomi_miio.switch_set_power_price
domain: xiaomi_miio
description: "设置存储在小米插线板上的电价。"
related_actions:
  - xiaomi_miio.switch_set_power_mode
---

**Xiaomi Home: 开关设置电价** 动作会将电价存储到小米插线板上。插线板会使用该值来计算用电成本。

{% include actions/ui_header.md %}

要在自动化或脚本中设置电价：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Xiaomi Home: 开关设置电价**。
6. 输入电价数值。
7. 选择 **保存**。

此动作不支持目标。在 UI 中，请使用 **实体 ID** 字段来选择要对哪个小米插线板执行操作。如果留空，该动作将应用于所有插线板。

### UI 中的选项

{% options_ui %}
Entity ID:
  description: 要对其执行操作的小米插线板。如果留空，则会影响所有插线板。
Price:
  description: 要存储在插线板上的电价。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `xiaomi_miio.switch_set_power_price`。一个基本示例如下：

{% example %}
action: |
  action: xiaomi_miio.switch_set_power_price
  data:
    entity_id: switch.power_strip
    price: 0.25
{% endexample %}

这会将电价 `0.25` 存储到 `switch.power_strip` 上。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 要对其执行操作的小米插线板。如果省略此项，则会影响所有插线板。
  required: false
  type: [string, list]
price:
  description: 要存储在插线板上的电价。
  required: true
  type: float
{% endoptions_yaml %}

## 温馨提示

- 电价通过 `price` 字段发送。如果您从 YAML 调用此动作，请使用 `price`，如上所示。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
