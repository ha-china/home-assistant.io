---
description: 将 Sensor.Community 传感器添加到 Home Assistant 的说明。
ha_release: 0.82
ha_domain: luftdaten
related:
  - docs: /docs/configuration/troubleshooting/#debug-logs-and-diagnostics
    title: 调试日志和诊断
---

**Sensor.Community** {% term integration %} 集成将 [Sensor.Community](https://sensor.community) 开放数据空气质量网络的读数引入 Home Assistant。Sensor.Community（前身为 luftdaten.info）是一个全球性的公民科学项目，汇集了来自世界各地数千个自制（DIY）传感器站的空气质量和环境数据。

此集成的用例包括：

- 使用附近的公共传感器跟踪您所在社区的空气质量。
- 显示您自己的 [DIY Sensor.Community 传感器](https://sensor.community/en/sensors/)的读数，而无需运行其网页界面。
- 当颗粒物浓度升高时触发自动化，例如关闭窗户或打开空气净化器。
- 在同一个仪表盘上比较室外空气质量与室内传感器。

## 前提条件

您需要想要跟踪的 Sensor.Community 传感器的**传感器 ID**。该 ID 是一个数字值，而不是传感器类型。

要查找传感器 ID：

1. 打开 [Sensor.Community 地图](https://maps.sensor.community/)。
2. 在地图上选择您想要跟踪的传感器。
3. 传感器 ID 显示在侧边栏中，前面带有一个 `#`，例如 `#12345`。

每个物理传感器站通常有多个传感器 ID，每个传感器类型（颗粒物、温度、湿度、气压）各一个。对于您想要跟踪的每个传感器 ID，都需要添加一次集成。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Sensor ID:
  description: "您想要跟踪的 Sensor.Community 传感器的数字 ID。您可以在 [Sensor.Community 地图](https://maps.sensor.community/)上找到它。"
Show on map:
  description: "启用后，传感器的纬度和经度将作为属性添加，以便传感器可以显示在地图仪表盘上。默认禁用。"
{% endconfiguration_basic %}

## 支持的功能

### 传感器

该集成根据所选 Sensor.Community 传感器报告的数据创建传感器实体。并非每个传感器都会报告所有测量值。所选传感器不提供的传感器不会被创建。

- **PM10 颗粒物**
  - **描述**：直径不超过 10 微米的颗粒物浓度，单位为 µg/m³。
  - **设备类别**：PM10
- **PM2.5 颗粒物**
  - **描述**：直径不超过 2.5 微米的颗粒物浓度，单位为 µg/m³。
  - **设备类别**：PM2.5
- **温度**
  - **描述**：传感器报告的环境温度，单位为 °C。
  - **设备类别**：温度
- **湿度**
  - **描述**：传感器报告的相对湿度，单位为 %。
  - **设备类别**：湿度
- **气压**
  - **描述**：传感器所在位置的大气压，单位为 Pa。
  - **设备类别**：气压
- **海平面气压**
  - **描述**：换算到海平面的大气压，单位为 Pa。
  - **设备类别**：气压

每个传感器都包含 Sensor.Community 传感器 ID 作为属性。当启用**Show on map**选项时，传感器的纬度和经度也会作为属性添加，以便实体显示在地图仪表盘上。

## 数据更新

该集成每 10 分钟通过互联网轮询一次 Sensor.Community API 以获取新读数。这与大多数 Sensor.Community 站点上传新数据的频率一致。

## 示例

### 当 PM2.5 水平不健康时发出警告

当 PM2.5 浓度超过 35 µg/m³ 时发送通知。您可以调整此示例阈值，以符合您想要遵循的空气质量指南或标准：

```yaml
alias: "Unhealthy air quality alert"
triggers:
  - trigger: numeric_state
    entity_id: sensor.sensor_12345_pm25
    above: 35
    for:
      minutes: 15
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      title: "Air quality"
      message: >
        PM2.5 is currently {{ states('sensor.sensor_12345_pm25') }} µg/m³.
        Consider closing windows.
```

### 根据室外空气质量打开空气净化器

当室外颗粒物超过阈值时，自动打开室内空气净化器：

```yaml
alias: "Air purifier on high PM"
triggers:
  - trigger: numeric_state
    entity_id: sensor.sensor_12345_pm10
    above: 50
actions:
  - action: switch.turn_on
    target:
      entity_id: switch.living_room_air_purifier
```

## 已知限制

- 该集成是只读的，依赖于 Sensor.Community 站点上传到公共 API 的数据。如果某个站点停止上传，其传感器将变为不可用。
- 每个 Sensor.Community 站点通常针对每种传感器类型有单独的传感器 ID。要跟踪同一站点的颗粒物和温度，需要为每个传感器 ID 分别设置一次集成。
- 10 分钟的轮询间隔是固定的，与大多数站点的上传频率一致。更频繁地轮询不会获得更新的数据。

## 故障排除

### 传感器不可用或无效

如果您在设置过程中看到“Sensor not available or invalid”错误，请验证：

1. 您输入的传感器 ID 是否正确。该 ID 是 [Sensor.Community 地图](https://maps.sensor.community/)上前面带有 `#` 的数字，而不是传感器的物理位置或名称。
2. 传感器是否仍在线并向 Sensor.Community 上传数据。在地图上检查其最近的数值。
3. 您的 Home Assistant 实例是否可以访问互联网。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
