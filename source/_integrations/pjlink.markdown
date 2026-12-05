---
description: 将支持 PJLink 的投影仪集成到 Home Assistant 的说明。
ha_release: 0.76
ha_domain: pjlink
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**PJLink** {% term integration %} 集成允许您通过 [PJLink 协议](https://pjlink.jbmia.or.jp/english/index.html) 从 Home Assistant 控制 PJLink 兼容的投影仪。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "设备的 IP 地址或主机名。例如：`192.168.1.2`"
Port:
    description: "设备上 PJLink 服务运行的端口。"
Password:
    description: "用于向投影仪进行身份验证的密码。"
{% endconfiguration_basic %}
