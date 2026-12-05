---
title: "打开摄像头"
action: camera.turn_on
domain: camera
description: "打开摄像头。"
related_actions:
  - camera.turn_off
  - camera.enable_motion_detection
  - camera.disable_motion_detection
  - camera.snapshot
  - camera.record
  - camera.play_stream
---

使用此动作打开摄像头，例如在摄像头被关闭后重新启动它。并非所有摄像头都支持此动作。请查阅提供您摄像头的集成的文档。

{% include actions/ui_header.md %}

要从自动化或脚本中打开摄像头：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要打开的摄像头。
6. 在该目标显示的动作中，选择 **Turn on camera**。
7. 选择 **Save**。

### UI 中的选项

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `camera.turn_on`。一个基本示例如下：

{% example %}
action: |
  action: camera.turn_on
  target:
    entity_id: camera.living_room_camera
{% endexample %}

这会打开 `camera.living_room_camera`。

### YAML 中的选项

除了目标之外，此动作没有其他 YAML 选项。

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于摄像头实体，且仅适用于支持被打开的摄像头。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：离开家时打开摄像头

当最后一个人离开家时打开摄像头。

- **触发器**：状态改变：Person 变为 not_home
- **动作**：打开摄像头
  - **目标**：客厅摄像头

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Turn on the camera when everyone leaves"
    triggers:
      - trigger: state
        entity_id: person.alex
        to: "not_home"
    actions:
      - action: camera.turn_on
        target:
          entity_id: camera.living_room_camera
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
