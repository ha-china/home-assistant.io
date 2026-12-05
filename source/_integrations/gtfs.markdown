---
description: 在 Home Assistant 中使用公共交通开放数据的说明。
ha_release: 0.17
ha_domain: gtfs
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**GTFS** {% term integration %} 集成将为您提供从公共交通车站/站点出发的下一班车时间及相关数据。数据来自您选择的公共交通管理机构，并以 [General Transit Feed Specification](https://developers.google.com/transit/gtfs/)（通常称为 GTFS）格式提供。

您需要找到一个有效的 GTFS 数据集，通常只需在互联网上搜索即可。大多数公共交通管理机构都会在某处提供 GTFS 数据，因为 Google 要求公共交通管理机构若希望出现在 Google 地图上，就必须提供这些数据。您也可以在 [Mobility Database](https://mobilitydatabase.org/) 上找到数据。

以下是一些示例：

- [Bay Area Rapid Transit (BART)](https://www.bart.gov/schedules/developers/gtfs) - 旧金山湾区的快速交通系统。
- [Metropolitan Transit Authority of New York City (MTA)](http://web.mta.info/developers/) - 为纽约大都会地区的地铁、公交、LIRR 和 Metro-North 提供独立的数据源。
- [Official Timetable Switzerland](https://opentransportdata.swiss/en/dataset/timetable-2019-gtfs) - 瑞士 2019 年的官方时刻表数据。

您需要下载一个 GTFS ZIP 文件，并将其放入配置目录中名为 `gtfs` 的文件夹内。为便于使用，建议将文件重命名为机构/数据源的名称（例如，使用 `bart.zip` 而不是 `google_transit_20160328_v1.zip`）。您也可以解压后将文件夹放入 `gtfs` 文件夹中。

数据将被转换为可查询的格式，并作为 SQLite3 数据库与源数据保存在一起。传感器会在每次启动时检查该 SQLite3 数据是否存在，如果未找到，则会重新导入 ZIP 文件/文件夹。

要更新数据，请删除 SQLite3 文件并重启 Home Assistant。

要查找您的站点 ID，请打开 ZIP 文件/解压后的文件夹中的 `stops.txt` 文件。ID 的格式因交通管理机构而异，但它是每一行中的第一个“列”（即第一个逗号之前的字符串）。

传感器属性将包含特定行程的所有相关信息，例如机构信息、起点和终点站点信息、起点和终点站点时间以及路线信息。

实际效果可能因所使用的交通管理机构而异。大多数机构遵循 GTFS 格式，但有些机构会做一些奇怪的事情，比如添加额外的列或使用不同的数据格式。如果您遇到任何与数据相关的问题，请向 [PyGTFS](https://github.com/jarondl/pygtfs) 项目报告，GTFS 传感器正是使用该项目来解析数据的。

**请注意**：这是一个_静态_数据源。目前，由于在 Python 3 中解析协议缓冲区格式存在问题，该传感器尚不支持 GTFS Realtime。一旦这些问题得到修复，将会添加 Realtime 支持。添加后，传感器将检查任何延误和公告，并根据需要在传感器中进行报告。

要启用 GTFS {% term integration %} 集成，您需要将其添加到 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: gtfs
    origin: STOP_ID
    destination: STOP_ID
    data: DATA_SOURCE
```

{% configuration %}
origin:
  description: 起点站点的站点 ID。
  required: true
  type: string
destination:
  description: 终点站点的站点 ID。
  required: true
  type: string
data:
  description: 包含 GTFS 数据的 ZIP 文件或文件夹的名称。它必须位于配置目录的 `gtfs` 文件夹内。
  required: true
  type: string
name:
  description: 在前端中使用的名称。
  required: false
  default: GTFS Sensor
  type: string
offset:
  description: "要查找的最小延迟时间。如果某班车的出发时间短于 `offset`，则将被忽略。该值可以以秒为单位（`integer`）设置，或使用以下 `time` 格式之一：`offset: 'HH:MM:SS'`、`offset: 'HH:MM'`。"
  required: false
  default: 0
  type: [integer, time]
include_tomorrow:
  description: 如果今天没有更多班次，则同时搜索明天的时刻表。
  required: false
  default: false
  type: boolean
{% endconfiguration %}
