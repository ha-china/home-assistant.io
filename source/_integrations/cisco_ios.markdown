---
description: 将 Cisco IOS 路由器集成到 Home Assistant 的说明。
ha_release: 0.33
ha_domain: cisco_ios
related:
  - docs: /docs/configuration/
    title: 配置文件
---

这是一个用于 [Cisco IOS](https://www.cisco.com/) 设备的在线检测扫描器。

{% important %}
此设备跟踪器需要在路由器上启用 SSH。
{% endimportant %}

在使用此扫描器之前，建议您降低路由器上的 ARP 缓存超时时间，因为 Cisco IOS 默认的 ARP 缓存超时时间通常为 4 小时。

例如，以下命令可将 Vlan1 上的超时时间降低到 2 分钟：

```bash
# 1. use this command to see what Vlan your devices are on
show ip arp

# 2. Go into configure mode
conf t

# 3. Use the Vlan name as you see it from step 1 above
interface Vlan1

# 4. Set a new arp cache timeout
arp timeout 120

# 5. Exit
# Press <ctrl+c> to exit configure mode

# 6. Don't forget to save the new config, so that it will survive a reboot
copy running-config startup-config
```

{% note %}

如果您的 VLAN 上有非常多的设备（超过 1000 台），那么您可能需要根据需要调整 ARP 缓存超时时间。详情请参阅[此讨论](https://community.cisco.com/t5/switching/arp-timeout/td-p/839027)。

{% endnote %}

要在您的安装中使用此设备跟踪器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: cisco_ios
    host: ROUTER_IP_ADDRESS
    username: YOUR_ADMIN_USERNAME
    password: YOUR_ADMIN_PASSWORD
```

{% configuration %}
host:
  description: 路由器的 IP 地址，例如 `192.168.1.1`。
  required: true
  type: string
username:
  description: 具有管理员权限的用户名。
  required: true
  type: string
password:
  description: 所给管理员账户的密码。
  required: true
  type: string
port:
  description: 路由器的 SSH 端口。
  required: false
  type: integer
  default: 22
{% endconfiguration %}

有关如何配置要跟踪的人员的说明，请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/)。

## 在线检测的工作原理

Home Assistant 通过 SSH 连接到您的路由器，并使用 `show ip arp` 命令读取其 ARP 表。
对于 ARP 表中的每个设备，它会创建一个以该设备 MAC 地址标识的设备跟踪器。
该集成不会创建任何其他实体。

- 当设备在路由器上的 ARP 条目不足一分钟时，该设备显示为**在家**（Home），否则显示为**离开**（Away）。
- 没有时长的 ARP 条目（例如路由器自身的接口）将被忽略。
- 路由器不提供设备名称，因此每个跟踪器都以其 MAC 地址命名。
