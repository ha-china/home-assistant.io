---
title: 设置动态均衡器
action: denonavr.set_dynamic_eq
domain: denonavr
description: "在 Denon AVR 接收机上启用或禁用 DynamicEQ 设置。"
related_actions:
  - denonavr.get_command
  - denonavr.update_audyssey
---

使用此动作在您的 Denon AVR 接收机上启用或禁用 DynamicEQ 设置。

{% include actions/ui_header.md %}

要在自动化或脚本中设置 DynamicEQ：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的设备。在 **按目标** 下（参见[目标](#targets)），选择您想要控制的 Denon AVR 媒体播放器。
6. 在该目标显示的动作中，在 **Denon AVR Network Receivers** 下，选择 **设置动态均衡器**。
7. 填写您想要使用的选项。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Dynamic equalizer:
  description: 打开以启用 DynamicEQ，关闭以禁用它。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `denonavr.set_dynamic_eq`。一个基本示例如下：

{% example %}
action: |
  action: denonavr.set_dynamic_eq
  target:
    entity_id: media_player.marantz
  data:
    dynamic_eq: true
{% endexample %}

这将在目标接收机上启用 DynamicEQ。

### YAML 中的选项

{% options_yaml %}
dynamic_eq:
  description: 是否应启用或禁用 DynamicEQ。
  required: true
  type: boolean
  default: true
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
