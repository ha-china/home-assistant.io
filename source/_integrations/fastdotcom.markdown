---
description: 如何在 Home Assistant 中集成 Fast.com。
ha_release: 0.88
ha_domain: fastdotcom
---

**Fast.com** {% term integration %} 使用 [Fast.com](https://fast.com/) 网络服务来测量网络带宽性能。

{% note %}
目前，Fast.com 集成仅支持测量下载带宽。
如果您想测量下载以外的带宽指标（例如 ping 和上传），请使用 [Speedtest.net](/home-assistant/integrations/speedtestdotnet) 集成。
{% endnote %}

启用此集成后将自动创建 Fast.com 传感器。

默认情况下，每小时会运行一次测速。用户可以通过 `homeassistant.update_entity` 动作手动运行测速。

{% include integrations/config_flow.md %}

## 注意事项

- 在 Raspberry Pi 3 或更旧的设备上运行时，最大速度会受到其 100 Mbit/s 网卡的限制。
- 传感器将返回 15 秒测试期间测得的最大速度。
- 测速会根据您的网速消耗数据流量。如果您的互联网连接带宽有限，请务必考虑这一点。
