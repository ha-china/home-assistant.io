---
description: 将 Dune HD 媒体播放器集成到 Home Assistant 的说明。
ha_release: 0.34
ha_domain: dunehd
---

**Dune HD** {% term integration %} 允许你从 Home Assistant 控制 [Dune HD 媒体播放器](https://dune-hd.com/eng/products/full_hd_media_players)。支持基于 Dune 发布的官方 [IP 协议](https://dune-hd.com/support/ip_control/dune_ip_control_overview.txt)。

支持固件版本为 110127_2105_beta 或更高版本的设备。部分功能可能取决于协议的版本（音量 / 静音控制仅在版本 2 及更高版本中可用）。

{% include integrations/config_flow.md %}
