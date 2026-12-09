---
description: 有关如何设置 Atag 集成的说明。
ha_release: 0.109
ha_domain: atag
---

**Atag** {% term integration %} 集成允许 Home Assistant 连接到 [Atag One](https://www.atagverwarming.nl) 恒温器，报告并设置其状态。
该集成实现了以下平台：

- Climate（空调）
- Water heater（热水器）
- Sensor（传感器）

{% include integrations/config_flow.md %}

{% configuration %}
host:
  description: Atag 的主机名或 IP 地址。
  required: true
  type: string
port:
  description: API 端口。仅在间接连接（例如通过反向代理）时才需要修改。
  required: false
  type: integer
{% endconfiguration %}

## Climate（空调）

`Atag` 空调平台提供供暖系统的当前温度和目标温度信息、锅炉状态以及 HVAC 模式。

### 集成动作

该集成支持以下动作（参见 [Climate](/home-assistant/integrations/climate/)）。

- [`set_temperature`](/home-assistant/integrations/climate/#action-set-temperature)
- [`set_hvac_mode`](/home-assistant/integrations/climate/#action-set-hvac-mode)
  - `heat` 为恒温器模式
  - `auto` 为基于天气的模式
- [`set_preset_mode`](/home-assistant/integrations/climate/#action-set-preset-mode)
  - `Manual` 启用手动操作
  - `Auto` 启用基于计划的操作
  - `Extend` 将下一次计划温度更新延迟默认的延长时段
  - `away` 启用度假模式，持续 1 天或直到激活其他预设
  - `boost` 启用壁炉模式

{% note %}
`HVAC 模式 Auto`（基于天气）不应与 `预设模式 Auto`（基于计划、恒温器模式）混淆。
目前不支持在 Extend、Away 和 boost 模式下选择自定义时间段。默认设置可以在设备上进行更改。
{% endnote %}

## Water heater（热水器）

热水器报告生活热水需求的当前温度和目标温度，以及锅炉状态（加热或空闲）。这可用于检测热水需求，例如正在运行的淋浴或自来水。
目前不支持设置目标值。

## Sensor（传感器）

One 报告的指标并非全部属于热水器或空调平台。Home Assistant 中添加了额外的传感器来监控这些指标，如果需要，可以在 UI 中将其禁用。导航到 `Configuration`、`Entities`，然后选择您希望禁用的实体。
以下传感器将被添加到 Home Assistant：

### 默认启用的传感器

- `average_outside_temperature`
- `burning_hours`
- `ch_return_temperature`
- `ch_water_pressure`
- `ch_water_temperature`
- `flame`
- `outside_temperature`
- `weather_status`
