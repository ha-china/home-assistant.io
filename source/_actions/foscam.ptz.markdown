---
title: "PTZ"
action: foscam.ptz
domain: foscam
description: "将 Foscam 摄像头向指定方向平移或俯仰。"
related_actions:
  - foscam.ptz_preset
---

使用此动作（action）可以在自动化或脚本中让 Foscam 摄像头向指定方向平移或俯仰。此动作适用于支持平移、俯仰和变焦（PTZ）的摄像头。

{% include actions/ui_header.md %}

要在自动化或脚本中移动摄像头：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要移动的 Foscam 摄像头。
6. 在该目标显示的动作中，在 **Foscam** 下，选择 **PTZ**。
7. 选择 **移动** 方向，并可选择设置 **移动时间**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Movement:
  description: "移动摄像头的方向：`up`、`down`、`left`、`right`、`top_left`、`top_right`、`bottom_left` 或 `bottom_right`。"
  required: true
Travel time:
  description: 摄像头移动的时长（以秒为单位），范围为 0 到 1。默认为 0.125。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `foscam.ptz`。一个基本示例如下：

{% example %}
action: |
  action: foscam.ptz
  target:
    entity_id: camera.bedroom
  data:
    movement: up
{% endexample %}

这会使摄像头向上俯仰。

### YAML 中的选项

{% options_yaml %}
movement:
  description: "移动摄像头的方向：`up`、`down`、`left`、`right`、`top_left`、`top_right`、`bottom_left` 或 `bottom_right`。"
  required: true
  type: string
travel_time:
  description: 摄像头移动的时长（以秒为单位），范围为 0 到 1。
  required: false
  type: float
  default: 0.125
{% endoptions_yaml %}

{% include actions/targets.md domain="camera" %}

## 了解更多

- 此动作仅适用于支持平移、俯仰和变焦（PTZ）的 Foscam 摄像头。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
