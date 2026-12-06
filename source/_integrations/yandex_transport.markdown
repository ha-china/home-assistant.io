---
description: 如何在 Home Assistant 中设置 Yandex Transport 的说明。
ha_release: '0.100'
ha_domain: yandex_transport
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Yandex Transport** {% term integration %} 集成使用 [Yandex Maps](https://maps.yandex.ru/)，它会为您提供距离公交车/有轨电车等站点下一班发车的时间。

[Yandex Maps](https://maps.yandex.ru/) 网站可以帮助确定您公交站点的 ID。您可以通过点击地图选择一个公交站点，然后查看 URL：

`https://yandex.ru/maps/213/moscow/?ll=37.722565%2C55.806662&masstransit%5BstopId%5D=stop__9642962&mode=masstransit&z=16.52`

其中站点 ID 为：**stop__9642962**

如果您只想跟踪特定的路线，可以在 routes 部分中添加它们。

## 配置

要启用 Yandex Transport，请将以下行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: yandex_transport
    stop_id: YOUR_STOP_ID
```

{% configuration %}
stop_id:
  description: 要获取信息的交通站点的 ID。
  required: true
  type: string
routes:
  description: "该站点特定公交、有轨电车等路线的列表。这与公交车编号相同，例如 `83`。如果路线中包含西里尔字母，请将它们以西里尔字母写入 `configuration.yaml`。"
  required: false
  type: list
name:
  description: 此传感器的友好名称。
  required: false
  default: Yandex Transport
  type: string
{% endconfiguration %}

## 完整配置示例

以下配置示例展示了条目的可能形式：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: yandex_transport
    name: Bus_to_subway
    stop_id: stop__9639579
    routes:
      - 63
      - 179
      - 179к
      - 154
      - 591
      - 677к
```

## 实体选项

您可以使用仪表盘卡片配置下一班车的查看信息。
要在您的 `default_view` 中启用相对时间的显示，请添加以下行：

```yaml
# Example default_view entry
views:
    cards:
      - entities:
          - entity: sensor.yandex_transport
            format: relative
        type: entities
    path: default_view
```

数据由 https://maps.yandex.ru 提供
