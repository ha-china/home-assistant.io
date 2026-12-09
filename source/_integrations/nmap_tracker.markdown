---
description: 将 Nmap 集成到 Home Assistant 的说明。
ha_release: 0.7
ha_domain: nmap_tracker
---

作为基于路由器的设备追踪的替代方案，可以使用 Nmap 直接扫描网络中的设备。要扫描的 IP 地址可以用 Nmap 能理解的任何格式指定，包括网络前缀表示法（`192.168.1.1/24`）和范围表示法（`192.168.1.1-255`）。

{% note %}
  请记住，现代智能手机在空闲时通常会关闭 WiFi。像这样简单的追踪器单独使用时可能并不可靠。
{% endnote %}

{% include integrations/config_flow.md %}

一个自定义 Nmap 扫描器的示例：
![nmap customization example](/home-assistant/images/integrations/nmap/nmap_customization_example.png)

{% configuration_basic %}
Network addresses to scan:
  description: 使用 [CIDR 表示法](https://en.wikipedia.org/wiki/Classless_Inter-Domain_Routing)指定要扫描的网络范围。在上面的示例中，将扫描从 `192.168.100.0` 到 `192.168.103.255` 的地址。
Minimum number of minutes between scans of active devices:
  description: 扫描的频率。数值越小，检测设备连接和断开的速度越快，但通常以设备电池续航为代价。上面的示例将每分钟扫描一次。
Network addresses to exclude from scanning:
  description: 不扫描的 IP 地址列表，以逗号分隔。上面的示例将跳过 `192.168.100.150`。
Raw configurable scan options for Nmap:
  description: Nmap 命令行参数，可用于配置 Nmap 扫描网络的方式。更多详情请参阅 [Nmap 参考指南](https://nmap.org/book/man.html)。
{% endconfiguration_basic %}

有关如何配置要追踪的人员的说明，请参阅[设备追踪器集成页面](/home-assistant/integrations/device_tracker/)。
