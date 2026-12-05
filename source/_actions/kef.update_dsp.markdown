---
title: "更新 DSP"
action: kef.update_dsp
domain: kef
description: "从 KEF 音箱刷新所有数字信号处理设置。"
related_actions:
  - kef.set_mode
---

使用此操作从 KEF 音箱刷新所有数字信号处理（DSP）设置。音箱会每小时自动更新这些设置，并在每次 DSP 操作后更新，因此只有当您想立即获取最新值时才需要此操作。

{% include actions/ui_header.md %}

要在自动化或脚本中更新 DSP 设置：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择 KEF 音箱。
6. 在该目标显示的动作中，在 **KEF** 下，选择 **更新 DSP**。
7. 选择 **保存**。

### UI 中的选项

除了目标之外，此操作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `kef.update_dsp`。一个基本示例如下：

{% example %}
action: |
  action: kef.update_dsp
  target:
    entity_id: media_player.kef_ls50
{% endexample %}

### YAML 中的选项

除了目标之外，此操作没有其他附加 YAML 选项。

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
