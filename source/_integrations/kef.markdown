---
description: 将 KEF 音箱集成到 Home Assistant 的说明。
ha_release: 0.104
ha_domain: kef
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**KEF** {% term integration %} 集成允许您在 Home Assistant 中控制 KEF LS50 Wireless 和 [KEF LSX](https://international.kef.com/products/lsx) 音箱。

支持的设备：

- KEF LS50 Wireless
- KEF LSX

## 配置

要将 KEF 音箱添加到您的安装中，请在您的 {% term "`configuration.yaml`" %} 文件中添加以下内容。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
media_player:
 - platform: kef
   host: IP_ADDRESS
   type: LS50
```

{% configuration %}
host:
  description: "设备的 IP 地址。例如：192.168.1.32"
  required: true
  type: string
type:
  description: 音箱类型，`LS50` 或 `LSX`。
  required: true
  type: string
name:
  description: 设备的名称
  required: false
  default: KEF
  type: string
port:
  description: 设备的端口
  required: false
  default: 50001
  type: integer
maximum_volume:
  description: 允许的最大音量。0 到 1 之间的数字。
  required: false
  default: 0.5
  type: float
volume_step:
  description: 增大音量时的音量步长。
  required: false
  default: 0.05
  type: float
inverse_speaker_mode:
  description: 将声道从 L/R 切换为 R/L。
  required: false
  default: false
  type: boolean
standby_time:
  description: 音箱会在 `20` 或 `60` 分钟后自动进入待机模式。若不设置，音箱将永远不会进入待机模式。
  required: false
  type: integer
supports_on:
  description: 序列号低于 LS50W13074K24L/R2G 的 LS50 Wireless 不支持通过网络开启音箱。如果您的型号较旧，请将此项设置为 false。
  default: true
  required: false
  type: boolean
{% endconfiguration %}

## 高级 - 配置示例

```yaml
# Example configuration.yaml entry
media_player:
 - platform: kef
   host: IP_ADDRESS
   type: LS50
   name: My KEF speakers
   maximum_volume: 0.6
   volume_step: 0.05
```

与 KEF Control 应用一样，您可以更改音箱的数字信号处理（DSP）设置。音箱的 DSP 设置每小时以及每次操作后都会自动更新。
要手动刷新它们，请使用 [Update DSP](/home-assistant/actions/kef.update_dsp/) 动作。

{% include integrations/actions.md %}

## 注意事项

- LS50 Wireless 已使用 2019 年 11 月 19 日的最新固件 `p6.3001902221.105039422` 以及更早的固件 `p6.2101809171.105039422` 进行了测试
- LSX Wireless 已使用 2019 年 10 月 10 日的最新固件 v4.1：`p20.4101909240.105243` 进行了测试

[KEF Speakers]: /integrations/kef/
