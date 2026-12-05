---
title: "启用摄像头移动侦测"
action: camera.enable_motion_detection
domain: camera
description: "启用摄像头的移动侦测。"
related_actions:
  - camera.disable_motion_detection
  - camera.turn_on
  - camera.turn_off
  - camera.snapshot
  - camera.record
  - camera.play_stream
---

使用此动作（action）启用摄像头的移动侦测，例如在您离家时开始监视移动。并非所有摄像头都支持此动作。请查阅为您的摄像头提供支持的集成（integration）的文档。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中启用移动侦测：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（target）](#targets)），选择您要设置的摄像头。
6. 从该目标显示的动作中，选择 **Enable camera motion detection**。
7. 选择 **Save**。

### UI 中的选项

此动作除了目标之外没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `camera.enable_motion_detection`。一个基本示例如下所示：

{% example %}
action: |
  action: camera.enable_motion_detection
  target:
    entity_id: camera.living_room_camera
{% endexample %}

这将在 `camera.living_room_camera` 上启用移动侦测。

### YAML 中的选项

此动作除了目标之外没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于摄像头实体（entity），且仅适用于支持移动侦测的摄像头。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当所有人离开时启用移动侦测

当最后一个人离开家时，开启摄像头的移动侦测。

- **触发器**：状态（state）已更改：Person 更改为 not_home
- **动作**：启用摄像头移动侦测
  - **目标**：客厅摄像头

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Enable camera motion detection when everyone leaves"
    triggers:
      - trigger: state
        entity_id: person.alex
        to: "not_home"
    actions:
      - action: camera.enable_motion_detection
        target:
          entity_id: camera.living_room_camera
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
