---
description: 将 CityBikes API 的数据集成到 Home Assistant 的说明。
ha_release: 0.49
ha_domain: citybikes
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**CityBikes** {% term integration %} 集成会监控所选区域内共享单车站点的自行车可用情况。数据由 [CityBikes](https://citybik.es/#about) 提供，该服务支持世界各地的共享单车系统。

## 配置

要启用该集成，请将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry (using radius)
sensor:
  - platform: citybikes
    radius: 200
```

{% configuration %}
name:
  description: 该组被监控站点的基础名称。该组中每个被监控站点的实体 ID 都会以此基础名称作为前缀，同时还会加上网络 ID。
  required: false
  type: string
network:
  description: 要轮询的共享单车系统名称。
  required: false
  default: 默认为在被监控位置运营的系统。
  type: string
latitude:
  description: 被监控位置周围的纬度，自行车站点将围绕该位置进行监控。
  required: false
  default: 默认为您的 `configuration.yaml` 文件中的纬度。
  type: string
longitude:
  description: 被监控位置周围的经度，自行车站点将围绕该位置进行监控。
  required: false
  default: 默认为您的 `configuration.yaml` 文件中的经度。
  type: string
radius:
  description: 围绕被监控位置的半径（单位为米或英尺，取决于 Home Assistant 的配置）。只有距离小于该值的站点才会被监控。`radius` 和 `stations` 必须提供其中之一。
  required: false
  type: integer
stations:
  description: 要监控的特定站点列表。该列表应包含站点的 `ID` 或 `UID`，可从 CityBikes API 获取。`radius` 和 `stations` 必须提供其中之一。
  required: false
  type: list
{% endconfiguration %}

## 示例

更多配置示例：

```yaml
# Example configuration.yaml entry (using a list of stations)
sensor:
  - platform: citybikes
    name: Work Stations
    stations:
      - 123
      - 145
      - 436
```
