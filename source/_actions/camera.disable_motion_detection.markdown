---
title: "禁用摄像头移动侦测"
action: camera.disable_motion_detection
domain: camera
description: "禁用摄像头的移动侦测。"
related_actions:
  - camera.enable_motion_detection
  - camera.turn_on
  - camera.turn_off
  - camera.snapshot
  - camera.record
  - camera.play_stream
---

使用此动作可以禁用摄像头的移动侦测，例如当你在家时停止监视移动。并非所有摄像头都支持此动作。请查阅为你提供摄像头的集成（integration）的文档。

{% include actions/ui_header.md %}

要从自动化或脚本中禁用移动侦测：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你要设置的摄像头。
6. 从该目标显示的动作中，选择 **禁用摄像头移动侦测**。
7. 选择 **保存**。

### 用户界面中的选项

除目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `camera.disable_motion_detection`。一个基本示例如下：

{% example %}
action: |
  action: camera.disable_motion_detection
  target:
    entity_id: camera.living_room_camera
{% endexample %}

这会禁用 `camera.living_room_camera` 上的移动侦测。

### YAML 中的选项

除目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 值得了解

- 此动作仅适用于摄像头实体（entity），且仅适用于支持移动侦测的摄像头。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当有人到家时禁用移动侦测

当有人到家时，关闭摄像头的移动侦测。

- **触发器**：状态改变：Person 变为 home
- **动作**：禁用摄像头移动侦测
  - **目标**：客厅摄像头

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Disable camera motion detection when someone arrives home"
    triggers:
      - trigger: state
        entity_id: person.alex
        to: "home"
    actions:
      - action: camera.disable_motion_detection
        target:
          entity_id: camera.living_room_camera
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
