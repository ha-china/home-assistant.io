---
title: "选择场景"
action: yamaha.select_scene
domain: yamaha
description: "在 Yamaha 功放上选择一个场景。"
related_actions:
  - yamaha.enable_output
  - yamaha.menu_cursor
---

使用此动作可以选择 Yamaha 功放上已配置的场景之一，例如观影场景或收听广播场景。

{% include actions/ui_header.md %}

要在自动化或脚本中选择场景：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的设备。在 **By target** 下（参见[目标](#targets)），选择您要控制的功放。
6. 在该目标显示的动作中，在 **Yamaha Network Receivers** 下，选择 **Select scene**。
7. 设置要选择的 **Scene**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Scene:
  description: 要选择的场景名称，例如 `TV Viewing`。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `yamaha.select_scene`。一个基本示例如下：

{% example %}
action: |
  action: yamaha.select_scene
  target:
    entity_id: media_player.living_room_stereo
  data:
    scene: "TV Viewing"
{% endexample %}

这会在 `media_player.living_room_stereo` 上选择 `TV Viewing` 场景。

### YAML 中的选项

{% options_yaml %}
scene:
  description: 要选择的场景名称，例如 `TV Viewing`。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
