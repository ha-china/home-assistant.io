---
description: 显示国际空间站的位置以及太空中的人数
ha_release: 0.36
ha_domain: iss
---

**国际空间站（ISS）**{% term integration %}使用
[Open Notify API](http://open-notify.org/Open-Notify-API/ISS-Location-Now/)
来告诉你空间站当前的位置。

它还会告诉你太空中目前有多少人。

{% include integrations/config_flow.md %}

{% note %}

如果你在此集成的选项中启用“在地图上显示”，那么位置属性将被命名为
`latitude` 和 `longitude`。位置属性的默认名称是
`lat` 和 `long`，以避免在地图上显示它们。

{% endnote %}
