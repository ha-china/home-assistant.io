---
title: "播放摄像头视频流"
action: camera.play_stream
domain: camera
description: "在受支持的媒体播放器上播放摄像头视频流。"
related_actions:
  - camera.snapshot
  - camera.record
  - camera.turn_on
  - camera.turn_off
  - camera.enable_motion_detection
  - camera.disable_motion_detection
---

使用此动作将实时摄像头视频流发送到媒体播放器，例如当有人按门铃时，在电视上显示前门摄像头。

{% include actions/ui_header.md %}

要从自动化或脚本中播放摄像头视频流：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要播放视频流的摄像头。
6. 在该目标显示的动作中，选择 **Play camera stream**。
7. 设置要播放到的 **Media player**。可选地，设置一个 **Format**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Media player:
  description: 要播放到的媒体播放器。
  required: true
Format:
  description: 要使用的视频流格式。它必须同时被 stream 集成和媒体播放器支持。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `camera.play_stream`。一个基本示例如下：

{% example %}
action: |
  action: camera.play_stream
  target:
    entity_id: camera.living_room_camera
  data:
    media_player: media_player.living_room_tv
{% endexample %}

这会将 `camera.living_room_camera` 播放到 `media_player.living_room_tv`。

### YAML 中的选项

{% options_yaml %}
media_player:
  description: 要播放到的媒体播放器。
  required: true
  type: string
format:
  description: 要使用的视频流格式。它必须同时被 stream 集成和媒体播放器支持。
  required: false
  type: string
  default: hls
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 目标必须是摄像头实体（entity）。
- 必须已设置 [stream](/home-assistant/integrations/stream/) 集成。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：门铃响起时显示前门摄像头

当有人按门铃时，将前门摄像头的视频流播放到电视上。

- **Trigger**：State changed
  - **Entity**：门铃传感器
  - **To**：On
- **Action**：Play camera stream
  - **Target**：前门摄像头
  - **Media player**：客厅电视

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Show the front door camera when the doorbell rings"
    triggers:
      - trigger: state
        entity_id: binary_sensor.doorbell
        to: "on"
    actions:
      - action: camera.play_stream
        target:
          entity_id: camera.front_door
        data:
          media_player: media_player.living_room_tv
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
