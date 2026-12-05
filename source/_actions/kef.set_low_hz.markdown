---
title: "设置低频赫兹"
action: kef.set_low_hz
domain: kef
description: "以赫兹为单位设置 KEF 音箱的低音炮输出低通频率滑块。"
related_actions:
  - kef.set_mode
  - kef.set_high_hz
---

使用此动作以赫兹（Hz）为单位设置 KEF 音箱的低音炮输出低通频率滑块。这与您在 KEF Control 应用中看到的滑块相同。

{% include actions/ui_header.md %}

要在自动化或脚本中设置低频赫兹：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择 KEF 音箱。
6. 在该目标显示的动作中，在 **KEF** 下，选择 **设置低频赫兹**。
7. 设置 **赫兹值**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Hertz value:
  description: 以赫兹为单位的滑块值，范围在 40 到 250 之间，步长为 5。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `kef.set_low_hz`。一个基本示例如下：

{% example %}
action: |
  action: kef.set_low_hz
  target:
    entity_id: media_player.kef_ls50
  data:
    hz_value: 80
{% endexample %}

### YAML 中的选项

{% options_yaml %}
hz_value:
  description: 以赫兹为单位的滑块值，范围在 40 到 250 之间，步长为 5。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
