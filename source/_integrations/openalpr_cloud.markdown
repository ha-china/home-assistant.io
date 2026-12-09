---
description: 如何将 OpenALPR 云端的车牌识别集成到 Home Assistant 的说明。
ha_release: 0.36
ha_domain: openalpr_cloud
related:
  - docs: /docs/configuration/
    title: 配置文件
---

Home Assistant 的 [OpenALPR](https://www.openalpr.com/) {% term integration %} 允许您处理摄像头拍摄的车牌。这使您可以根据车牌打开车库门或触发任何其他[自动化](/home-assistant/integrations/automation/)。

要在自动化规则中使用识别结果，
请查看[集成](/home-assistant/integrations/image_processing/)页面。

### 配置

要启用 OPENALPR {% term integration %}，请将其添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
image_processing:
 - platform: openalpr_cloud
   api_key: YOUR_API_KEY
   region: eu
   source:
    - entity_id: CAMERA.GARAGE
```

{% configuration %}
region:
  description: 国家或地区。支持的[取值](https://github.com/openalpr/openalpr/tree/master/runtime_data/config)列表。
  required: true
  type: string
api_key:
  description: 您需要来自 [OpenALPR Cloud](https://cloud.openalpr.com/) 的 API 密钥。
  required: true
  type: string
confidence:
  description: 交给 Home Assistant 处理所需的最低置信度百分比。
  required: false
  type: integer
  default: 80
source:
  description: 图像来源列表。
  required: true
  type: list
  keys:
    entity_id:
      description: 用于获取图片的摄像头实体 ID。
      required: true
      type: string
    name:
      description: 此参数允许您覆盖 OpenALPR 实体的名称。
      required: false
      type: string
{% endconfiguration %}
