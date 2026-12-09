---
title: "拍摄摄像头快照"
action: camera.snapshot
domain: camera
description: "从摄像头拍摄快照。"
related_actions:
  - camera.record
  - camera.play_stream
  - camera.turn_on
  - camera.turn_off
  - camera.enable_motion_detection
  - camera.disable_motion_detection
---

使用此动作可从摄像头拍摄一张静态图像并将其保存到文件，例如在检测到运动时拍下谁在前门。

{% include actions/ui_header.md %}

要从自动化或脚本中拍摄快照：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你是在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。当其他对象调用它们时，它们就会运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择你要拍摄的摄像头。
6. 从该目标显示的动作中，选择 **Take camera snapshot**。
7. 设置快照保存位置的 **Filename**。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Filename:
  description: 快照保存到的文件的完整路径。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，请将此动作称为 `camera.snapshot`。一个基本示例如下：

{% example %}
action: |
  action: camera.snapshot
  target:
    entity_id: camera.living_room_camera
  data:
    filename: "/config/www/snapshot.jpg"
{% endexample %}

这会从 `camera.living_room_camera` 拍摄一张快照并将其保存到 `/config/www/snapshot.jpg`。

### YAML 中的选项

{% options_yaml %}
filename:
  description: 快照保存到的文件的完整路径。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 须知

- 目标必须是摄像头实体。
- **Filename** 中的路径必须位于 Home Assistant 有权写入的目录内。
- 默认情况下，配置目录中的 `www` 文件夹以及每个已配置的[媒体目录](/home-assistant/integrations/homeassistant/#media_dirs)都是允许的，因此像 `/config/www/snapshot.jpg` 或 `/media/snapshot.jpg` 这样的路径无需额外设置即可使用。若要保存到其他地方（例如 `/tmp`），请将该目录添加到 {% term "`configuration.yaml`" %} 文件的 [`homeassistant:`](/home-assistant/integrations/homeassistant/) 部分中的 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：使用带时间戳的文件名保存快照

在检测到运动时拍摄快照，并在文件名中保存日期和时间，以便每次拍摄都保留为单独的文件。

- **触发器**：状态变化
  - **实体**：前门运动传感器
  - **变为**：检测到
- **动作**：拍摄摄像头快照
  - **目标**：前门摄像头
  - **文件名**：包含当前日期和时间的路径

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Save a snapshot when motion is detected"
    triggers:
      - trigger: state
        entity_id: binary_sensor.front_door_motion
        to: "on"
    actions:
      - action: camera.snapshot
        target:
          entity_id: camera.front_door
        data:
          filename: "/config/www/front_door_{{ now().strftime('%Y%m%d-%H%M%S') }}.jpg"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
