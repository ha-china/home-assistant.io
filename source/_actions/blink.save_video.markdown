---
title: "保存视频"
action: blink.save_video
domain: blink
description: "将 Blink 摄像头最近录制的视频片段保存到本地文件。"
related_actions:
  - blink.save_recent_clips
  - blink.record
  - blink.trigger_camera
---

**Blink: Save video** 动作会将 Blink 摄像头最近录制的视频片段保存到本地文件。

当您想在自己的系统上保留片段副本，而不是依赖 Blink 的服务器时，这个功能非常实用，例如在检测到移动时保存最新录像。

{% include actions/ui_header.md %}

要通过自动化或脚本保存视频：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要保存其最近片段的 Blink 摄像头。
6. 在该目标显示的动作中，在 **Blink** 下，选择 **保存视频**。
7. 输入片段保存位置的 **文件名**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
File name:
  description: 片段保存文件的完整路径。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `blink.save_video`。一个基本示例如下：

{% example %}
action: |
  action: blink.save_video
  target:
    entity_id: camera.blink_front_door
  data:
    filename: "/config/www/blink_front_door.mp4"
{% endexample %}

这会将 `camera.blink_front_door` 最近录制的片段保存到 `/config/www/blink_front_door.mp4`。

### YAML 中的选项

{% options_yaml %}
filename:
  description: 片段保存文件的完整路径。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="camera" %}

## 注意事项

- `filename` 中的路径必须位于 Home Assistant 允许写入的目录内。默认情况下，配置目录中的 `www` 文件夹以及每个已配置的[媒体目录](/home-assistant/integrations/homeassistant/#media_dirs)都是允许的，因此像 `/config/www/blink.mp4` 或 `/media/blink.mp4` 这样的路径无需额外设置即可使用。若要保存到其他位置（例如 `/tmp`），请在 {% term "`configuration.yaml`" %} 文件的 [`homeassistant:`](/home-assistant/integrations/homeassistant/) 部分将该目录添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs) 中。
- 连续的 Blink 动作之间请至少间隔 5 秒。调用过快可能会被限流并忽略。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：检测到移动时保存最新片段

当检测到移动时，将最近录制的片段保存到本地，并在文件名中包含日期和时间，这样每次录像都会保存为单独的文件。

- **触发器**：状态改变
  - **实体**：Blink 前门移动检测传感器
  - **到**：Detected
- **动作**：Blink: Save video
  - **目标**：前门摄像头
  - **文件名**：包含当前日期和时间的路径

{% details "检测到移动时保存 Blink 视频的 YAML 示例" %}

{% example %}
automation: |
    alias: "Save Blink video on motion"
    triggers:
      - trigger: state
        entity_id: binary_sensor.blink_front_door_motion_detected
        to: "on"
    actions:
      - action: blink.save_video
        target:
          entity_id: camera.blink_front_door
        data:
          filename: "/config/www/blink_{{ now().strftime('%Y%m%d_%H%M%S') }}.mp4"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
