---
description: 将 Harman Kardon AVR 网络接收机集成到 Home Assistant 的说明。
ha_release: 0.85
ha_domain: harman_kardon_avr
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Harman Kardon AVR** {% term integration %} 允许您从 Home Assistant 控制 Harman Kardon 网络接收机。

支持的设备：

- Harman Kardon AVR-151S
- 其他 Harman Kardon AVR 接收机（未经测试）

要将 Harman Kardon 网络接收机添加到您的安装中，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
media_player:
  - platform: harman_kardon_avr
    host: IP_ADDRESS
```

{% configuration %}
host:
  description: 设备的 IP 地址，例如 192.168.1.32。
  required: true
  type: string
name:
  description: 设备的名称。如果未设置，则使用 Harman Kardon AVR。
  required: false
  default: Harman Kardon AVR
  type: string
port:
  description: 与接收机通信的端口。如果未设置，则使用 10025。
  required: false
  default: 10025
  type: integer
{% endconfiguration %}

一些注意事项：

- 最新的固件会在一定时间后自动关闭 AVR。此时 AVR 将不再出现在网络上，因此 'on' 命令将无法工作。
- AVR 没有用于确定音量、静音或播放状态的端点，因此如果使用遥控器，HA 将无法获知设备的新状态。
