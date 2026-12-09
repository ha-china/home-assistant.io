---
title: "启动"
action: ffmpeg.start
domain: ffmpeg
description: "开始分析基于 FFmpeg 的传感器的流。"
related_actions:
  - ffmpeg.stop
  - ffmpeg.restart
---

使用此动作可启动 FFmpeg 传感器，使其重新开始分析摄像头或音频流。例如，你只希望在离家时对车道摄像头启用移动侦测。

此动作适用于 [FFmpeg motion](/home-assistant/integrations/ffmpeg_motion/) 和 [FFmpeg noise](/home-assistant/integrations/ffmpeg_noise/) 集成中的二进制传感器，这些集成使用 [FFmpeg](/home-assistant/integrations/ffmpeg/) 分析摄像头或音频流。

{% include actions/ui_header.md %}

要从自动化或脚本中启动 FFmpeg 传感器：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **FFmpeg: 启动**。
6. 可选：在 **实体** 中，选择 FFmpeg 传感器。留空则启动所有 FFmpeg 传感器。
7. 选择 **保存**。

此动作不支持目标。你改用 **实体** 选项来选择传感器。

### UI 中的选项

{% options_ui %}
实体:
  description: 要启动的 FFmpeg 传感器。如果留空，该动作将应用于所有 FFmpeg 传感器。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `ffmpeg.start`。基本示例如下：

{% example %}
action: |
  action: ffmpeg.start
  data:
    entity_id: binary_sensor.driveway_motion
{% endexample %}

这会启动 `binary_sensor.driveway_motion` 传感器。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 要启动的一个或多个 FFmpeg 传感器。如果省略，该动作将应用于所有 FFmpeg 传感器。
  required: false
  type: [string, list]
{% endoptions_yaml %}

## 须知

- 使用 `initial_state: false` 设置的传感器在 Home Assistant 启动时不会自行启动。请使用此动作启动它。
- 如果传感器已在运行，此动作没有效果。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：离家时启动移动分析

当你离开家时，你希望了解车道摄像头上的移动情况。此自动化会在你离家时启动 FFmpeg motion 传感器。

- **触发器**：离开区域
  - **目标**：你
  - **区域**：家
- **动作**：FFmpeg: 启动
  - **实体**：车道移动（`binary_sensor.driveway_motion`）

{% details "离家时启动移动分析的 YAML 示例" %}

{% example %}
automation: |
  alias: "当我离开时启动车道移动分析"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.you
      options:
        zone: zone.home
  actions:
    - action: ffmpeg.start
      data:
        entity_id: binary_sensor.driveway_motion
{% endexample %}

{% enddetails %}

### 自动化：就寝时开始监听婴儿房

在 19:30 启动婴儿房摄像头的 FFmpeg noise 传感器，以便你知道宝宝何时醒来。

- **触发器**：时间
  - **时间**：19:30
- **动作**：FFmpeg: 启动
  - **实体**：婴儿房噪音（`binary_sensor.nursery_noise`）

{% details "就寝时启动噪音传感器的 YAML 示例" %}

{% example %}
automation: |
  alias: "就寝时启动婴儿房噪音传感器"
  triggers:
    - trigger: time
      at: "19:30:00"
  actions:
    - action: ffmpeg.start
      data:
        entity_id: binary_sensor.nursery_noise
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
