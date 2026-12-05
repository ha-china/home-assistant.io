---
description: 将本地 IP 地址（Local IP Address）传感器集成到 Home Assistant 的说明。
ha_release: 0.104
ha_domain: local_ip
---

**本地 IP 地址**（Local IP Address）{% term integration %} 将公开你的 Home Assistant 实例的本地（局域网）IP 地址。当你的实例拥有静态公共主机名（例如，你使用 Nabu Casa 服务），但本地局域网地址是动态分配的（例如，通过 DHCP 配置）时，这会很有用。

{% include integrations/config_flow.md %}
