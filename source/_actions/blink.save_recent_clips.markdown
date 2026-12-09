---
title: "保存最近的片段"
action: blink.save_recent_clips
domain: blink
description: "将 Blink 摄像头的所有最近视频片段保存到本地目录。"
related_actions:
  - blink.save_video
  - blink.record
  - blink.trigger_camera
---

**Blink: 保存最近的片段**动作会将 Blink 摄像头的所有最近视频片段保存到本地目录。

当你希望保留最近录像的自己的副本时，这很方便。Blink 会让最近的片段最多在一小时内可供下载，并且片段一旦被下载就会从列表中移除。每个片段按文件模式 `%Y%m%d_%H%M%S_[camera name].mp4` 保存。

{% include actions/ui_header.md %}

要通过自动化或脚本保存最近的片段：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果你要设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器。当其他内容调用它们时，它们就会运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择你想要控制的内容。在**按目标**（参见[目标](#targets)）下，选择要保存其片段的 Blink 摄像头。
6. 从该目标显示的动作中，在 **Blink** 下，选择**保存最近的片段**。
7. 输入保存片段的**输出目录**。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
输出目录:
  description: 保存片段的目录路径。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `blink.save_recent_clips`。一个基本示例如下：

{% example %}
action: |
  action: blink.save_recent_clips
  target:
    entity_id: camera.blink_front_door
  data:
    file_path: "/config/www/blink"
{% endexample %}

这会将 `camera.blink_front_door` 的最近片段保存到 `/config/www/blink` 目录。

### YAML 中的选项

{% options_yaml %}
file_path:
  description: 保存片段的目录路径。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="camera" %}

## 须知

- `file_path` 中的目录必须是 Home Assistant 被允许写入的目录。默认情况下，配置目录中的 `www` 文件夹以及每个已配置的[媒体目录](/home-assistant/integrations/homeassistant/#media_dirs)都是允许的。要保存到其他地方，例如 `/tmp`，请将该目录添加到 {% term "`configuration.yaml`" %} 文件中 [`homeassistant:`](/home-assistant/integrations/homeassistant/) 部分的 [`allowlist_external_dirs`](/home-assistant/integrations/homeassistant/#allowlist_external_dirs)。
- 每个已保存片段的文件名遵循模式 `%Y%m%d_%H%M%S_[camera name].mp4`，且不可配置。
- 在连续 Blink 动作之间至少保留 5 秒。调用彼此间隔太短可能会被限流并忽略。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：按计划保存最近的片段

每隔几分钟保存摄像头的最近片段，以便新录像在过期前被下载。

- **触发器**：时间模式
  - **分钟**：`/3`
- **动作**：Blink: 保存最近的片段
  - **目标**：前门摄像头
  - **输出目录**：保存片段的目录

{% details "YAML example for saving recent clips on a schedule" %}

{% example %}
automation: |
    alias: "Save recent Blink clips"
    triggers:
      - trigger: time_pattern
        minutes: "/3"
    actions:
      - action: blink.save_recent_clips
        target:
          entity_id: camera.blink_front_door
        data:
          file_path: "/config/www/blink"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
