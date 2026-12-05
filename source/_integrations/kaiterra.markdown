---
description: 将 Kaiterra 设备集成到 Home Assistant 的说明。
ha_release: '0.100'
ha_domain: kaiterra
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Kaiterra** {% term integration %} 允许您通过 [Kaiterra REST API](https://dev.kaiterra.com/) 查看 Laser Egg 或 Sensedge 设备的读数。

要使用该 {% term integration %}，您需要在 [Kaiterra dashboard](https://dashboard.kaiterra.cn/) 注册以获取 API 密钥，注册设备，并在 `Settings -> Profile -> Developer` 下创建密钥。

## 配置

要在您的安装中启用 `kaiterra`，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
kaiterra:
  api_key: YOUR_API_KEY
  devices:
    - device_id: YOUR_DEVICE_ID
      type: YOUR_DEVICE_TYPE
```

{% configuration %}
api_key:
  description: 您在 Kaiterra Dashboard 中的个人 API 密钥。
  required: true
  type: string
aqi_standard:
  description: 空气质量指数的标准。可用值为 `us`、`in`、`cn`。
  required: false
  type: string
  default: us
scan_interval:
  description: 扫描传感器状态变化的时间间隔（以秒为单位）。
  required: false
  type: integer
  default: 30
preferred_units:
  description: 首选单位列表。列表中的可用值为 `x`、`%`、`C`、`F`、`mg/m³`、`µg/m³`、`ppm`、`ppb`。
  required: false
  type: list
devices:
  description: 您想要获取读数的设备。
  required: true
  type: list
  keys:
    device_id:
      description: 您要监控的设备的 UUID。您可以从 Kaiterra Dashboard 获取。
      required: true
      type: string
    type:
      description: 设备类型。可用值为 `laseregg` 和 `sensedge`。
      required: true
      type: string
    name:
      description: 您设备的自定义名称。
      required: false
      type: string
{% endconfiguration %}
