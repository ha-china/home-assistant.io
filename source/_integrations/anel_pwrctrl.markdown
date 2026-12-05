---
description: 有关如何在 Home Assistant 中集成 ANEL PwrCtrl 开关的说明。
ha_release: '0.30'
ha_domain: anel_pwrctrl
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Anel NET-PwrCtrl** {% term integration %} 集成允许您控制运行 6.x 及更早固件的 [ANEL PwrCtrl](https://en.anel.eu/index.htm?src=/produkte/produkte.htm) 设备。不支持运行 7.x 固件的 [ANEL PwrCtrl](https://en.anel.eu/index.htm?src=/produkte/produkte.htm) 设备。

支持的设备（已测试）：

- PwrCtrl HUT
- PwrCtrl Advanced
- PwrCtrl Advanced Power

要将此平台添加到您的安装中，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
switch:
  - platform: anel_pwrctrl
    host: IP_ADDRESS
    port_recv: PORT
    port_send: PORT
    username: USERNAME
    password: PASSWORD
```

{% configuration %}
host:
  description: PwrCtrl 设备的 IP 地址或主机名。
  required: false
  type: string
port_recv:
  description: 设备接收数据的端口。
  required: true
  type: integer
port_send:
  description: 设备发送数据的端口。
  required: true
  type: integer
username:
  description: 设备的用户名。
  required: true
  type: string
password:
  description: 设备的密码。
  required: true
  type: string
{% endconfiguration %}

{% note %}
如果未指定 **host**，该平台将尝试自动发现网络中所有在给定 **port_recv** 端口上监听的设备。
{% endnote %}
