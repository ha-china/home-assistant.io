---
description: 关于如何在 Home Assistant 中集成 NILU 空气污染数据的说明。
ha_release: 0.87
ha_domain: nilu
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**NILU** {% term integration %} 集成显示来自挪威境内 NILU（挪威空气研究所/Norsk Institutt for luftforskning）传感器站的当前空气质量测量数据。它将来自 [luftkvalitet.info](https://www.luftkvalitet.info) 和 [nilu.no](https://nilu.no/) 开放 API 的数据提供给 Home Assistant 使用。

## 配置

要启用此 {% term integration %} 集成，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下几行代码。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
air_quality:
  - platform: nilu
```

{% configuration %}
latitude:
  description: 手动指定纬度。默认情况下，该值将从 Home Assistant 配置中获取。
  required: false
  type: float
  default: 由 Home Assistant 配置提供。
longitude:
  description: 手动指定经度。默认情况下，该值将从 Home Assistant 配置中获取。
  required: false
  type: float
  default: 由 Home Assistant 配置提供。
name:
  description: 在前端使用的传感器名称。
  required: false
  default: NILU
  type: string
area:
  description: 用于获取传感器站的区域名称。请参阅下方可用区域列表。
  required: exclusive
  type: string
stations:
  description: 用于获取测量数据的特定站点名称。
  required: exclusive
  type: string
show_on_map:
  description: 在地图上显示传感器站位置的选项。
  required: false
  default: false
  type: boolean
{% endconfiguration %}

## 健康风险指数说明

在 NILU 站点的属性中，会有一个 `nilu pollution index`（NILU 污染指数）。它表示传感器站周围区域的空气污染程度。以下是这些指数含义的详细说明。

### 低

与所测空气污染相关的健康风险较低或没有健康风险。建议进行户外活动。

### 中等

部分哮喘患者、患有其他呼吸系统疾病以及严重心血管疾病的人群可能会出现健康影响。绝大多数人可以进行户外活动，但有些人应考虑在高交通流量或高排放区域的自身活动。

### 高

哮喘患者、患有其他呼吸系统疾病以及严重心血管疾病的人群可能会出现健康影响。有呼吸系统不适（哮喘、支气管炎）的儿童以及患有严重心脏或呼吸系统疾病的成人应减少户外活动，并避免停留在污染最严重的区域。

### 极高

人群中的敏感群体可能出现健康影响。健康人群也可能出现呼吸道刺激和不适。有心脏或呼吸系统不适的人群应减少户外活动，并避免停留在污染最严重的区域。

来源：[健康建议与污染等级](https://luftkvalitet.miljodirektoratet.no/artikkel/en/articles/health-recommendations-and-pollution-classes/)

## 可用区域

`area` 配置仅限于 NILU 定义的区域。以下是可用区域列表：

- `Bergen`
- `Birkenes`
- `Bodø`
- `Brumunddal`
- `Bærum`
- `Drammen`
- `Elverum`
- `Fredrikstad`
- `Gjøvik`
- `Grenland`
- `Halden`
- `Hamar`
- `Harstad`
- `Hurdal`
- `Karasjok`
- `Kristiansand`
- `Kårvatn`
- `Lillehammer`
- `Lillesand`
- `Lillestrøm`
- `Lørenskog`
- `Mo i Rana`
- `Moss`
- `Narvik`
- `Oslo`
- `Prestebakke`
- `Sandve`
- `Sarpsborg`
- `Stavanger`
- `Sør-Varanger`
- `Tromsø`
- `Trondheim`
- `Tustervatn`
- `Zeppelinfjellet`
- `Ålesund`

## 配置示例

从 Home Assistant 位置周围的传感器站添加健康风险监测的示例。

```yaml
# Example configuration.yaml entry
# Adds all sensor stations within 20km.
air_quality:
  - platform: nilu
```

将传感器同时添加到地图上的示例。

```yaml
# Example configuration.yaml entry
# Adds all sensor stations within 20km.
# Additionally adds the sensors to the map.
air_quality:
  - platform: nilu
    show_on_map: true
```

特定站点的示例。

```yaml
# Example configuration.yaml entry
# Monitors stations 'Alnabru'
air_quality:
  - platform: nilu
    stations:
      - Alnabru
```

从指定区域获取站点并为传感器指定自定义名称的示例。

```yaml
# Example configuration.yaml entry
# Stations from specific area, 'Bergen'
# Custom name for the sensors.
air_quality:
  - platform: nilu
    area: Bergen
    name: Forurensing Bergen
```
