---
title: "录制摄像头画面"
action: camera.record
domain: camera
description: "创建一段实时摄像头画面的录像。"
related_actions:
  - camera.snapshot
  - camera.play_stream
  - camera.turn_on
  - camera.turn_off
  - camera.enable_motion_detection
  - camera.disable_motion_detection
---

使用此动作将实时摄像头画面录制为 `.mp4` 文件，例如在检测到移动时保存一段短片。

{% include actions/ui_header.md %}

要从自动化或脚本中录制摄像头画面：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要录制的摄像头。
6. 在该目标显示的动作中，选择 **Record camera feed**。
7. 设置录像保存的 **Filename**。可选地，设置 **Duration** 和 **Lookback** 时长。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Filename:
  description: 录像保存文件的完整路径。必须是 `.mp4` 文件。
  required: true
Duration:
  description: 计划的录像时长，单位为秒。实际时长可能有所变化。
  required: false
Lookback:
  description: 计划在录像开始前包含的时长，单位为秒。此时间会附加在时长之上，且仅在当前存在活动的 HLS 流时可用。实际时长可能有所变化。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `camera.record`。一个基本示例如下：

{% example %}
action: |
  action: camera.record
  target:
    entity_id: camera.living_room_camera
  data:
    filename: "/config/www/recording.mp4"
{% endexample %}

这会将 `camera.living_room_camera` 录制到 `/config/www/recording.mp4`。

### YAML 中的选项

{% options_yaml %}
filename:
  description: 录像保存文件的完整路径。必须是 `.mp4` 文件。
  required: true
  type: string
duration:
  description: 计划的录像时长，单位为秒。实际时长可能有所变化。
  required: false
  type: integer
  default: 30
lookback:
  description: 计划在录像开始前包含的时长，单位为秒。此时间会附加在时长之上，且仅在当前存在活动的 HLS 流时可用。实际时长可能有所变化。
  required: false
  type: integer
  default: 0
{% endoptions_yaml %}

{% include actions/targets.md %}

## 温馨提示

- 目标必须是摄像头实体（entity）。
- 必须已设置 [stream](/home-assistant/integrations/stream/) 集成。
- **Filename** 中的路径必须位于 Home Assistant 有写入权限的目录内。
- **Duration** 和 **Lookback** 的值只是建议值。实际时长可能有所变化，但对每个摄像头保持一致，因此请根据您的需求进行调整。
- 默认情况下，配置目录中的 `www` 文件夹以及每个已配置的[媒体目录](/home-assistant/integrations/homeassistant/#media_dirs)都是允许的，因此像 `/config/www/recording.mp4` 或 `/media/recording.mp4` 这样的路径无需额外设置即可使用。若要保存到其他位置（例如 `/tmp`），请将该目录添加到 {% term "`configuration.yaml`" %} 文件中 [`homeassistant:`](/home-assistant/integrations/homeassistant/) 部分的 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs) 中。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：录制带时间戳文件名的短片

在检测到移动时录制一段短片，并在文件名中保存日期和时间，这样每次录像都会保存为单独的文件。

- **触发器**：状态改变
  - **实体**：前门移动传感器
  - **To**：Detected
- **动作**：Record camera feed
  - **目标**：前门摄像头
  - **Filename**：包含当前日期和时间的路径
  - **Lookback**：5

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Record a clip when motion is detected"
    triggers:
      - trigger: state
        entity_id: binary_sensor.front_door_motion
        to: "on"
    actions:
      - action: camera.record
        target:
          entity_id: camera.front_door
        data:
          filename: "/config/www/front_door_{{ now().strftime('%Y%m%d-%H%M%S') }}.mp4"
          lookback: 5
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
