---
title: "PTZ"
action: onvif.ptz
domain: onvif
description: "对 ONVIF 摄像头进行平移、俯仰或变焦。"
---

使用此动作对支持 <abbr title="pan, tilt, and zoom">PTZ</abbr>（平移、俯仰和变焦）的 ONVIF 摄像头进行平移、俯仰或变焦操作。您还可以将摄像头移动到已保存的预置位。

{% include actions/ui_header.md %}

要在自动化或脚本中移动摄像头：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要移动的 ONVIF 摄像头。
6. 在该目标显示的动作中，在 **ONVIF** 下，选择 **PTZ**。
7. 填写您要使用的选项。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Pan:
  description: "平移方向。可选：`LEFT` 或 `RIGHT`。"
Tilt:
  description: "俯仰方向。可选：`UP` 或 `DOWN`。"
Zoom:
  description: "变焦方向。可选：`ZOOM_IN` 或 `ZOOM_OUT`。"
Distance:
  description: 距离系数。设置摄像头在单次请求中移动的幅度，范围为 0 到 1。
Speed:
  description: 速度系数。设置摄像头移动的速度，范围为 0 到 1。
Move Mode:
  description: "移动模式。可选：`ContinuousMove`、`RelativeMove`、`AbsoluteMove`、`GotoPreset` 或 `Stop`。"
Continuous duration:
  description: 对于 `ContinuousMove`，移动停止前的延迟时间（秒）。
Preset:
  description: 要移动到的 PTZ 预置位配置文件令牌。与 `GotoPreset` 移动模式一起使用。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `onvif.ptz`。基本示例如下：

{% example %}
action: |
  action: onvif.ptz
  target:
    entity_id: camera.front_door
  data:
    pan: RIGHT
    tilt: UP
{% endexample %}

这会使摄像头向右平移并向上俯仰。

### YAML 中的选项

{% options_yaml %}
pan:
  description: "平移方向。可选：`LEFT` 或 `RIGHT`。"
  required: false
  type: string
tilt:
  description: "俯仰方向。可选：`UP` 或 `DOWN`。"
  required: false
  type: string
zoom:
  description: "变焦方向。可选：`ZOOM_IN` 或 `ZOOM_OUT`。"
  required: false
  type: string
distance:
  description: 距离系数。设置摄像头在单次请求中移动的幅度，范围为 0 到 1。
  required: false
  type: float
  default: 0.1
speed:
  description: 速度系数。设置摄像头移动的速度，范围为 0 到 1。
  required: false
  type: float
move_mode:
  description: "移动模式。可选：`ContinuousMove`、`RelativeMove`、`AbsoluteMove`、`GotoPreset` 或 `Stop`。"
  required: false
  type: string
  default: RelativeMove
continuous_duration:
  description: 对于 `ContinuousMove` 模式，移动停止前的延迟时间（秒）。
  required: false
  type: float
  default: 0.5
preset:
  description: 要移动到的 PTZ 预置位配置文件令牌。与 `GotoPreset` 移动模式一起使用。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="camera" %}

## 其他须知

- 您的摄像头必须支持 PTZ，此动作才会产生任何效果。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
