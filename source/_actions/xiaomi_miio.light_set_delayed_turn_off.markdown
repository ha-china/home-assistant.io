---
title: "灯具设置延迟关闭"
action: xiaomi_miio.light_set_delayed_turn_off
domain: xiaomi_miio
description: "安排小米飞利浦灯具在延迟一段时间后关闭。"
related_actions:
  - xiaomi_miio.light_set_scene
---

**Xiaomi Home：灯具设置延迟关闭**动作可安排小米飞利浦灯具在设定的时间后自动关闭。

{% include actions/ui_header.md %}

要在自动化或脚本中安排延迟关闭：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Xiaomi Home：灯具设置延迟关闭**。
6. 输入灯具关闭前的 **Time period**。
7. 选择 **Save**。

此动作不支持目标。在 UI 中，请使用 **Entity ID** 字段选择要操作的小米飞利浦灯具。如果留空，该动作将应用于所有灯具。

### UI 中的选项

{% options_ui %}
Entity ID:
  description: 要操作的小米飞利浦灯具。如果留空，将影响所有灯具。
Time period:
  description: "灯具关闭前的延迟时间，以秒数或 HH:MM:SS 格式的时间表示。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `xiaomi_miio.light_set_delayed_turn_off`。基本示例如下：

{% example %}
action: |
  action: xiaomi_miio.light_set_delayed_turn_off
  data:
    entity_id: light.philips_light
    time_period: "00:05:00"
{% endexample %}

这将在五分钟后关闭 `light.philips_light`。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 要操作的小米飞利浦灯具。如果省略此项，将影响所有灯具。
  required: false
  type: [string, list]
time_period:
  description: "灯具关闭前的延迟时间，以秒数或 HH:MM:SS 格式的时间表示。"
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
