---
description: 将 Oral-B 设备集成到 Home Assistant 的说明。
ha_release: 2022.11
ha_domain: oralb
---

将 [Oral-B](https://oralb.com/) 设备集成到 Home Assistant 中。

{% include integrations/config_flow.md %}

启用并正常运行 [蓝牙](/home-assistant/integrations/bluetooth) 集成后，Oral-B 集成会自动发现设备。

该集成可以发现大多数支持蓝牙的 Oral-B 电动牙刷。未在下方列为受支持的牙刷可能无法被正确识别，或缺少某些模式。

## 支持的设备

- [IO Series 4](https://oralb.com/en-us/products/electric-toothbrushes/oral-b-io-series-4-clean-gum-care-rechargeable-electric-toothbrush-matte-white/)
- [IO Series 6](https://oralb.com/en-us/products/electric-toothbrushes/oral-b-io-series-6-rechargeable-electric-toothbrush-connected-coach-grey-opal/)
- [IO Series 7](https://oralb.com/en-us/products/electric-toothbrushes/io-series-7-electric-toothbrush-sapphire-blue/)
- [IO Series 8](https://oralb.com/en-us/products/shop-all/io-series-8-rechargeable-electric-toothbrush-black-onyx)
- [IO Series 9](https://oralb.com/en-us/products/electric-toothbrushes/io-series-9-rechargeable-electric-toothbrush-in-rose-quartz/)
- [Smart Series 4000](https://www.service.oralb.com/us/en/products/3754/)
- [Smart Series 6000](https://www.service.oralb.com/us/en/products/3754/)
- [Smart Series 7000](https://oralb.com/en-us/products/electric-toothbrushes/smart-7000-rechargeable-electric-toothbrush/)
- [Genius Series 8000](https://oralb.com/en-us/products/electric-toothbrushes/genius-8000-rechargeable-electric-toothbrush-pink/)
- [Genius Series 9000](https://www.service.oralb.com/us/en/products/3765/)
- [Genius Series 10000](https://www.service.oralb.com/us/en/products/3765/)
- [Triumph V2](https://www.service.oralb.com/us/en/products/3745/)
- [Genius X](https://www.service.oralb.com/us/en/products/3771/)

## 传感器

- 模式 - 所选的清洁模式，例如日常清洁。
- 分区数量 - 在移动应用的刷牙偏好中 **Set Pacer Visualisation** 里设置的刷牙区域。
- 分区 - 当前所处的刷牙目标分区（即，如果刷牙目标为 2:00 分钟，而您已刷到 0:37，则您处于第 2 分区）
- 时间 - 总刷牙时间（秒）。
- 牙刷状态 - 牙刷是正在运行还是空闲。
- 电池 - 牙刷电池电量百分比。

{% important %}
电池传感器的更新需要活动的蓝牙连接以及相对较近的距离。如果您使用 <a href="/home-assistant/connectivity/bluetooth/#remote-adapters-bluetooth-proxies" target="_blank">蓝牙代理</a>，请确保其支持活动连接。所有其他传感器均可通过活动或被动连接进行更新。
{% endimportant %}
