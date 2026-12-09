---
description: 关于如何在 Home Assistant 中集成 Honeywell 温控器的说明。
ha_release: pre 0.7
ha_domain: honeywell
---

**Honeywell Total Connect Comfort** {% term integration %} 集成将 Home Assistant 与_美国地区的_ [Honeywell Total Connect Comfort (TCC)](https://mytotalconnectcomfort.com/portal/) 气候系统相连接。

此集成通过 Honeywell 的云服务进行通信，需要互联网连接。它不提供对温控器的本地控制。

如果您的系统与此集成兼容，您将能够通过 [https://mytotalconnectcomfort.com/portal/](https://mytotalconnectcomfort.com/portal/)（注意 `/portal/`）访问它。

- [支持的硬件](#supported-hardware)
- [气候](#climate)
- [传感器](#sensor)
- [开关](#switch)
- [加湿器](#humidifier)
- [动作列表](#list-of-actions)

{% include integrations/config_flow.md %}

## 支持的硬件

Home Assistant 通过 [https://mytotalconnectcomfort.com/portal/](https://mytotalconnectcomfort.com/portal/) 与以下设备集成：

- 温控器
  - 每个温控器都会作为一个气候实体（entity）呈现
  - 已知可正常工作的设备：[TH6320R1004](https://customer.resideo.com/en-US/Pages/Product.aspx?cat=HonECC%2520Catalog&pid=TH6320R1004/U)、[RTH9585WF1004](https://www.honeywellhome.com/us/en/products/air/thermostats/wifi-thermostats/wifi-color-touchscreen-thermostat-rth9585wf1004-u/)、[RTH6580WF](https://www.honeywellhome.com/us/en/products/air/thermostats/wifi-thermostats/wifi-7-day-programmable-thermostat-rth6580wf1001-u1/)
- 传感器
  - 一个温度传感器实体
  - 一个湿度传感器实体
  - 已知可正常工作的设备：[C7089R1013](https://customer.resideo.com/en-US/Pages/Product.aspx?cat=HonECC%20Catalog&pid=C7089R1013/U)、[RTH6580WF](https://www.honeywellhome.com/us/en/products/air/thermostats/wifi-thermostats/wifi-7-day-programmable-thermostat-rth6580wf1001-u1/)

其他设备（如安防系统）目前不受此集成支持。

## 气候

气候平台将 Honeywell 美国地区的温控器集成到 Home Assistant 中，允许通过用户界面控制温控器。温控器卡片上还会显示当前室内温度、运行模式和风扇状态。

根据您的温控器的能力，您可以使用[气候动作](/home-assistant/integrations/climate/)来：

- 设置目标温度，包括在制热/制冷模式下分别设置制热和制冷目标温度
- 更改运行模式，例如制热、制冷、制热/制冷或关闭
- 更改风扇模式
- 选择 `hold` 预设以保持当前温度设置，选择 `away` 预设以使用配置的外出温度，或选择 `none` 以取消保持

此集成不支持编辑温控器存储的时间表或管理您的 Honeywell 账户。请在 Home Assistant 之外管理这些设置。您可以使用 Home Assistant 自动化在特定时间更改温控器设置。

由于 Honeywell Total Connect 系统的不稳定性，自动化中的动作应重复执行直到成功，类似以下示例：

```yaml
alias: "No one home"
description: "Everyone has left home"
triggers:
  - trigger: numeric_state
    entity_id: zone.home
    for:
      minutes: 10
    below: 1
actions:
  - repeat:
      sequence:
        - action: climate.set_temperature
          target:
            entity_id: climate.stat
          data:
            temperature: 64
        - delay:
            minutes: 1
      until:
        - condition: state
          entity_id: climate.stat
          attribute: temperature
          state: 64
```

## 传感器

传感器平台将室内外温度和湿度作为每个设备的传感器集成到 Home Assistant 中。并非每个受支持的温控器都支持所有传感器。

此集成将添加以下 Home Assistant 传感器：
|传感器|数值|
--- | ---
|室外温度 | 所有 Honeywell 无线室外传感器的平均温度|
|室外湿度 | 所有 Honeywell 无线室外传感器的平均湿度|
|室内温度 | 特定温控器处测得的当前温度|
|室内湿度 | 特定温控器处测得的当前湿度|

## 开关

开关实体集成了每个设备的紧急制热选项。如果温控器支持紧急制热，则会创建开关实体。

此集成将添加以下开关：
|开关|数值|
--- | ---
|紧急制热 | 激活第二级热源作为主要热源|

## 加湿器

如果发现的设备支持湿度控制，此集成将为每个设备添加加湿器和/或除湿器。

### 可用动作

| 动作 | 描述 |
|--------|-------------|
| `humidifier.set_humidity` | 设置目标湿度水平 |
| `humidifier.turn_on` | 启用湿度控制 |
| `humidifier.turn_off` | 禁用湿度控制 |
| `humidifier.toggle` | 切换湿度控制 |

更多详情，请参阅[加湿器](/home-assistant/integrations/humidifier)集成文档。

### 配置示例

```yaml
# Example configuration.yaml entry
automation:
  - alias: "Maintain Comfortable Humidity"
    trigger:
      - trigger: numeric_state
        entity_id: sensor.indoor_humidity
        below: 30 # Trigger when humidity drops below 30%
    actions:
      - action: humidifier.turn_on
        target:
          entity_id: humidifier.living_room
      - action: humidifier.set_humidity
        target:
          entity_id: humidifier.living_room
        data:
          humidity: 35 # Set target humidity to 35% (recommended for comfort)
```

{% include integrations/actions.md %}
