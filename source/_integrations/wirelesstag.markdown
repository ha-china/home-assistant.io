---
description: 关于如何在 Home Assistant 中集成 Wireless Tags 传感器的说明。
ha_release: 0.68
ha_domain: wirelesstag
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Wireless Sensor Tags** {% term integration %} 集成允许您将 [wirelesstag.net](https://wirelesstag.net/) 的传感器标签集成到 Home Assistant 中。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](#binary-sensor)
- [传感器](#sensor)
- [开关](#switch)

## 配置

要启用通过您的 [wirelesstag.net](https://wirelesstag.net/) 账户设置的标签，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
wirelesstag:
  username: you@example.com
  password: secret
```

{% configuration %}
username:
  description: 您的 wirelesstag.net 账户用户名。
  required: true
  type: string
password:
  description: 您的 wirelesstag.net 账户密码。
  required: true
  type: string
{% endconfiguration %}

## 二进制传感器

要为您的标签启用二进制传感器（binary sensor）平台，请先通过您的 [wirelesstag.net](https://wirelesstag.net/) 账户完成设置。将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: wirelesstag
    monitored_conditions:
      - presence
      - door
      - battery
```

{% configuration %}
monitored_conditions:
  description: 要监控的条件类型。
  required: true
  type: list
  keys:
    presence:
      description: 开表示在范围内，关表示超出范围。
    motion:
      description: 检测到移动时为开，无移动时为关。
    door:
      description: 门打开时为开，门关闭时为关。
    cold:
      description: 开表示温度变得过冷，关表示正常。
    heat:
      description: 开表示过热，关表示正常。
    dry:
      description: 开表示过于干燥（湿度），关表示正常。
    wet:
      description: 开表示过于潮湿（湿度），关表示正常。
    light:
      description: 开表示检测到光线，关表示无光线。
    moisture:
      description: 开表示检测到水分（潮湿），关表示无水分（干燥）。
    battery:
      description: 开表示标签电池电量低，关表示正常。
{% endconfiguration %}

## 传感器

要为您的标签启用传感器（sensor）平台，请先通过您的 [wirelesstag.net](https://wirelesstag.net/) 账户完成设置。将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: wirelesstag
    monitored_conditions:
      - temperature
      - humidity
```

{% configuration %}
monitored_conditions:
  description: 要监控的指标类型。
  required: true
  type: list
  keys:
    temperature:
      description: 数值单位为摄氏度或华氏度（取决于您在 Tag Manager 中的设置）。
    humidity:
      description: "湿度水平，以 % 表示。"
    moisture:
      description: "水位/土壤湿度，以 % 表示（仅适用于 Water Tag）。"
    light:
      description: 亮度，以勒克斯（lux）为单位（如果标签支持）。
    ambient_temperature:
      description: 如果您的设备是带有环境温度功能的外置探头（Outdoor Probe），请使用此传感器。
{% endconfiguration %}

## 开关

要为您的标签启用开关（switch）平台，请先通过您的 [wirelesstag.net](https://wirelesstag.net/) 账户完成设置。将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
switch:
  - platform: wirelesstag
    monitored_conditions:
      - motion
      - humidity
```

{% configuration %}
monitored_conditions:
  description: 要控制的指标类型。
  required: true
  type: list
  keys:
    temperature:
      description: 控制温度监控的布防/撤防。
    humidity:
      description: 控制湿度监控的布防/撤防。
    motion:
      description: 控制移动以及门开/关事件监控的布防/撤防。
    light:
      description: 控制光线变化监控。
    moisture:
      description: 控制水传感器的水位/土壤湿度监控。
{% endconfiguration %}

必须对移动开关进行布防/撤防，才能接收移动和门二进制传感器的事件。
只有当您希望在温度、湿度、光线或水分发生特定范围变化时接收标签的推送通知时，才需要配置其他选项。
