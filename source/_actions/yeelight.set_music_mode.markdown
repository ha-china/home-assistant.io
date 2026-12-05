---
title: "设置音乐模式"
action: yeelight.set_music_mode
domain: yeelight
description: "启用或禁用 Yeelight 灯的音乐模式。"
related_actions:
  - yeelight.set_mode
  - yeelight.start_flow
  - yeelight.set_color_flow_scene
---

**Yeelight: 设置音乐模式** 动作可启用或禁用 Yeelight 灯的音乐模式。

音乐模式会建立一条与灯具的直接连接，让 Home Assistant 能够快速连续发送大量命令，而不会触发灯具通常施加的速率限制。这对于流畅、快速的效果非常有用，例如跟随音乐节奏的灯光秀。

{% include actions/ui_header.md %}

要在自动化或脚本中启用或禁用音乐模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要控制的 Yeelight 灯。
6. 在该目标显示的动作中，在 **Yeelight** 下，选择 **设置音乐模式**。
7. 启用或禁用 **音乐模式**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Music mode:
  description: 打开或关闭音乐模式。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `yeelight.set_music_mode`。一个基本示例如下：

{% example %}
action: |
  action: yeelight.set_music_mode
  target:
    entity_id: light.living_room
  data:
    music_mode: true
{% endexample %}

### YAML 中的选项

{% options_yaml %}
music_mode:
  description: 打开或关闭音乐模式。
  required: true
  default: true
  type: boolean
{% endoptions_yaml %}

{% include actions/targets.md domain="light" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
