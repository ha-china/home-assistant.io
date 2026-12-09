---
description: 使用 DOODS 检测和识别物体。
ha_release: '0.100'
ha_domain: doods
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**DOODS** 图像处理{% term integration %}允许您使用 [DOODS](https://github.com/snowzach/doods/) 检测和识别摄像头图像中的物体。实体的状态是检测到的物体数量，识别出的物体及其数量会列在 `summary` 属性中。`matches` 属性为每个检测类别提供识别的置信度 `score` 以及物体的边界 `box`。

## 设置

在使用此集成之前，需要先运行 DOODS 软件。运行 DOODS 软件的方式：

- 作为 [Home Assistant 应用](https://github.com/snowzach/hassio-addons)运行
- 作为 [Docker 容器](https://hub.docker.com/r/snowzach/doods)运行

## 配置

要在您的安装中启用此集成，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
image_processing:
  - platform: doods
    url: "http://<my doods server>:8080"
    detector: default
    source:
      - entity_id: camera.front_yard
```

{% configuration %}
source:
  description: 图像来源列表。
  required: true
  type: map
  keys:
    entity_id:
      description: 用于获取图片的摄像头实体 ID。
      required: true
      type: string
    name:
      description: 此参数允许您覆盖 `image_processing` 实体的名称。
      required: false
      type: string
url:
    description: DOODS 服务器的 URL。
    required: true
    type: string
auth_key:
    description: 在 DOODS 配置文件中设置的身份验证密钥，或作为 Docker 环境变量（DOODS_AUTH_KEY）设置。
    required: false
    type: string
timeout:
    description: 请求超时时间（以秒为单位）。
    required: false
    type: integer
    default: 90
detector:
    description: 要使用的 DOODS 检测器。
    required: true
    type: string
confidence:
    description: 未显式设置时，检测到的物体使用的默认置信度。
    required: false
    type: float
area:
    description: 全局检测区域。此框内的物体将被报告。图像顶部为 0，底部为 1。左右方向同理。
    required: false
    type: map
    keys:
      top:
        description: 顶线，定义为距图像顶部的百分比。
        required: false
        type: float
        default: 0
      left:
        description: 左线，定义为距图像左侧的百分比。
        required: false
        type: float
        default: 0
      bottom:
        description: 底线，定义为距图像顶部的百分比。
        required: false
        type: float
        default: 1
      right:
        description: 右线，定义为距图像左侧的百分比。
        required: false
        type: float
        default: 1
      covers:
        description: 如果为 true，则检测目标必须完全位于此框内。如果为 false，则检测目标的任何部分位于框内即会触发。
        required: false
        type: boolean
        default: true
file_out:
    description: 集成用于保存处理后图像（包括边界框）的[模板](/home-assistant/docs/templating/where-to-use/#processing-incoming-data)。`camera_entity` 可作为触发源摄像头的 `entity_id` 字符串使用。
    required: false
    type: list
labels:
    description: 所选标签模型的相关信息。
    required: false
    type: map
    keys:
      name:
        description: 要选择进行检测的物体标签。
        required: true
        type: string
      confidence:
       description: 所选标签的最低置信度。
       required: false
       type: float
      area:
        description: 自定义检测区域。只有完全位于此框内的物体才会被报告。图像顶部为 0，底部为 1。左右方向同理。
        required: false
        type: map
        keys:
          top:
            description: 顶线，定义为距图像顶部的百分比。
            required: false
            type: float
            default: 0
          left:
            description: 左线，定义为距图像左侧的百分比。
            required: false
            type: float
            default: 0
          bottom:
            description: 底线，定义为距图像顶部的百分比。
            required: false
            type: float
            default: 1
          right:
            description: 右线，定义为距图像左侧的百分比。
            required: false
            type: float
            default: 1
          covers:
            description: 如果为 true，则检测目标必须完全位于此框内。如果为 false，则检测目标的任何部分位于框内即会触发。
            required: false
            type: boolean
            default: true

{% endconfiguration %}

## 支持的标签

`default` 和 `tensorflow` 两种检测器均使用[此文件](https://raw.githubusercontent.com/amikelive/coco-labels/master/coco-labels-2014_2017.txt)中的标签。

## 配置示例


```yaml
# Example advanced configuration.yaml entry
image_processing:
  - platform: doods
    scan_interval: 1000
    url: "http://<my doods server>:8080"
    timeout: 60
    detector: default
    auth_key: 2up3rL0ng4uthK3y
    source:
      - entity_id: camera.front_yard
    file_out:
      - "/tmp/{{ camera_entity.split('.')[1] }}_latest.jpg"
      - "/tmp/{{ camera_entity.split('.')[1] }}_{{ now().strftime('%Y%m%d_%H%M%S') }}.jpg"
    confidence: 50
    # This global detection area is required for all labels
    area:
      # Exclude top 10% of image
      top: 0.1
      # Exclude right 5% of image
      right: 0.95
      # The entire detection must be inside this box
      covers: true
    labels:
      - name: person
        confidence: 40
        area:
          # Exclude top 10% of image
          top: 0.1
          # Exclude right 15% of image
          right: 0.85
          # Any part of the detection inside this area will trigger
          covers: false
      - car
      - truck
```

## 优化资源

[图像处理集成](/home-assistant/integrations/image_processing/)会按照 `scan_interval` 给定的固定周期处理摄像头图像。由于默认的 `scan_interval` 为 10 秒，即使摄像头图像没有变化，也会导致过多的处理。您可以通过在配置中添加 `scan_interval: 10000`（将间隔设置为 10,000 秒）来覆盖此设置，然后在真正需要执行处理时调用 `image_processing.scan` 动作。

```yaml
# Example advanced configuration.yaml entry
image_processing:
  - platform: doods
    scan_interval: 10000
    source:
      - entity_id: camera.driveway
      - entity_id: camera.backyard
```

```yaml
# Example advanced automations.yaml entry
- alias: "Doods scanning"
  triggers:
     - trigger: state
       entity_id:
         - binary_sensor.driveway
  actions:
    - action: image_processing.scan
      target:
        entity_id: image_processing.doods_camera_driveway
```
