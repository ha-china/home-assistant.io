---
description: 如何将 QR Code 识别集成到 Home Assistant 的说明。
ha_release: 0.87
ha_domain: qrcode
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**QR Code** {% term integration %} 集成支持从摄像头识别二维码。

要使其运行，请安装 `zbar-tools`（Ubuntu 18.04）

## 配置

要启用此功能，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
image_processing:
  - platform: qrcode
    source:
      - entity_id: camera.door
```

{% configuration %}
source:
  description: 图像来源列表。
  required: true
  type: list
  keys:
    entity_id:
      description: 用于获取图片的摄像头实体（entity）ID。
      required: true
      type: string
    name:
      description: 此参数允许您覆盖 `image_processing` 实体的名称。
      required: false
      type: string
{% endconfiguration %}

## 基本示例

使用此集成的自动化可能如下所示：

```yaml
automation:
  - alias: "Catch QR code and arm the alarm system"
    triggers:
      - trigger: state
        entity_id: image_processing.qr_front_door
        to: ARM_QR_CODE_VALUE
    actions:
      - action: alarm_control_panel.alarm_arm_away
        target:
          entity_id: alarm_control_panel.home_alarm
        data:
          code: MY_ALARM_CODE
```
