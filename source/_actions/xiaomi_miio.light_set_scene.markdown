---
title: "灯光设置场景"
action: xiaomi_miio.light_set_scene
domain: xiaomi_miio
description: "在小米飞利浦灯具上设置固定场景。"
related_actions:
  - xiaomi_miio.light_set_delayed_turn_off
---

**Xiaomi Home: 灯光设置场景** 动作可激活小米飞利浦灯具内置的固定场景之一。

{% include actions/ui_header.md %}

要在自动化或脚本中设置场景：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Xiaomi Home: 灯光设置场景**。
6. 输入 **场景** 编号。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，请使用 **实体 ID** 字段来选择要对哪个小米飞利浦灯具执行操作。如果留空，该动作将应用于所有灯具。

### 用户界面中的选项

{% options_ui %}
Entity ID:
  description: 要对其执行操作的小米飞利浦灯具。如果留空，将影响所有灯具。
Scene:
  description: 要激活的固定场景编号，范围为 1 到 6。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `xiaomi_miio.light_set_scene`。基本示例如下：

{% example %}
action: |
  action: xiaomi_miio.light_set_scene
  data:
    entity_id: light.philips_light
    scene: 1
{% endexample %}

这将在 `light.philips_light` 上激活第一个固定场景。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 要对其执行操作的小米飞利浦灯具。如果省略此项，将影响所有灯具。
  required: false
  type: [string, list]
scene:
  description: 要激活的固定场景编号，范围为 1 到 6。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
