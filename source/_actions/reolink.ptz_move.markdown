---
title: "PTZ 移动"
action: reolink.ptz_move
domain: reolink
description: "以指定速度移动 Reolink 摄像头。"
related_actions:
  - reolink.play_chime
---

使用此动作以您选择的速度移动 Reolink <abbr title="pan, tilt, and zoom">PTZ</abbr>（云台）摄像头。部分 Reolink PTZ 摄像头可以以不同速度移动。对于这些摄像头，此动作可与 **PTZ 左移**、**右移**、**上移**、**下移**、**变焦放大**和**变焦缩小**按钮实体配合使用。

{% include actions/ui_header.md %}

要从自动化或脚本中移动摄像头：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要移动的 Reolink PTZ 按钮实体，例如 **PTZ left**。
6. 在该目标显示的动作中，在 **Reolink** 下，选择 **PTZ move**。
7. 输入您想要的移动 **Speed**（速度）。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Speed:
  description: 移动速度，范围为 1 到 64。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `reolink.ptz_move`。一个基本示例如下：

{% example %}
action: |
  action: reolink.ptz_move
  target:
    entity_id: button.trackmix_ptz_left
  data:
    speed: 10
{% endexample %}

这将使用 `button.trackmix_ptz_left` 实体以速度 `10` 向左移动摄像头。

### YAML 中的选项

{% options_yaml %}
speed:
  description: 移动速度，范围为 1 到 64。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="button" %}

## 了解更多

- 如果选择目标时未显示某个摄像头的 PTZ 按钮实体，则该摄像头不支持自定义 PTZ 速度。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
