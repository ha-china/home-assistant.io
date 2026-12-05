---
title: "设置文本叠加"
action: motioneye.set_text_overlay
domain: motioneye
description: "设置摄像头的文本叠加。"
related_actions:
  - motioneye.snapshot
  - motioneye.action
---

使用此动作设置显示在一个或多个 motionEye 摄像头左右两侧的文本叠加。每一侧可以显示时间戳、摄像头名称、自定义文本，或不显示任何内容。

{% include actions/ui_header.md %}

要在自动化或脚本中设置文本叠加：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要更改的 motionEye 摄像头。
6. 在该目标显示的动作中，在 **motionEye** 下，选择 **Set text overlay**。
7. 通过 **Left text overlay** 和 **Right text overlay** 选择要显示的内容。如果您选择自定义文本，请在 **Left custom text** 或 **Right custom text** 中输入。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Left text overlay:
  description: 左侧显示的内容。可选时间戳、摄像头名称、自定义文本或禁用。
  required: false
Left custom text:
  description: 当左侧文本叠加设置为自定义文本时，左侧显示的自定义文本。
  required: false
Right text overlay:
  description: 右侧显示的内容。可选时间戳、摄像头名称、自定义文本或禁用。
  required: false
Right custom text:
  description: 当右侧文本叠加设置为自定义文本时，右侧显示的自定义文本。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `motioneye.set_text_overlay`。一个基本示例如下：

{% example %}
action: |
  action: motioneye.set_text_overlay
  target:
    entity_id: camera.office
  data:
    left_text: timestamp
    right_text: custom-text
    custom_right_text: "Alarm armed"
{% endexample %}

这会在 `camera.office` 摄像头的左侧显示时间戳，右侧显示自定义文本 `Alarm armed`。

### YAML 中的选项

{% options_yaml %}
left_text:
  description: >
    左侧显示的内容。可选 `timestamp`、`camera-name`、
    `custom-text` 或 `disabled`。
  required: false
  type: string
custom_left_text:
  description: 当 `left_text` 设置为 `custom-text` 时，左侧显示的自定义文本。
  required: false
  type: string
right_text:
  description: >
    右侧显示的内容。可选 `timestamp`、`camera-name`、
    `custom-text` 或 `disabled`。
  required: false
  type: string
custom_right_text:
  description: 当 `right_text` 设置为 `custom-text` 时，右侧显示的自定义文本。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="camera" %}

## 了解更多

- 调用此动作会重置 motionEye 摄像头，这会短暂暂停视频流、录像和移动侦测。
- 请确保 **Text overlay** 开关已打开，这样配置的文本叠加才会实际显示。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
