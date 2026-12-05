---
title: "动作"
action: motioneye.action
domain: motioneye
description: "触发一个 motionEye 动作。"
related_actions:
  - motioneye.snapshot
  - motioneye.set_text_overlay
---

使用此动作可在一台或多台 motionEye 摄像头上触发 motionEye [动作按钮](https://github.com/ccrisan/motioneye/wiki/Action-Buttons)，例如拍摄快照、控制云台转动，或移动到预置位。

{% include actions/ui_header.md %}

要从自动化或脚本中触发动作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要控制的 motionEye 摄像头。
6. 在该目标显示的动作中，在 **motionEye** 下，选择 **Action**。
7. 选择要触发的 **Action**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Action:
  description: 要触发的 motionEye 动作。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `motioneye.action`。一个基本示例如下：

{% example %}
action: |
  action: motioneye.action
  target:
    entity_id: camera.office
  data:
    action: snapshot
{% endexample %}

这会在 `camera.office` 摄像头上触发 `snapshot` 动作。

### YAML 中的选项

{% options_yaml %}
action:
  description: >
    要触发的 motionEye 动作。可以是 `snapshot`、`record_start`、
    `record_stop`、`lock`、`unlock`、`light_on`、`light_off`、`alarm_on`、
    `alarm_off`、`up`、`right`、`down`、`left`、`zoom_in`、`zoom_out`，或
    `preset1` 到 `preset9`。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="camera" %}

## 了解更多

- `record_start` 和 `record_stop` 动作在 motionEye 本身中仅部分实现，因此无法按预期工作。请参阅[相关 motionEye 代码](https://github.com/ccrisan/motioneye/blob/dev/motioneye/handlers.py#L1741)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
