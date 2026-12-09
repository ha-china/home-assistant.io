---
description: 虚拟恒湿设备
ha_release: 2021.8
ha_domain: generic_hygrostat
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Generic hygrostat**（通用恒湿器）{% term integration %} 是一个在 Home Assistant 中实现的虚拟恒湿器。它在底层使用一个传感器和一个连接到加湿器或除湿器的开关。在加湿器模式下，如果测得的湿度低于目标湿度，加湿器将被打开，并在达到所需湿度时关闭。在除湿器模式下，如果测得的湿度高于目标湿度，除湿器将被打开，并在达到所需湿度时关闭。一个 Generic Hygrostat 实体（entity）只能控制一个开关。如果您需要激活两个开关，一个用于加湿器，一个用于除湿器，则需要两个 Generic Hygrostat 实体。

{% include integrations/config_flow.md %}

{% note %}
通过我们的用户界面进行配置提供的选项子集较为有限，这使该集成更易于使用，同时覆盖了大多数使用场景。

如果您的使用场景需要更具体的功能，本集成的手动 [YAML 配置部分](#yaml-configuration)可能会提供这些功能。
{% endnote %}

## YAML 配置

此外，该集成也可以通过 YAML 手动配置和设置。要在您的安装中启用通用恒湿器，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中：

```yaml
# Example configuration.yaml entry
generic_hygrostat:
  - name: Bedroom
    humidifier: switch.humidifier_plug
    target_sensor: sensor.outside_humidity
```

{% configuration %}
name:
  description: 恒湿器的名称。
  required: true
  default: Generic Hygrostat
  type: string
unique_id:
  description: 唯一标识此加湿器的 ID。将其设置为一个唯一值，以便通过 UI 进行自定义。
  required: false
  type: string
humidifier:
  description: 加湿器或除湿器开关的 `entity_id`，必须是一个可切换的设备。
  required: true
  type: string
target_sensor:
  description: 湿度传感器的 `entity_id`，target_sensor.state 必须是湿度。
  required: true
  type: string
min_humidity:
  description: 设置可用的最小设定点。
  required: false
  default: 0
  type: float
max_humidity:
  description: 设置可用的最大设定点。
  required: false
  default: 100
  type: float
target_humidity:
  description: 设置初始目标湿度。当之前的设定点不可用时，此值将作为后备值使用。
  required: false
  type: float
device_class:
  description: 设置[设备类别（device class）](/home-assistant/integrations/humidifier/#device-class)，它定义了 `humidifier` 选项中指定的开关被视为加湿器还是除湿器。必须是 `humidifier` 或 `dehumidifier`。
  required: false
  type: string
  default: "humidifier"
min_cycle_duration:
  description: 设置 *humidifier* 选项中指定的开关在切换为关闭或打开之前，必须在其当前状态下保持的最短时间。
  required: false
  type: [time, integer]
dry_tolerance:
  description: 设置 *target_sensor* 选项中指定的传感器读取的湿度与目标湿度之间在打开开关之前必须变化的最小差值。例如，如果目标湿度为 45，容差为 3，则当传感器读数等于或低于 42 时，加湿器将启动。建议将此参数设置为等于或高于您传感器的精度。此参数仅在 *target_sensor* 发生变化时使用，在初始化、手动操作或 `humidifier.turn_on` 动作时会被忽略。
  required: false
  default: 3
  type: float
wet_tolerance:
  description: 设置 *target_sensor* 选项中指定的传感器读取的湿度与目标湿度之间在关闭开关之前必须变化的最小差值。例如，如果目标湿度为 45，容差为 3，则当传感器读数等于或高于 48 时，加湿器将停止。建议将此参数设置为等于或高于您传感器的精度。此参数仅在 *target_sensor* 发生变化时使用，在初始化、手动操作或 `humidifier.turn_on` 动作时会被忽略。
  required: false
  default: 3
  type: float
keep_alive:
  description: 设置保活间隔。如果设置了此项，*humidifier* 选项中指定的开关将在每次间隔到期时被触发。适用于那些如果一段时间未收到遥控器信号就会关闭的加湿器和除湿器，也适用于可能丢失状态的开关。保活调用会使用当前有效的加湿器集成状态（打开或关闭）。
  required: false
  type: [time, integer]
initial_state:
  description: 设置初始状态。当之前的状态不可用时，此值将作为后备值使用。
  required: false
  type: boolean
  default: false
away_humidity:
  description: "设置 `away`（离家）模式使用的湿度。如果未指定此项，则该模式功能将不可用。"
  required: false
  type: integer
away_fixed:
  description: "如果此参数设置为 `True`，则 `away` 模式的目标湿度将固定在 `away_humidity` 级别，无法更改。尝试设置目标湿度实际上会设置 `normal`（正常）模式的湿度。这可用于独立控制模式和目标湿度。"
  required: false
  type: boolean
  default: false
sensor_stale_duration:
  description: 如果 *target_sensor* 在此时间段内未更新其值，则在下一次更新之前它将被视为不可用。当传感器不可用时，出于安全原因，*humidifier* 将被关闭。
  required: false
  type: [time, integer]
{% endconfiguration %}

`min_cycle_duration` 和 `keep_alive` 的时间必须设置为 "hh:mm:ss" 格式，或者必须至少包含以下条目之一：`days:`、`hours:`、`minutes:`、`seconds:` 或 `milliseconds:`。或者，它也可以是一个以秒为单位表示时间的整数。

## 完整 YAML 配置示例

添加到 {% term "`configuration.yaml`" %} 文件中。

```yaml
generic_hygrostat:
  - name: Bedroom
    humidifier: switch.humidifier_plug
    target_sensor: sensor.outside_humidity
    min_humidity: 30
    max_humidity: 70
    target_humidity: 50
    dry_tolerance: 3
    wet_tolerance: 0
    device_class: "humidifier"
    min_cycle_duration:
      seconds: 5
    keep_alive:
      minutes: 3
    initial_state: true
    away_humidity: 35
    away_fixed: true
    sensor_stale_duration: 00:15:00
```
