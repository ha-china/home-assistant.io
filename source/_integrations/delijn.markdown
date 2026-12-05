---
description: 将 De Lijn（法兰德斯公共交通公司）的发车时间集成到 Home Assistant 的说明。
ha_release: 0.97
ha_domain: delijn
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**De Lijn** {% term integration %} 将为您提供比利时法兰德斯地区 De Lijn 公共交通网络中特定站点的下一班公交车、有轨电车或地铁的发车时间。

## 设置

在 [De Lijn Open Data portal](https://data.delijn.be/) 创建开发者账户，以获取免费的 API 订阅密钥。
要获取有效的站点 ID，请查看实体站牌上的 6 位数字，或访问 De Lijn 网站的[站点页面](https://www.delijn.be/en/haltes/)。

## 配置

要启用此传感器，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: delijn
    api_key: "API_SUBSCRIPTION_KEY"
    next_departure:
    - stop_id: 'STOP_ID'
```

{% configuration %}
api_key:
  description: "访问 De Lijn API 所需的 API 订阅密钥。"
  required: true
  type: string
next_departure:
  description: 一个或多个发车传感器。
  required: true
  type: list
  keys:
    stop_id:
      description: "站点 ID，例如 `200552`。"
      required: true
      type: string
    number_of_departures:
      description: "指定要获取的站点最大发车/经过班次数"
      required: false
      default: 5
      type: integer
{% endconfiguration %}

## 示例

### 完整配置

下面的示例展示了一个包含两个传感器的完整配置，只需将 abcdefg 替换为实际的 API 订阅密钥即可。第一个 stop_id 将返回默认的接下来 5 个班次，第二个 stop_id 已被强制设置为返回接下来 20 个班次。

```yaml
# Example configuration.yaml entry
sensor:
  # De Lijn public transport
  - platform: delijn
    api_key: "abcdefg"
    next_departure:
    - stop_id: '200018'
    - stop_id: '201169'
      number_of_departures: 20
```

## 自定义仪表盘卡片

与以下自定义仪表盘卡片配合使用效果最佳：[delijn-card](https://github.com/bollewolle/delijn-card)
