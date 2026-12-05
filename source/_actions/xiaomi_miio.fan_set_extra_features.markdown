---
title: "风扇设置额外功能"
action: xiaomi_miio.fan_set_extra_features
domain: xiaomi_miio
description: "设置一个存储寄存器，以解锁米家应用中的额外功能。"
related_actions:
  - xiaomi_miio.fan_reset_filter
---

**Xiaomi Home: 风扇设置额外功能**动作会在小米空气净化器上写入一个存储寄存器，该寄存器用于声明额外功能。米家应用会读取此值。将其设置为 `1` 可以在应用中解锁一项名为涡轮模式的功能。

{% include actions/ui_header.md %}

要在自动化或脚本中设置额外功能：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Xiaomi Home: 风扇设置额外功能**。
6. 输入**功能**值。
7. 选择**保存**。

此动作不支持目标。在用户界面中，请使用**实体 ID** 字段来选择要对哪台小米空气净化器执行操作。如果留空，该动作将应用于所有设备。

### 用户界面中的选项

{% options_ui %}
Entity ID:
  description: 要对其执行操作的小米空气净化器。如果留空，则会影响所有设备。
Features:
  description: "要写入的功能值。已知值为 0（默认）和 1（涡轮模式）。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `xiaomi_miio.fan_set_extra_features`。一个基本示例如下：

{% example %}
action: |
  action: xiaomi_miio.fan_set_extra_features
  data:
    entity_id: fan.air_purifier
    features: 1
{% endexample %}

这会在米家应用中为 `fan.air_purifier` 解锁涡轮模式。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 要对其执行操作的小米空气净化器。如果省略此项，则会影响所有设备。
  required: false
  type: [string, list]
features:
  description: "要写入的功能值。已知值为 0（默认）和 1（涡轮模式）。"
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
