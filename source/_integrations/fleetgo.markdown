---
description: 关于如何将 FleetGO 用作设备追踪器的说明。
ha_release: 0.76
ha_domain: fleetgo
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**FleetGO** {% term integration %} 允许您将配备 [FleetGO](https://fleetgo.com) 硬件的车辆集成到 Home Assistant 中。它可以让您查看车辆的某些详细信息，还可以在地图上显示您的车辆。

## 设置

要使用此 {% term integration %}，您需要一个 **API key** 和 **API secret**，可以通过联系 [info@fleetgo.com](mailto:info@fleetgo.com?subject=API%20Key) 来申请。

## 配置

要在您的安装中使用此设备追踪器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
device_tracker:
  - platform: fleetgo
    client_id: YOUR_CLIENT_ID
    client_secret: YOUR_CLIENT_SECRET
    username: YOUR_FLEETGO_USERNAME
    password: YOUR_FLEETGO_PASSWORD
    include:
        - LICENSE_PLATE
```

{% configuration %}
client_id:
  description: 用于连接 FleetGO API 的客户端 ID。
  required: true
  type: string
client_secret:
  description: 用于连接 FleetGO API 的客户端密钥。
  required: true
  type: string
username:
  description: 您的 FleetGO 用户名。
  required: true
  type: string
password:
  description: 您的 FleetGO 密码。
  required: true
  type: string
include:
  description: 要包含的车牌列表，如果未指定，则将添加所有车辆。
  required: false
  type: list
{% endconfiguration %}

有关如何配置要追踪的人员的说明，请参阅[设备追踪器集成页面](/home-assistant/integrations/device_tracker/)。

## 可用属性

| 属性                | 描述                                                                                                                               |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| latitude            | 您的车辆的纬度                                                                                                                     |
| longitude           | 您的车辆的经度                                                                                                                     |
| altitude            | 您的车辆的海拔高度                                                                                                                 |
| id                  | 用于标识您车辆的标识符                                                                                                             |
| make                | 车辆的品牌                                                                                                                         |
| model               | 您的车辆的型号                                                                                                                     |
| license_plate       | 车牌号                                                                                                                             |
| active              | 发动机当前是否处于运行状态                                                                                                         |
| odo                 | 里程表读数（公里）                                                                                                                 |
| speed               | 您的车辆的当前速度，单位为 KM/h                                                                                                    |
| last_seen           | 您的车辆上次与 API 通信的日期和时间                                                                                                |
| fuel_level          | 车辆的燃油液位 [1]                                                                                                                 |
| malfunction_light   | 是否有任何故障指示灯亮起 [1]                                                                                                       |
| coolant_temperature | 冷却液温度 [1]                                                                                                                     |
| power_voltage       | 硬件测量的电源电压 [1]                                                                                                             |
| distance_from_home  | 您的车辆距离 Home Assistant 家庭位置有多远                                                                                         |
| current_max_speed   | 设备当前所在道路的最高限速（如果可用）                                                                                             |
| current_address     | 包含设备当前所在地址信息的对象。它会解析为距离设备坐标最近的地址。                                                                  |


[1] 仅在某些车辆和硬件版本上可用。
