---
description: 关于如何使用 Pulseaudio 回环模块构建灵活的全屋音频系统的说明。
ha_release: 0.16
ha_domain: pulseaudio_loopback
related:
  - docs: /docs/configuration/
    title: 配置文件
---

此开关的目标是基于 [PulseAudio](https://www.freedesktop.org/wiki/Software/PulseAudio/) 实现一个非常灵活的全屋音频系统。

例如，对于一个配备 7.1 环绕声声卡并运行 3 个 [MPD](https://www.musicpd.org/) 实例的系统，可以通过加载/卸载回环模块，快速将任意 MPD 实例的输出路由到声卡上 8 个可用（4 个立体声）通道中的任意一个。此加载/卸载功能由本集成提供。当开关为 `on` 时，回环模块被加载。当开关为 `off` 时，模块不被加载。

这种方法的优点在于，音频路由无需修改 MPD 或 PulseAudio 的设计时配置即可完成。

此{% term integration %}使用 TCP 连接来控制本地或远程的 PulseAudio 服务器，因此没有本地依赖。

要启用此开关，请将以下行添加到您的{% term "`configuration.yaml`" %}文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
switch:
  - platform: pulseaudio_loopback
```

{% configuration %}
sink_name:
  description: 接收音频的 Pulseaudio sink 的名称。
  required: true
  type: string
source_name:
  description: 提供音频的 Pulseaudio source 的名称。
  required: true
  type: string
name:
  description: 开关的名称。
  required: false
  default: paloopback
  type: string
host:
  description: PulseAudio 服务器的 IP 地址或主机名。
  required: false
  default: Use client configuration in /etc/pulse
  type: string
port:
  description: Pulseaudio 正在监听的端口。
  required: false
  default: 4713
  type: integer
{% endconfiguration %}

{% important %}
此集成依赖向 PulseAudio 发送原始 TCP 命令。为了让 PulseAudio 接受此集成发送的命令，必须在 PulseAudio 服务器上加载 `module-native-protocol-tcp auth-ip-acl=<homeassistant ip>`。
{% endimportant %}
