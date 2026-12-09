---
description: 有关如何使用 Home Assistant 设置图像处理的说明。
ha_release: 0.36
ha_domain: image_processing
---

图像处理使 Home Assistant 能够处理来自[摄像头](/home-assistant/integrations/#camera)的图像。仅支持摄像头实体作为来源。

{% include integrations/building_block_integration.md %}

## 图像处理状态

图像处理实体的状态取决于提供它的集成。对于人脸识别，状态是置信度最高的人物的名称，或检测到的动作。如果该集成不报告置信度，则状态是检测到的人脸数量。

此外，该实体还可以具有以下状态。每一项先显示界面标签，随后是存储的状态：

- **不可用**（`unavailable`）：该实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

## ALPR

ALPR 实体具有车辆计数器属性 `vehicles`，所有找到的车牌都存储在 `plates` 属性中。

在 OpenALPR 找到新车牌后，会触发 `found_plate` 事件。

```yaml
# Example configuration.yaml automation entry
automation:
- alias: "Open garage door"
  triggers:
    - trigger: event
      event_type: image_processing.found_plate
      event_data:
        entity_id: openalpr.camera_garage_1
        plate: BE2183423
...
```

以下事件属性将会存在（取决于平台）：`entity_id`、`plate`、`confidence`

## Face

Face 实体具有人脸计数器属性 `total_faces`，所有人脸数据都存储在 `faces` 属性中。

在 Face 实体找到人脸后，会触发 `detect_face` 事件。

```yaml
# Example configuration.yaml automation entry
automation:
- alias: "Known person in front of my door"
  triggers:
    - trigger: event
      event_type: image_processing.detect_face
      event_data:
        entity_id: image_processing.door
        name: "Hans Maier"
...
```

以下事件属性将会存在（取决于平台）：`entity_id`、`name`、`confidence`、`age`、`gender`、`motion`、`glasses`

## scan_interval 与优化资源

图像处理集成会以 `scan_interval` 给定的固定周期处理来自摄像头的图像。如果摄像头上的图像没有变化，这会导致过度处理，因为默认的 `scan_interval` 是 10 秒。你可以通过在配置中添加 `scan_interval: 10000`（将间隔设置为 10,000 秒）来覆盖此设置，然后在你实际想要执行处理时调用 `image_processing.scan` 动作。

```yaml
# Example configuration.yaml
sensor:
- platform: _AN_IMAGE_PROCESSING_PLATFORM_
  scan_interval: 10000
...
automation:
- alias: "Scan for faces when motion is detected"
  triggers:
    - trigger: motion.detected
      target:
        entity_id: binary_sensor.door_motion_sensor
  actions:
    - action: image_processing.scan
      target:
        entity_id: image_processing.door
...
```

{% include integrations/actions.md %}
