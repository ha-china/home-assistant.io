---
title: "Scan"
action: image_processing.scan
domain: image_processing
description: "Processes an image from a camera right away."
---
使用此动作可以让图像处理 {% term entity %} 立即处理其摄像头传来的当前图像，而无需等待下一次计划运行。

这是让图像处理保持高效的常用方法。将扫描间隔设置得长一些，使实体几乎不会自行处理，并在重要的时刻运行此动作，例如运动传感器触发时。

{% include actions/ui_header.md %}

要通过自动化或脚本处理图像：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在**当……时**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**那么执行**部分，选择**添加动作**。
5. 选择您要控制的内容。在**按目标**下（参见[目标](#targets)），选择您要运行的图像处理实体。
6. 从该目标显示的动作中，选择**扫描**。
7. 选择**保存**。

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `image_processing.scan`。一个基本示例如下：

{% example %}
action: |
  action: image_processing.scan
  target:
    entity_id: image_processing.door
{% endexample %}

这会处理 `image_processing.door` 背后摄像头传来的当前图像。

{% include actions/targets.md %}

## 实用信息

- 处理有时需要较长时间。处理完成后，结果会显示在实体的状态和属性中，而平台发送的任何事件（例如 `image_processing.detect_face`）也会随后发出。
- 图像处理实体会按照由其 `scan_interval` 设定的时间表进行处理，默认为 10 秒。如果您只需要在特定时刻获得结果，请设置较长的间隔，并改用此动作。
- 只有摄像头实体可以用作图像来源。有关这些实体报告的内容，请参见[图像处理](/integrations/image_processing/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：检测到运动时扫描人脸

仅当运动传感器检测到动静时，才处理门口的摄像头图像。

- **触发器**：检测到运动
  - **目标**：门口运动传感器
- **动作**：扫描
  - **目标**：门口

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Scan for faces when motion is detected"
    triggers:
      - trigger: motion.detected
        target:
          entity_id: binary_sensor.door_motion_sensor
    actions:
      - action: image_processing.scan
        target:
          entity_id: image_processing.door
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
