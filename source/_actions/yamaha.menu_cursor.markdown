---
title: "菜单光标"
action: yamaha.menu_cursor
domain: yamaha
description: "控制 Yamaha 功放的屏幕菜单光标。"
related_actions:
  - yamaha.enable_output
  - yamaha.select_scene
---

使用此操作可以通过按下其中一个光标键，移动 Yamaha 功放的屏幕菜单光标，或进行确认、返回。

{% include actions/ui_header.md %}

要在自动化或脚本中控制菜单光标：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您要控制的功放。
6. 在该目标显示的动作中，在 **Yamaha Network Receivers** 下，选择 **Menu cursor**。
7. 设置要按下的 **Cursor** 键。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Cursor:
  description: "要按下的光标键：`up`、`down`、`left`、`right`、`select` 或 `return`。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `yamaha.menu_cursor`。一个基本示例如下：

{% example %}
action: |
  action: yamaha.menu_cursor
  target:
    entity_id: media_player.living_room_stereo
  data:
    cursor: down
{% endexample %}

这会在 `media_player.living_room_stereo` 上按下向下光标键。

### YAML 中的选项

{% options_yaml %}
cursor:
  description: "要按下的光标键：`up`、`down`、`left`、`right`、`select` 或 `return`。"
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="media_player" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
