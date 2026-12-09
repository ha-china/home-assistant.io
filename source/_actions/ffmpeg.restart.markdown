---
title: "重新启动"
action: ffmpeg.restart
domain: ffmpeg
description: "停止并重新启动基于 FFmpeg 的传感器。"
related_actions:
  - ffmpeg.start
  - ffmpeg.stop
---

使用此动作重新启动 FFmpeg 传感器。传感器会停止分析其数据流，并立即重新开始。当摄像头数据流中断、传感器停止工作时，此操作会很有帮助。

此动作适用于 [FFmpeg motion](/home-assistant/integrations/ffmpeg_motion/) 和 [FFmpeg noise](/home-assistant/integrations/ffmpeg_noise/) 集成的二进制传感器，它们使用 [FFmpeg](/home-assistant/integrations/ffmpeg/) 来分析摄像头或音频数据流。

{% include actions/ui_header.md %}

要从自动化或脚本中重新启动 FFmpeg 传感器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **FFmpeg: Restart**。
6. 可选：在 **实体** 中选择 FFmpeg 传感器。留空则重新启动所有 FFmpeg 传感器。
7. 选择 **保存**。

此动作不支持目标。您需要改用 **实体** 选项来选择传感器。

### UI 中的选项

{% options_ui %}
Entity:
  description: 要重新启动的 FFmpeg 传感器。如果留空，此动作将应用于所有 FFmpeg 传感器。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `ffmpeg.restart`。一个基本示例如下：

{% example %}
action: |
  action: ffmpeg.restart
  data:
    entity_id: binary_sensor.driveway_motion
{% endexample %}

这将重新启动 `binary_sensor.driveway_motion` 传感器。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 要重新启动的一个或多个 FFmpeg 传感器。如果省略，此动作将应用于所有 FFmpeg 传感器。
  required: false
  type: [string, list]
{% endoptions_yaml %}

## 了解更多

- 重新启动等同于先停止传感器再启动它。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：重新启动停止工作的传感器

如果摄像头数据流中断，FFmpeg 传感器将变为不可用。此自动化会在其不可用 5 分钟后重新启动它。

- **触发器**：状态改变
  - **实体**：Driveway motion（`binary_sensor.driveway_motion`）
  - **到**：不可用
  - **至少持续**：5 分钟
- **动作**：FFmpeg: Restart
  - **实体**：Driveway motion（`binary_sensor.driveway_motion`）

{% details "重新启动停止工作的传感器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Restart the driveway motion sensor when it stops working"
  triggers:
    - trigger: state
      entity_id: binary_sensor.driveway_motion
      to: "unavailable"
      for:
        minutes: 5
  actions:
    - action: ffmpeg.restart
      data:
        entity_id: binary_sensor.driveway_motion
{% endexample %}

{% enddetails %}

### 自动化：每晚重新启动传感器

某些摄像头数据流会逐渐失去同步。每晚 03:00 重新启动 FFmpeg 传感器可以让它们重新开始。

- **触发器**：时间
  - **在时间**：03:00
- **动作**：FFmpeg: Restart
  - **实体**：留空以重新启动所有 FFmpeg 传感器

{% details "每晚重新启动传感器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Restart all FFmpeg sensors every night"
  triggers:
    - trigger: time
      at: "03:00:00"
  actions:
    - action: ffmpeg.restart
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
