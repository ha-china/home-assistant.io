---
description: 如何在 Home Assistant 中使用 OCR 识别七段数码管显示的说明。
ha_release: 0.45
og_image: /images/screenshots/ssocr.png
ha_domain: seven_segments
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**七段数码管 OCR** {% term integration %} 允许你通过 Home Assistant 读取物理七段数码管显示屏。使用 [`ssocr`](https://www.unix-ag.uni-kl.de/~auerswal/ssocr/) 提取由[摄像头](/home-assistant/integrations/camera/)观察到的显示屏上显示的值。

## 配置

要在你的安装中启用七段数码管显示屏的 OCR，请将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
image_processing:
  - platform: seven_segments
    source:
      - entity_id: camera.seven_segments
```

{% configuration %}
ssocr_bin:
  description: 命令行工具 `ssocr`。如果你对可执行文件使用了不同的名称，请设置此项。
  required: false
  default: ssocr
  type: string
x_position:
  description: 要裁剪区域左上角的 X 坐标。
  required: false
  default: 0
  type: integer
y_position:
  description: 要裁剪区域左上角的 Y 坐标。
  required: false
  default: 0
  type: integer
height:
  description: 要裁剪区域的高度。
  required: false
  default: 0
  type: integer
width:
  description: 要裁剪区域的宽度。
  required: false
  default: 0
  type: integer
rotate:
  description: 图像的旋转角度。
  required: false
  default: 0
  type: integer
threshold:
  description: 数字与背景之间差异的阈值。
  required: false
  default: 0
  type: integer
digits:
  description: 显示屏中的数字位数。
  required: false
  default: -1
  type: integer
extra_arguments:
  description: 要使用的其他参数。例如 `-D`、`dilation`、`erosion`、`greyscale` 或 `make_mono`。
  required: false
  type: string
source:
  description: 图像源列表。
  required: true
  type: list
  keys:
    entity_id:
      description: 用于获取图像的摄像头实体 ID。
      required: true
      type: string
    name:
      description: 此参数允许你覆盖 `image_processing` 实体的名称。
      required: false
      type: string
{% endconfiguration %}

### 设置过程

建议首次确定所需参数时直接使用 `ssocr`。这可能需要经过几次迭代才能得到结果

```bash
ssocr -D erosion crop 390 250 490 280 -t 20 -d 4 seven-seg.png
```

这将导致 {% term "`configuration.yaml`" %} 文件中出现以下条目：

```yaml
camera:
  - platform: local_file
    file_path: /home/homeassistant/.homeassistant/seven-seg.png
    name: seven_segments
image_processing:
  - platform: seven_segments
    x_position: 390
    y_position: 250
    height: 280
    width: 490
    threshold: 20
    digits: 4
    source:
      - entity_id: camera.seven_segments
```

<p class='img'>
  <img src='/home-assistant/images/screenshots/ssocr.png' />
</p>

借助[模板传感器](/home-assistant/integrations/template)，该值可以作为徽章显示。

```yaml
# Example configuration.yaml entry
template:
  - sensor:
      - name: "Ampere"
        unique_id: power_meter
        default_entity_id: sensor.power_meter
        state: >
          {{ states('image_processing.sevensegment_ocr_seven_segments') }}
        unit_of_measurement: "A"
```
