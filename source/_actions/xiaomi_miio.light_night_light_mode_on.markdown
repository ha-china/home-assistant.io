---
title: "开启夜灯模式"
action: xiaomi_miio.light_night_light_mode_on
domain: xiaomi_miio
description: "开启小米飞利浦智睿护眼台灯二代（Xiaomi Philips Eyecare Smart Lamp 2）的夜灯模式。"
related_actions:
  - xiaomi_miio.light_night_light_mode_off
---

**Xiaomi Home：开启夜灯模式** 动作会开启夜灯模式。此动作仅适用于飞利浦智睿护眼台灯二代（Philips Eyecare Smart Lamp 2）。

{% include actions/ui_header.md %}

要在自动化或脚本中开启夜灯模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Xiaomi Home：开启夜灯模式**。
6. 选择 **保存**。

此动作不支持目标。在用户界面中，请使用 **实体 ID** 字段来选择要对哪台护眼台灯二代进行操作。如果留空，该动作将应用于所有设备。

### 用户界面中的选项

{% options_ui %}
Entity ID:
  description: 要操作的护眼台灯二代。如果留空，则会影响所有设备。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `xiaomi_miio.light_night_light_mode_on`。一个基本示例如下：

{% example %}
action: |
  action: xiaomi_miio.light_night_light_mode_on
  data:
    entity_id: light.eyecare_lamp
{% endexample %}

这会在 `light.eyecare_lamp` 上开启夜灯模式。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 要操作的护眼台灯二代。如果省略此项，则会影响所有设备。
  required: false
  type: [string, list]
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
