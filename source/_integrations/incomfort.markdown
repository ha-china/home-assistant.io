---
description: 将 Intergas 网关与 Home Assistant 集成的说明。
ha_release: 0.93
ha_domain: incomfort
---

此{% term integration %}将 Home Assistant 与您的 Intergas 网关连接，包括锅炉以及连接到它的任何房间温控器。
该集成使用 [incomfort-client](https://pypi.org/project/incomfort-client/) 库。

### 支持的设备

Intergas 网关连接基于 OpenTherm 标准的温控器。此类温控器的一个例子是 [Comfort Touch Thermostat](https://www.intergas-verwarming.nl/en/consumer/products/comfort-touch-thermostat/)。这些温控器和 LAN2RF 网关通常作为套装出售。该网关适用于 2014 年及以后制造的 Intergas Kombi Kompakt HRE 和 HReco 设备。如果 Comfort Touch 温控器与网关一起使用，则它可与 2017 年及以后制造的 Intergas Kombi Kompakt HRE、HReco 或 Xtreme 设备配合使用。

{% important %}

此集成不支持 V3 版本（EAN: 8718556040273）的 Intergas LAN2RF 网关。

{% endimportant %}

### 锅炉

锅炉表示为一个**热水器**设备。它将报告锅炉的 `state` 和 `current_temperature`。网关不提供任何直接控制锅炉或更改其配置的方式。

请注意，`current_temperature` 会根据锅炉当前的运行模式在 CV（循环容积）温度和自来水温度之间切换。如果锅炉既不在供暖也不在放水，则将报告两者中较高的一个。

### 房间

任何房间温控器（可以有 0、1 或 2 个）都表示为**气候**设备。它们将报告温控器的目标 `temperature` 和 `current_temperature`，并且可以更改目标温度。这类似于使用随温控器/网关附带的 Comfort Touch App 更改目标温度覆盖值。请注意，当温控器的日程表达到新的设定点时，任何覆盖值都将被重置。

{% include integrations/config_flow.md %}

{% configuration_basic %}
host:
    description: "Intergas 网关的主机名或 IP 地址。"
    required: true
    type: string
username:
    description: "登录网关的用户名。大多数情况下为 `admin`。"
    required: false
    type: string
password:
    description: "登录网关的密码，印在网关底部，某些较旧的设备为 `intergas`。"
    required: false
    type: string
{% endconfiguration_basic %}

该集线器不必与 HA 在同一网络中，但必须可以通过 80/HTTP 端口访问。

上述配置也可以稍后通过
{% my integrations title="**设置** > **设备与服务**" %}进行调整，
选择"Intergas gateway"，点击 {% icon "mdi:dots-vertical" %} 并选择**重新配置**。

{% important %}

某些较旧的房间温控器在手动更改设定点时可能会报告错误的设定点。如果遇到此情况，可以启用 `Legacy setpoint handling` 选项。

{% endimportant %}

{% include integrations/option_flow.md %}

### 用于诊断的传感器

请注意，**所有**传感器[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

- **传感器**
  - 锅炉压力：指示锅炉的压力。
  - 锅炉温度：指示中央供暖温度。
  - 锅炉自来水温度：指示自来水温度。
- **二进制传感器**
  - 锅炉燃烧器：指示燃烧器是否开启。
  - 锅炉故障：指示是否存在问题。故障代码将作为属性设置。
  - 锅炉热水龙头：指示热水龙头是否在放水。
  - 锅炉水泵：指示水泵是否正在为中央供暖运行。

## 故障排除

如果设置较旧类型的网关失败，请尝试将 `username` 和 `password` 字段留空。

## 数据更新

Intergas 网关将每 30 秒从网关获取一次状态数据。当温控器上的目标温度被更改时，Home Assistant 气候{% term entity %}上的设定点可能需要一些时间才能更新。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}

## 自动化

要在 CV 压力过低或过高时发送警报，请参考以下示例：

```yaml
- alias: "Low CV Pressure Alert"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.boiler_pressure
      below: 1.0
  actions:
    - action: notify.pushbullet_notifier
      data:
        title: "Warning: Low CH Pressure"
        message: >-
          {{ trigger.to_state.attributes.friendly_name }}
          is low, {{ trigger.to_state.state }} bar.
```

其他属性可通过每个设备的属性获取。
