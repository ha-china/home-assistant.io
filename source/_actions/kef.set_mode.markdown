---
title: "设置模式"
action: kef.set_mode
domain: kef
description: "设置 KEF 音箱的数字信号处理模式。"
related_actions:
  - kef.update_dsp
  - kef.set_desk_db
---

使用此动作可设置 KEF 音箱的数字信号处理（DSP）模式，操作方式与在 KEF Control 应用中相同。任何未填写的选项都会保留其当前值。

{% include actions/ui_header.md %}

要从自动化或脚本中设置模式：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果是在设置新自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们会在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择要控制的对象。在 **By target** 下（参见[目标](#targets)），选择 KEF 音箱。
6. 从该目标显示的动作中，在 **KEF** 下选择 **Set mode**。
7. 设置要更改的选项。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Desk mode:
  description: 开启或关闭桌面模式。
  required: false
Wall mode:
  description: 开启或关闭壁挂模式。
  required: false
Phase correction:
  description: 开启或关闭相位校正。
  required: false
High pass:
  description: 开启或关闭高通模式。
  required: false
Subwoofer polarity:
  description: 低音炮极性，可选 - 或 +。
  required: false
Bass extension:
  description: 低音扩展，可选 Less、Standard 或 Extra。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `kef.set_mode`。基本示例如下：

{% example %}
action: |
  action: kef.set_mode
  target:
    entity_id: media_player.kef_ls50
  data:
    desk_mode: true
    bass_extension: Standard
{% endexample %}

### YAML 中的选项

{% options_yaml %}
desk_mode:
  description: 开启或关闭桌面模式。
  required: false
  type: boolean
  default: false
wall_mode:
  description: 开启或关闭壁挂模式。
  required: false
  type: boolean
  default: false
phase_correction:
  description: 开启或关闭相位校正。
  required: false
  type: boolean
  default: false
high_pass:
  description: 开启或关闭高通模式。
  required: false
  type: boolean
  default: false
sub_polarity:
  description: 低音炮极性。可选 - 或 +。
  required: false
  type: string
bass_extension:
  description: 低音扩展。可选 Less、Standard 或 Extra。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 须知

- 任何未填写的选项都会在音箱上保留其当前值。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
