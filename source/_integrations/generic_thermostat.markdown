---
description: 将 Home Assistant 变成温控器
ha_release: pre 0.7
ha_domain: generic_thermostat
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**通用温控器（Generic Thermostat）**{% term integration %}是一个在 Home Assistant 中实现的温控器。它在底层使用一个传感器和一个连接到加热器或空调的开关。在加热模式下，如果测得的温度低于目标温度，加热器将被打开，并在达到所需温度时关闭。在空调模式下，如果测得的温度高于目标温度，空调将被打开，并在达到所需温度时关闭。一个通用温控器实体（entity）只能控制一个开关。如果您需要激活两个开关，一个用于加热器，一个用于空调，则需要两个通用温控器实体。

{% include integrations/config_flow.md %}

{% note %}
通过用户界面进行配置提供的选项子集较为有限，这使该集成更易于使用，同时涵盖了大多数使用场景。

如果您需要针对您的使用场景的更多特定功能，该集成的手动 [YAML 配置部分](#yaml-configuration)可能会提供这些功能。
{% endnote %}

## YAML 配置

或者，该集成也可以通过 YAML 手动配置和设置。要启用该{% term integration %}，您需要将其添加到您的{% term "`configuration.yaml`" %}文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
climate:
  - platform: generic_thermostat
    name: Study
    heater: switch.study_heater
    target_sensor: sensor.study_temperature
```

{% configuration %}
name:
  description: 温控器的名称。
  required: true
  default: Generic Thermostat
  type: string
unique_id:
  description: 唯一标识此温控器的 ID。将其设置为一个唯一值，以便通过 UI 进行自定义。
  required: false
  type: string
heater:
  description: "加热器开关的 `entity_id`，必须是可切换的设备。当 `ac_mode` 设置为 `true` 时，将成为空调开关。"
  required: true
  type: string
target_sensor:
  description: "温度传感器的 `entity_id`，target_sensor.state 必须是温度。"
  required: true
  type: string
min_temp:
  description: 设置可用的最小设定点。
  required: false
  default: 7
  type: float
max_temp:
  description: 设置可用的最大设定点。
  required: false
  default: 35
  type: float
target_temp:
  description: 设置初始目标温度。如果未设置此变量，启动时目标温度将被设置为 null。从 0.59 版本开始，如果可用，它将保留重启前设置的目标温度。
  required: false
  type: float
ac_mode:
  description: 将 *heater* 选项中指定的开关视为制冷设备而不是制热设备。
  required: false
  type: boolean
  default: false
min_cycle_duration:
  description: "*heater* 选项中指定的开关必须保持开启的最短时间，之后才能被关闭。此选项仅设置最短开启时间。要设置最短关闭时间，请使用 `cycle_cooldown`。"
  required: false
  type: [time, integer]
max_cycle_duration:
  description: "*heater* 选项中指定的开关在关闭之前可以经过的最长时间。"
  required: false
  type: [time, integer]
cycle_cooldown:
  description: "*heater* 选项中指定的开关必须保持关闭的最短时间，之后才能被重新打开。此选项仅设置最短关闭时间。要设置最短开启时间，请使用 `min_cycle_duration`。"
  required: false
  type: [time, integer]
cold_tolerance:
  description: 设置 *target_sensor* 选项中指定的传感器读取的温度与目标温度之间必须达到的最小差异，之后才会开启。例如，如果目标温度为 25，容差为 0.5，则当传感器读数低于 24.5 时加热器将启动。
  required: false
  default: 0.3
  type: float
hot_tolerance:
  description: 设置 *target_sensor* 选项中指定的传感器读取的温度与目标温度之间必须达到的最小差异，之后才会关闭。例如，如果目标温度为 25，容差为 0.5，则当传感器读数等于或高于 25.5 时加热器将停止。
  required: false
  default: 0.3
  type: float
keep_alive:
  description: 设置保活（keep-alive）间隔。如果设置了此项，每当间隔结束时，*heater* 选项中指定的开关都会被触发。适用于那些如果一段时间未收到遥控器信号就会关闭的加热器和空调设备，也适用于可能丢失状态的开关。保活调用使用当前有效的 climate 集成状态（开启或关闭）。
  required: false
  type: [time, integer]
initial_hvac_mode:
  description: 设置初始 HVAC 模式。有效值为 `off`、`heat` 或 `cool`。该值必须用双引号括起来。如果未设置此参数，建议设置一个 *keep_alive* 值。这有助于消除 *generic_thermostat* 与 *heater* 状态之间的任何差异。
  required: false
  type: string
away_temp:
  description: "设置 `preset_mode: away` 使用的温度。"
  required: false
  type: float
comfort_temp:
  description: "设置 `preset_mode: comfort` 使用的温度。"
  required: false
  type: float
eco_temp:
  description: "设置 `preset_mode: eco` 使用的温度。"
  required: false
  type: float
home_temp:
  description: "设置 `preset_mode: home` 使用的温度。"
  required: false
  type: float
sleep_temp:
  description: "设置 `preset_mode: sleep` 使用的温度。"
  required: false
  type: float
activity_temp:
  description: "设置 `preset_mode: activity` 使用的温度。"
  required: false
  type: float
precision:
  description: "此设备所需的精度。可用于匹配您实际温控器的精度。支持的值为 `0.1`、`0.5` 和 `1.0`。此值也用作设置目标温度的步长。"
  required: false
  type: float
  default: "摄氏度为 `0.1`，华氏度为 `1.0`。"
target_temp_step:
  description: "设置目标温度所需的步长。支持的值为 `0.1`、`0.5` 和 `1.0`。"
  required: false
  type: float
  default: "等于 `precision`。"
{% endconfiguration %}

`min_cycle_duration`、`max_cycle_duration`、`cycle_cooldown` 和 `keep_alive` 的时间必须设置为 "hh:mm:ss" 格式，或者必须至少包含以下条目之一：`days:`、`hours:`、`minutes:`、`seconds:` 或 `milliseconds:`。或者，它也可以是一个表示秒数的整数。如果同时设置了 `min_cycle_duration` 和 `max_cycle_duration`，则 `max_cycle_duration` 的时间必须大于 `min_cycle_duration`。

`min_cycle_duration` 和 `cycle_cooldown` 是从 *heater* 选项中指定的开关上次改变状态的时间开始计算的。它们仅在温控器因温度变化而打开或关闭开关时适用。当您更改目标温度、HVAC 模式或预设模式时，温控器会立即响应，不会等待这些时间过去。

目前 `generic_thermostat` climate 平台支持 'heat'、'cool' 和 'off' HVAC 模式。您可以通过将 HVAC 模式设置为 'off' 来强制您的 `generic_thermostat` 不启动。

当将预设模式更改为 away 时，您也会强制更改目标温度，一旦预设模式再次设置为 none，该温度将被恢复。

## 完整 YAML 配置示例

```yaml
climate:
  - platform: generic_thermostat
    name: Study
    heater: switch.study_heater
    target_sensor: sensor.study_temperature
    min_temp: 15
    max_temp: 21
    ac_mode: false
    target_temp: 17
    cold_tolerance: 0.3
    hot_tolerance: 0
    min_cycle_duration:
      minutes: 1
    max_cycle_duration:
      minutes: 10
    cycle_cooldown:
      seconds: 30
    keep_alive:
      minutes: 3
    initial_hvac_mode: "off"
    away_temp: 16
    precision: 0.1
    target_temp_step: 0.5
```

{% include integrations/actions.md %}
