---
title: "风扇重置滤芯"
action: xiaomi_miio.fan_reset_filter
domain: xiaomi_miio
description: "重置小米空气净化器的滤芯寿命和使用时长。"
related_actions:
  - xiaomi_miio.fan_set_extra_features
---

**Xiaomi Home: 风扇重置滤芯**动作会重置小米空气净化器的滤芯寿命和使用时长计数器。在更换滤芯后使用它，以便再次正确显示剩余滤芯寿命。

{% include actions/ui_header.md %}

要从自动化或脚本中重置滤芯：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Xiaomi Home: 风扇重置滤芯**。
6. 选择 **Save**。

此动作不支持目标。在用户界面中，使用 **Entity ID** 字段选择要重置的小米空气净化器。如果留空，该动作将应用于所有设备。

### 用户界面中的选项

{% options_ui %}
Entity ID:
  description: 要重置滤芯的小米空气净化器。如果留空，将重置所有设备。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `xiaomi_miio.fan_reset_filter`。一个基本示例如下：

{% example %}
action: |
  action: xiaomi_miio.fan_reset_filter
  data:
    entity_id: fan.air_purifier
{% endexample %}

这会重置 `fan.air_purifier` 的滤芯计数器。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 要重置滤芯的小米空气净化器。如果省略此项，将重置所有设备。
  required: false
  type: [string, list]
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
