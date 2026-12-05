---
title: "设置高音 dB"
action: kef.set_treble_db
domain: kef
description: "以分贝为单位设置 KEF 音箱的高音调节滑块。"
related_actions:
  - kef.set_mode
  - kef.set_sub_db
---

使用此动作以分贝（dB）为单位设置 KEF 音箱的高音调节滑块。这与你在 KEF Control 应用中看到的滑块相同。

{% include actions/ui_header.md %}

要从自动化或脚本中设置高音 dB：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择 KEF 音箱。
6. 从该目标显示的动作中，在 **KEF** 下，选择 **设置高音 dB**。
7. 设置 **dB 值**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
dB 值:
  description: 滑块值，以分贝为单位，介于 -2 和 2 之间，步长为 0.5。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `kef.set_treble_db`。一个基本示例如下：

{% example %}
action: |
  action: kef.set_treble_db
  target:
    entity_id: media_player.kef_ls50
  data:
    db_value: 1
{% endexample %}

### YAML 中的选项

{% options_yaml %}
db_value:
  description: 滑块值，以分贝为单位，介于 -2 和 2 之间，步长为 0.5。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
