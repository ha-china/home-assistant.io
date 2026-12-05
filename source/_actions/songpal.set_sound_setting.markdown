---
title: "设置声音设置"
action: songpal.set_sound_setting
domain: songpal
description: "更改 Sony Songpal 设备上的声音设置。"
---

使用此动作更改 Sony Songpal 设备上的声音设置，例如开启或关闭夜间模式。您需要提供设置的名称以及要设置的值。

这在自动化中非常实用，例如在晚上自动打开回音壁的夜间模式，让深夜观影保持安静。

{% include actions/ui_header.md %}

要从自动化或脚本中更改声音设置：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要更改的 Songpal 设备。
6. 从该目标显示的动作中，选择 **Set sound setting**。
7. 输入设置的 **Name** 以及要设置的 **Value**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Name:
  description: 要更改的设置的名称。
  required: true
Value:
  description: 要设置的值。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `songpal.set_sound_setting`。一个基本示例如下：

{% example %}
action: |
  action: songpal.set_sound_setting
  target:
    entity_id: media_player.soundbar
  data:
    name: "nightMode"
    value: "on"
{% endexample %}

这会开启 `media_player.soundbar` 上的夜间模式。

### YAML 中的选项

{% options_yaml %}
name:
  description: >
    要更改的设置的名称。
  required: true
  type: string
value:
  description: >
    要设置的值。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

## 了解更多

- 要列出可用的设置及其可能的值，请使用 python-songpal 库中的 [`songpal sound`](https://github.com/rytilahti/python-songpal#sound-settings) 命令。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在晚上开启夜间模式

在晚上，打开回音壁上的夜间模式，让深夜观影保持安静。

- **触发器**：时间
  - **时间**：`22:00`
- **动作**：Sony Songpal：设置声音设置
  - **目标**：回音壁
  - **Name**：`nightMode`
  - **Value**：`on`

{% details "开启夜间模式的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on Songpal night mode"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: songpal.set_sound_setting
      target:
        entity_id: media_player.soundbar
      data:
        name: "nightMode"
        value: "on"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
