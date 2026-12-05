---
description: 在 Home Assistant 中设置 ReCollect Waste 传感器的说明。
ha_release: 0.87
ha_domain: recollect_waste
---

**ReCollect Waste** {% term integration %} 集成允许您从 [ReCollect Waste](https://recollect.net/waste-haulers/) 跟踪下一次预定的垃圾收集时间以及垃圾类型。

要使用此集成，您必须知道您的 ReCollect Place ID 和 Service ID。通常，使用 ReCollect 的城市/市政当局会提供一种订阅包含收集日期的日历的方式。如果您查看该日历的 iCal URL，Place ID 和 Service ID 就嵌入在其中：

```text
webcal://recollect.a.ssl.fastly.net/api/places/PLACE_ID/services/SERVICE_ID/events.en-US.ics
```

从 ReCollect Waste 拉取数据的默认频率是每天一次（86400 秒）。

{% warning %}
ReCollect Waste 传感器使用 ReCollect API <strong>URL</strong> 来获取数据，而不是 ReCollect 的官方 API。请自行承担使用风险。
{% endwarning %}

{% include integrations/config_flow.md %}
