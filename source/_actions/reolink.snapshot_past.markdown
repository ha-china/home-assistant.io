---
title: "从过去拍摄摄像头快照"
action: reolink.snapshot_past
domain: reolink
description: "从摄像头录像中截取过去某一时刻的快照并保存到文件中。"
related_actions:
  - reolink.ptz_move
  - reolink.play_chime
  - camera.snapshot
---

使用此动作从 Reolink 摄像头的录像中截取一张静态图像并保存到文件，例如在检测到移动前几秒发生了什么。普通快照始终显示当前时刻。

{% include actions/ui_header.md %}

要在自动化或脚本中从过去拍摄快照：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要截取的 Reolink 摄像头实体，例如 **Fluent**。
6. 在该目标显示的动作中，选择 **从过去拍摄摄像头快照**。
7. 设置您想要快照的 **时间戳** 以及保存快照的 **文件名**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Timestamp:
  description: 要截取快照的时间点，使用 Home Assistant 的本地时间。
  required: true
Filename:
  description: 保存快照文件的完整路径。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `reolink.snapshot_past`。基本示例如下：

{% example %}
action: |
  action: reolink.snapshot_past
  target:
    entity_id: camera.front_door_fluent
  data:
    timestamp: "2025-09-29 14:30:00"
    filename: "/config/www/front_door.jpg"
{% endexample %}

这会将 `camera.front_door_fluent` 在 2025 年 9 月 29 日 14:30:00 录制的图像保存到 `/config/www/front_door.jpg`。

### YAML 中的选项

{% options_yaml %}
timestamp:
  description: 要截取快照的时间点，使用 Home Assistant 的本地时间，例如 2025-09-29 14:30:00。
  required: true
  type: string
filename:
  description: 保存快照文件的完整路径。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="camera" %}

## 了解更多

- 摄像头需要录制到 SD 卡或 NVR/Home Hub，并且您请求的时刻必须存在录像。如果摄像头在该时刻没有录制，动作将失败。
- 快照取自 **时间戳** 之后 10 秒内的第一帧视频，因此图像可能比您请求的时刻稍晚。
- 分辨率取决于您所针对的摄像头实体：**Fluent** 摄像头实体提供低分辨率图像，**Clear** 摄像头实体提供高分辨率图像。
- **文件名** 中的路径必须位于 Home Assistant 有写入权限的目录内。默认情况下，配置目录中的 `www` 文件夹以及每个已配置的[媒体目录](/home-assistant/integrations/homeassistant/#media_dirs)都是允许的，因此像 `/config/www/front_door.jpg` 或 `/media/front_door.jpg` 这样的路径无需额外设置即可使用。要保存到其他位置（例如 `/tmp`），请在 {% term "`configuration.yaml`" %} 文件的 [`homeassistant:`](/home-assistant/integrations/homeassistant/) 部分将该目录添加到 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。
- 路径中尚不存在的文件夹会自动为您创建。
- **时间戳** 以 Home Assistant 的本地时间输入，并自动转换为摄像头的时区。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：保存检测到人员之前的瞬间

在检测到人员前五秒拍摄快照，使图像显示正在接近的人员，而不是事件被报告后的情况。

- **触发器**：检测到人员
- **动作**：从过去拍摄摄像头快照
  - **目标**：前门摄像头，Fluent 流
  - **时间戳**：五秒前
  - **文件名**：包含当前日期和时间的路径

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Save a snapshot of the moment just before a person was detected"
    triggers:
      - trigger: state
        entity_id: binary_sensor.front_door_person
        to: "on"
    actions:
      - action: reolink.snapshot_past
        target:
          entity_id: camera.front_door_fluent
        data:
          timestamp: "{{ (now() - timedelta(seconds=5)).isoformat() }}"
          filename: "/config/www/front_door_{{ now().strftime('%Y%m%d-%H%M%S') }}.jpg"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
