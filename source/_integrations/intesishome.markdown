---
description: 如何将 IntesisHome 空调设备集成到 Home Assistant 的说明
ha_release: 0.104
ha_domain: intesishome
---

**IntesisHome** {% term integration %} 可让您控制 [IntesisHome](https://www.intesishome.com)、[Airconwithme](https://airconwithme.com) 和 [anywAIR](https://www.fujitsugeneral.com.au/anywair) 设备。IntesisHome 提供与空调的集成，包括 Panasonic、Daikin、Fujitsu、Toshiba、LG 等。

注意：IntesisHome 产品是与 IntesisBox 相互独立的产品线。此平台不支持 IntesisBox 设备（这些设备可使用 WMP 协议在本地进行控制）。

## 配置

要进行设置，请将以下信息添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
climate:
  - platform: intesishome
    username: YOUR_USERNAME
    password: YOUR_PASSWORD
```

{% configuration %}
username:
  description: "您在 [IntesisHome.com](https://accloud.intesis.com) / [Airconwithme](https://airconwithme.com) 的用户名"
  required: true
  type: string
password:
  description: 您的 IntesisHome 密码
  required: true
  type: string
device:
  description: "`IntesisHome`、`airconwithme` 或 `anywair`。"
  required: false
  default: IntesisHome
  type: string
{% endconfiguration %}

此集成会与 IntesisHome API 建立 TCP 连接，以接收温度和状态更新，并下发命令。
默认情况下，该集成将使用 IntesisHome 网站或应用程序中的友好设备名称进行命名。
如果互联网连接中断，设备将在 5 分钟后被标记为不可用。

### 支持的动作

可用动作：

- `climate.set_temperature`
- `climate.set_fan_mode`
- `climate.set_operation_mode`
- `climate.set_swing_mode`
- `climate.turn_on`
- `climate.turn_off`
