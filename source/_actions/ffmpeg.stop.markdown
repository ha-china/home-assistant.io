---
title: "停止"
action: ffmpeg.stop
domain: ffmpeg
description: "停止分析基于 FFmpeg 的传感器的数据流。"
related_actions:
  - ffmpeg.start
  - ffmpeg.restart
---

使用此动作停止 FFmpeg 传感器。传感器将停止分析其摄像头或音频流，同时还能节省 FFmpeg 占用的处理能力。

此动作适用于 [FFmpeg motion](/home-assistant/integrations/ffmpeg_motion/) 和 [FFmpeg noise](/home-assistant/integrations/ffmpeg_noise/) 集成的二进制传感器，它们使用 [FFmpeg](/home-assistant/integrations/ffmpeg/) 来分析摄像头或音频流。

{% include actions/ui_header.md %}

要从自动化或脚本中停止 FFmpeg 传感器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **FFmpeg: Stop**。
6. 可选：在 **实体** 中选择 FFmpeg 传感器。留空则停止所有 FFmpeg 传感器。
7. 选择 **保存**。

此动作不支持目标。您需要改用 **实体** 选项来选择传感器。

### UI 中的选项

{% options_ui %}
Entity:
  description: 要停止的 FFmpeg 传感器。如果留空，该动作将应用于所有 FFmpeg 传感器。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `ffmpeg.stop`。基本示例如下：

{% example %}
action: |
  action: ffmpeg.stop
  data:
    entity_id: binary_sensor.driveway_motion
{% endexample %}

这将停止 `binary_sensor.driveway_motion` 传感器。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 要停止的一个或多个 FFmpeg 传感器。如果省略，该动作将应用于所有 FFmpeg 传感器。
  required: false
  type: [string, list]
{% endoptions_yaml %}

## 了解更多

- 传感器停止期间处于不可用状态。
- 已停止的传感器会保持停止状态，直到您再次启动它，或者直到 Home Assistant 重启且该传感器启用了 `initial_state`。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：到家时停止移动侦测分析

当您在家时，不需要车道摄像头的移动警报。停止传感器还能节省 FFmpeg 占用的处理能力。

- **触发器**：进入地理位置区域（zone）
  - **目标**：您
  - **地理位置区域**：家
- **动作**：FFmpeg: Stop
  - **实体**：车道移动（`binary_sensor.driveway_motion`）

{% details "到家时停止移动侦测分析的 YAML 示例" %}

{% example %}
automation: |
  alias: "Stop driveway motion analysis when I get home"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.you
      options:
        zone: zone.home
  actions:
    - action: ffmpeg.stop
      data:
        entity_id: binary_sensor.driveway_motion
{% endexample %}

{% enddetails %}

### 自动化：早上停止婴儿房的监听

在 07:00，当大家都起床后，停止婴儿房摄像头的 FFmpeg 噪声传感器。

- **触发器**：时间
  - **时间**：07:00
- **动作**：FFmpeg: Stop
  - **实体**：婴儿房噪声（`binary_sensor.nursery_noise`）

{% details "早上停止噪声传感器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Stop the nursery noise sensor in the morning"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: ffmpeg.stop
      data:
        entity_id: binary_sensor.nursery_noise
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
