---
description: 将 Panasonic Blu-Ray 播放器集成到 Home Assistant 的说明。
ha_release: 0.83
ha_domain: panasonic_bluray
---

**Panasonic Blu-Ray Player** {% term integration %} 允许您控制 Panasonic Blu-Ray 播放器。请注意，设备必须与 Home Assistant 位于同一子网；来自不同子网的连接将返回错误。

目前已知支持的型号：

- DMP-BDT120
- DMP-BDT220
- DMP-BDT221
- DMP-BDT320
- DMP-BDT500
- DMP-BBT01

以下较新型号目前仅支持一组有限的状态命令：

- DP-UB420
- DP-UB820
- DP-UB9000
 
如果您的型号不在列表中，可以尝试使用；如果一切正常，请将其添加到 [GitHub](https://github.com/home-assistant/home-assistant.io/blob/current/source/_integrations/panasonic_bluray.markdown) 上的列表中。

示例配置：

```yaml
media_player:
  - platform: panasonic_bluray
    host: 192.168.0.10
```

{% configuration %}
host:
  description: Panasonic Blu-Ray 设备的 IP，例如 `192.168.0.10`。
  required: true
  type: string
name:
  description: 您希望为 Panasonic Blu-Ray 设备指定的名称。
  required: false
  default: Panasonic Blu-Ray
  type: string
{% endconfiguration %}

### 支持的操作

- 这些设备支持播放、暂停、停止以及开机/关机操作。它们还会报告当前状态、标题时长和当前播放位置。
