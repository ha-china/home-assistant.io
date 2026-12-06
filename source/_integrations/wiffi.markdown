---
description: 支持来自 stall.biz 的 WIFFI 设备，例如 Weatherman、Rainyman 等。
ha_release: '0.110'
ha_domain: wiffi
---

这个 **Wiffi** {% term integration %} 允许你将 [STALL WIFFI](https://stall.biz) 设备直接连接到 Home Assistant。

{% include integrations/config_flow.md %}

## 配置 WIFFI 设备

1. 将 "CCU-IP Adresse myCCUIP" 设置为 Home Assistant 的 IP 地址。
2. 使用参数 "send_json" 将 JSON 电报的端口设置为已配置的服务器端口。

Home Assistant 将在配置的端口上打开一个 TCP 服务器套接字，并监听来自 STALL WIFFI 设备的传入电报。新设备的实体（entity）将被自动添加。
