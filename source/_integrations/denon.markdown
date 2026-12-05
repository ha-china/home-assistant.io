---
description: 将 Denon 网络接收机集成到 Home Assistant 的说明。
ha_release: 0.7.2
ha_domain: denon
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Denon 网络接收机** {% term integration %} 允许您从 Home Assistant 控制 Denon 网络接收机。您的设备也可能受 [Denon AVR] 平台支持。

支持的设备：

- Denon DRA-N5
- Denon RCD-N8（未经测试）
- Denon RCD-N9（部分支持）
- 带有集成网络支持的 Denon AVR 接收机（部分支持）

要将 Denon 网络接收机添加到您的安装中，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

## Telnet 平台

```yaml
# Example configuration.yaml entry
media_player:
  - platform: denon
    host: IP_ADDRESS
```

{% configuration %}
host:
  description: "设备的 IP 地址。例如：192.168.1.32"
  required: true
  type: string
name:
  description: 设备的名称
  required: false
  type: string
{% endconfiguration %}

关于 platform: denon 的一些说明

- 接收机只处理一个 telnet 连接，并拒绝其他连接。
- 小心音量。100% 甚至 50% 都非常响亮。
- 为了能够唤醒接收机，请在接收机的设置中激活“remote”设置。
- 支持播放和暂停，但无法进行切换。
- 无法实现进度跳转，因为 UI 发送的是绝对位置。只能通过模拟按键进行跳转。

[Denon AVR]: /integrations/denonavr/
