---
description: 在 Home Assistant 中设置 Soma Connect 的说明。
ha_release: '0.100'
ha_domain: soma
---

**Soma Connect** {% term integration %} 允许用户通过 Soma Connect 集线器将其 Soma Smarthome 设备集成到 Home Assistant 中。

如果你有一台闲置的 Raspberry Pi，可以自己搭建一个 Soma Connect。你只需按照[官方说明](https://support.somasmarthome.com/hc/en-us/articles/360035521234-Install-SOMA-Connect-software)操作即可。准备好 SD 卡后，将 Raspberry Pi 接通电源，并使用以太网线或[设置 Wi-Fi](https://support.somasmarthome.com/hc/en-us/articles/360026210333)。然后通过查看路由器的 DHCP 表找到 IP 地址（我们正在改进这一步骤）。

{% include integrations/config_flow.md %}
