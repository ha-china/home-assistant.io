---
description: 关于如何在 Home Assistant 中使用 MQTT JSON 追踪设备的说明。
ha_release: 0.44
ha_domain: mqtt_json
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**MQTT JSON** {% term integration %} 集成允许您通过监测 MQTT 主题（topic）中的新位置来检测设备的存在。要使用此平台，您需要为每台设备指定一个唯一的主题。

## 配置

要在您的安装中使用此设备追踪器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: mqtt_json
    devices:
      paulus_oneplus: location/paulus
      annetherese_n4: location/annetherese
```

{% configuration %}
devices:
  description: 设备及其主题的列表。
  required: true
  type: list
qos:
  description: 主题的 QoS 等级。
  required: false
  type: string
{% endconfiguration %}

## 用法

此平台接收包含 GPS 信息的 JSON 格式载荷（payload），例如：

```json
{"longitude": 1.0,"gps_accuracy": 60,"latitude": 2.0,"battery_level": 99.9}
```

其中 `longitude` 是经度，`latitude` 是纬度，`gps_accuracy` 是以米为单位的精度，`battery_level` 是发送更新的设备的当前电池电量。
`longitude` 和 `latitude` 是必需的键，`gps_accuracy` 和 `battery_level` 是可选的。
