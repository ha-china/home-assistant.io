---
description: 关于如何在挪威设置公共交通出发监控的说明。
ha_release: 0.84
ha_domain: entur_public_transport
---

**Entur** {% term integration %} 集成提供挪威境内任何公交车站、汽车轮渡码头、火车站、机场和人员轮渡码头即将出发的实时信息。

对于配置中给出的每个停靠点，都会为该停靠点挂载一个传感器。它会在状态中显示距离最近出发的剩余分钟数，同时也会在属性中显示后续的出发信息。此外还包含该出发信息是实时监控还是来自时刻表，以及延误了多少分钟等信息。

实时数据从 [Entur](https://www.entur.no) 获取。Entur 是一项根据[开源许可证](https://data.norge.no/nlod/no)收集并交付挪威所有可用公共交通信息的服务。

{% note %}
请注意，底层 API 有速率限制，为避免您的实例被 Entur 封锁，传感器每 45 秒才获取一次新信息。建议不要将更新频率设置得比这更频繁。
{% endnote %}

## 配置

```yaml
# Example configuration.yaml entry
sensor:
  - platform: entur_public_transport
    stop_ids:
      - 'STOP_ID_1'
      - 'STOP_ID_2'
```

{% configuration %}
stop_ids:
  description: 要监控出发时间的停靠点或站台列表。
  required: true
  type: list
name:
  description: 覆盖传感器名称的部分内容。
  required: false
  type: string
  default: Entur
expand_platforms:
  description: 是否为停靠点下的每个站台创建额外的传感器。
  required: false
  type: boolean
  default: true
show_on_map:
  description: 是否将站台位置添加到传感器和地图上。
  required: false
  type: boolean
  default: false
line_whitelist:
  description: 应在生成的传感器中列入白名单的线路列表，只有当定义的线路预计离开站台或车站时才会显示。您希望在任意传感器上显示的所有线路都应包含在此列表中。
  required: false
  type: list
omit_non_boarding:
  description: 传感器是否应移除不再搭载新乘客或已到达终点站的出发信息。
  required: false
  type: boolean
  default: true
number_of_departures:
  description: 传感器属性中应显示的出发信息数量。最大 10，最小 2。
  required: false
  type: integer
  default: 2
{% endconfiguration %}

## 使用示例

多个停靠点的示例，为车站下的每个站台扩展了传感器，并将站台添加到地图上。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: entur_public_transport
    name: Transport
    expand_platforms: true
    show_on_map: true
    stop_ids:
      - 'NSR:StopPlace:548'   # Bergen train station
      - 'NSR:StopPlace:737'   # Trondheim airport
      - 'NSR:StopPlace:5850'  # Grorud T bus stop
      - 'NSR:StopPlace:58652' # Mortavika ferry
      - 'NSR:StopPlace:27639' # Sør-Hidle quay
      - 'NSR:Quay:48550'      # Fiskepiren bus stop platform 1
```

在每个停靠点将一条线路列入白名单的示例。

```yaml
# Example configuration.yaml entry
sensor:
  - platform: entur_public_transport
    stop_ids:
      - 'NSR:Quay:7333'
      - 'NSR:Quay:48550'
      - 'NSR:StopPlace:596'
    line_whitelist:
      - 'RUT:Line:1'
      - 'KOL:Line:1000_236'
      - 'NSB:Line:59'
```

## 获取停靠点 ID

[Entur 的行程规划器](https://entur.no)提供了挪威所有停靠点的地图。使用该地图找到您感兴趣的停靠点。当您找到其中一个停靠点后，点击它。

此时网页浏览器的地址栏中应包含带有该 ID 的 URL，如下所示：

`https://entur.no/nearby-stop-place-detail?id=NSR:StopPlace:32376`

停靠点 ID 是 URL 中 `id=` 参数后面的内容。将其复制粘贴到配置中。

## 常见问题 - 故障排除

**问：** 我有多个停靠点 ID，并为一条线路添加了白名单。现在一些停靠点显示 `unknown`。

**答：** 线路白名单会对所有停靠点生效。因此，您必须在所有停靠点上将您感兴趣的所有线路都列入白名单。

---

**问：** 我已经为线路添加了白名单，之前一切正常，但现在突然停止更新了。

**答：** 一些交通公司，例如 Rogaland 的 Kolumbus，其线路 ID 末尾带有运行编号。这些编号会定期更新，导致白名单失效。需要重新添加新的线路 ID。大多数情况下，编号会递增 1。

---

**问：** 我在哪里可以找到要添加到白名单中的线路 ID？

**答：** 传感器会显示线路 ID，这是查找线路 ID 的推荐方式，同时我们也在等待“Nasjonalt Stoppestedregister”（国家停靠点登记系统）公开。您也可以在浏览器中使用开发者工具查看 [Entur 的行程规划器](https://en-tur.no)中的流量来查看线路 ID。
