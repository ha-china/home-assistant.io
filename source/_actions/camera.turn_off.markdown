---
title: "关闭摄像头"
action: camera.turn_off
domain: camera
description: "关闭摄像头。"
related_actions:
  - camera.turn_on
  - camera.enable_motion_detection
  - camera.disable_motion_detection
  - camera.snapshot
  - camera.record
  - camera.play_stream
---

使用此动作关闭摄像头，例如在您在家时停止摄像头。并非所有摄像头都支持此动作。请查阅为您的摄像头提供支持的集成（integration）的文档。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中关闭摄像头：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您想要关闭的摄像头。
6. 在该目标显示的动作中，选择 **Turn off camera**。
7. 选择 **Save**。

### 界面中的选项

除目标外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `camera.turn_off`。一个基本示例如下：

{% example %}
action: |
  action: camera.turn_off
  target:
    entity_id: camera.living_room_camera
{% endexample %}

这会关闭 `camera.living_room_camera`。

### YAML 中的选项

除目标外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于摄像头实体（entity），且仅适用于支持被关闭的摄像头。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：到家时关闭摄像头

当有人到家时关闭摄像头。

- **Trigger**: State changed: Person changes to home
- **Action**: Turn off camera
  - **Target**: Living room camera

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Turn off the camera when someone arrives home"
    triggers:
      - trigger: state
        entity_id: person.alex
        to: "home"
    actions:
      - action: camera.turn_off
        target:
          entity_id: camera.living_room_camera
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
