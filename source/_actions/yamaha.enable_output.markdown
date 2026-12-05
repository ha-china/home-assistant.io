---
title: "启用输出"
action: yamaha.enable_output
domain: yamaha
description: "启用或禁用 Yamaha 功放上的输出端口。"
related_actions:
  - yamaha.menu_cursor
  - yamaha.select_scene
---

使用此动作可以启用或禁用 Yamaha 功放上的输出端口，例如 HDMI 端口。

{% include actions/ui_header.md %}

要在自动化或脚本中启用或禁用输出：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要控制的功放。
6. 在该目标显示的动作中，在 **Yamaha Network Receivers** 下，选择 **启用输出**。
7. 设置 **端口**，并打开或关闭 **已启用**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Port:
  description: 要启用或禁用的输出端口，例如 `hdmi1`。
  required: true
Enabled:
  description: 打开以启用该端口，关闭以禁用它。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `yamaha.enable_output`。一个基本示例如下：

{% example %}
action: |
  action: yamaha.enable_output
  target:
    entity_id: media_player.living_room_stereo
  data:
    port: hdmi1
    enabled: true
{% endexample %}

这将在 `media_player.living_room_stereo` 上启用 `hdmi1` 输出。

### YAML 中的选项

{% options_yaml %}
port:
  description: 要启用或禁用的输出端口，例如 `hdmi1`。
  required: true
  type: string
enabled:
  description: 设置为 `true` 以启用该端口，或设置为 `false` 以禁用它。
  required: true
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
