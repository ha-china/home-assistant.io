---
description: 将公用事业表（Utility Meter）集成到 Home Assistant 的说明。
ha_release: 0.87
ha_domain: utility_meter
---

**公用事业表（Utility Meter）**{% term integration %}提供跟踪各类公用事业（如电、燃气、水、供暖）消耗的功能。

从用户角度来看，公用事业表按周期（通常为每月）运行以用于计费。此传感器会跟踪源传感器的数值，并根据配置的周期自动重置表计。重置时会有一个属性存储上一个表计数值，从而支持比较操作（例如，“我这个月花得更多还是更少了？”）或计费估算（例如，通过一个将计量值乘以单位收费金额的模板传感器）。

一些公用事业供应商根据时间或资源可用性采用不同的费率。公用事业表允许您定义公用事业供应商支持的各种费率，并相应地统计您的消耗。当定义了费率后，会出现一个新的{% term entity %}，指示当前费率。要更改费率，用户必须执行一个动作，通常通过一个可以基于时间或其他外部来源（例如 REST 传感器）的自动化来实现。

{% note %}
使用此{% term integration %}创建的传感器是持久化的，因此数值在 Home Assistant 重启后会保留。每个传感器的第一个周期将不完整；跟踪每日用量的传感器会在{% term integration %}启用后的第二天开始变得准确。跟踪每月用量的传感器会在添加到 Home Assistant 后的下个月一号开始呈现准确数据。
{% endnote %}

{% include integrations/config_flow.md %}
{% configuration_basic %}
Name:
  description: 传感器应使用的名称。之后可以再次更改。
Input sensor:
  description: 提供公用事业读数（电、水、燃气、供暖）的传感器实体。
Meter reset cycle:
  description: >
    重置计数器的频率。如果提供的重置周期不符合您的使用场景，请考虑使用下方的 YAML 配置，它支持创建 CRON 风格的模式。
Meter reset offset:
  description: >
    周期重置发生在周期开始时。此选项允许对这些开始时间进行偏移，以天为单位计算。如果您需要更细粒度的偏移，请考虑使用下方的 YAML 配置，它支持这种设置。
Supported tariffs:
  description: >
    支持的费率列表，如果只需要单一费率则留空。
Net consumption:
  description: >
    如果您希望将源视为净计量表，请启用此项。这将允许您的计数器同时出现正值和负值。
Delta values:
  description: >
    如果源数值是自上次读数以来的增量值而非绝对值，请启用此项。启用此选项后，每个接收到的新值将按原样添加到公用事业表中，而不是添加新值与上一个值之间的_差值_。
Periodically resetting:
  description: >
    如果源传感器可能会重置，例如启动时重置的智能插头，请启用此项。重置不一定是重置到 `0`；当**净消耗**被禁用时，源数值的减少会被忽略。当**净消耗**被启用时，负差值将被视为有效消耗。当此选项被禁用时，新值与上一个有效值之间的_差值_会被添加到公用事业表中。
Sensor always available:
  description: >
    如果启用，即使源实体不可用或未知，传感器也将始终以最后一次累计的值保持可用。
    您需要了解，启用此选项后，当源实体变为不可用时，公用事业表传感器将保持最后一次累计的值，直到源实体恢复到有效状态为止。
{% endconfiguration_basic %}

如果表计重置周期和重置偏移对您的使用场景来说过于受限，
请考虑使用下方的 YAML 配置，它支持 CRON 风格的模式，
提供更大的灵活性。

## YAML configuration

或者，也可以通过 YAML 手动配置和设置此{% term integration %}。要在您的安装中启用 Integration 传感器，请将以下内容添加到您的{% term "`configuration.yaml`" %}文件中：

```yaml
# Example configuration.yaml entry
utility_meter:
  energy:
    source: sensor.energy_in_kwh
    cycle: monthly
```

{% configuration %}
source:
  description: 提供公用事业读数（电、水、燃气、供暖）的传感器实体 ID。
  required: true
  type: string
name:
  description: 在 GUI 中使用的友好名称。 
  required: false
  type: string
unique_id:
    description: 唯一标识 utility_meter 的 ID。将其设置为唯一值，以便通过 UI 进行自定义。
    required: false
    type: string
cycle:
  description: 重置计数器的频率。有效值为 `quarter-hourly`、`hourly`、`daily`、`weekly`、`monthly`、`bimonthly`、`quarterly` 和 `yearly`。周期值 `bimonthly` 将每两个月重置一次计数器。
  required: false
  type: string
offset:
  description: "周期重置发生在周期开始时（0 分钟、0h00 小时、星期一、第 1 天、一月）。此选项允许对这些开始时间进行偏移。支持的格式：`offset: 'HH:MM:SS'`、`offset: 'HH:MM'` 以及时间段字典（参见下方示例）。"
  required: false
  default: 0
  type: time
  type: integer
cron:
  description: 此选项与 `cycle` 和 `offset` *互斥*。它提供了一种定义何时重置计数器的高级方法。它遵循常见的 [crontab 语法](https://crontab.guru)，但进行了扩展以支持更高级的调度。参见 [croniter](https://github.com/kiorky/croniter) 库。
  required: true
  type: string
delta_values:
  description: 如果源数值是自上次读数以来的增量值而非绝对值，请将此项设置为 True。启用此选项后，每个接收到的新值将按原样添加到公用事业表中，而不是添加新值与上一个值之间的_差值_。例如，当源传感器返回的读数是 "1"、"0.5"、"0.75" 而不是 "1"、"1.5"、"2.25" 时，您应该启用此项。
  required: false
  default: false
  type: boolean
net_consumption:
  description: 如果您希望将源视为净计量表，请将此项设置为 True。这将允许您的计数器同时出现正值和负值。
  required: false
  default: false
  type: boolean
tariffs:
  description: 公用事业表支持的费率列表。
  required: false
  default: []
  type: list
periodically_resetting:
  description: 如果源传感器可能会重置，例如启动时重置的智能插头，请启用此项。重置不一定是重置到 `0`；当 `net_consumption` 被禁用时，源数值的减少会被忽略。当 `net_consumption` 被启用时，负差值将被视为有效消耗。当此选项被禁用时，新值与上一个有效值之间的_差值_会被添加到公用事业表中。
  required: false
  default: true
  type: boolean
always_available:
  description: 如果启用，即使源实体不可用或未知，传感器也将始终以最后一次累计的值保持可用。
  required: false
  default: false
  type: boolean
{% endconfiguration %}

{% important %}
使用 `offset` 配置参数时，定义的周期不得超过 28 天。
{% endimportant %}

### Time period dictionary example

```yaml
offset:
  # At least one of these must be specified:
  days: 1
  hours: 0
  minutes: 0
```

某些动作只有在您为表计配置了费率后才可用。

{% include integrations/actions.md %}

## Advanced configuration

以下配置展示了一个示例，其中 2 个 utility_meter（`daily_energy` 和 `monthly_energy`）分别跟踪每日和每月的电能消耗。

两者都跟踪同一个传感器（`sensor.energy`），该传感器持续监测消耗的电能。

将创建 4 个不同的传感器，每个公用事业表 2 个，分别对应每个费率。
传感器 `sensor.daily_energy_peak`、`sensor.daily_energy_offpeak`、`sensor.monthly_energy_peak` 和 `sensor.monthly_energy_offpeak` 将被自动创建，用于在给定周期内跟踪每个费率下的消耗。

`select.daily_energy` 和 `select.monthly_energy` 选择实体将跟踪当前费率，并允许更改费率。

```yaml
utility_meter:
  daily_energy:
    source: sensor.energy
    name: Daily Energy
    cycle: daily
    tariffs:
      - peak
      - offpeak
  monthly_energy:
    source: sensor.energy
    name: Monthly Energy
    cycle: monthly
    tariffs:
      - peak
      - offpeak
```

假设您的电力供应商的费率基于时间：

- *peak*（高峰）：从 9h00 到 21h00
- *offpeak*（低谷）：从 21h00 到次日 9h00

可以使用基于时间的自动化：

```yaml
automation:
  triggers:
    - trigger: time
      at: "09:00:00"
      variables:
        tariff: "peak"
    - trigger: time
      at: "21:00:00"
      variables:
        tariff: "offpeak"
  actions:
    - action: select.select_option
      target:
        entity_id: select.daily_energy
      data:
        option: "{{ tariff }}"
    - action: select.select_option
      target:
        entity_id: select.monthly_energy
      data:
        option: "{{ tariff }}"
```

假设您的公用事业供应商的周期与当月最后一天存在偏移

- 在当月最后一天的 17h00 进行周期重置

可以使用基于 cron（用于当月最后一天的扩展语法）的公用事业表：

```yaml
utility_meter:
  monthly_energy:
    source: sensor.energy
    name: Monthly Energy
    cron: "0 17 L * *"
```

## Advanced configuration for DSMR users

当使用 [DSMR 集成](/home-assistant/integrations/dsmr)从公用事业表获取数据时，每个费率（高峰和低谷）都有一个单独的传感器。此外，燃气消耗也有一个单独的传感器。表计会自动在费率之间切换，因此在这种情况下不需要自动化。但是，您确实需要设置更多 `utility_meter`{% term integration %}的实例。

如果您想为每个费率创建每日和每月传感器，则必须跟踪单独的传感器：

- `sensor.energy_consumption_tarif_1` 用于费率 1 的电力（例如低谷）
- `sensor.energy_consumption_tarif_2` 用于费率 2 的电力（例如高峰）
- `sensor.gas_consumption` 用于燃气消耗

因此，跟踪每个传感器的每日和每月消耗，需要在 `utility_meter`{% term integration %}下设置 6 个条目。

```yaml
utility_meter:
  daily_energy_offpeak:
    source: sensor.energy_consumption_tarif_1
    name: Daily Energy (Offpeak)
    cycle: daily
  daily_energy_peak:
    source: sensor.energy_consumption_tarif_2
    name: Daily Energy (Peak)
    cycle: daily
  daily_gas:
    source: sensor.gas_consumption
    name: Daily Gas
    cycle: daily
  monthly_energy_offpeak:
    source: sensor.energy_consumption_tarif_1
    name: Monthly Energy (Offpeak)
    cycle: monthly
  monthly_energy_peak:
    source: sensor.energy_consumption_tarif_2
    name: Monthly Energy (Peak)
    cycle: monthly
  monthly_gas:
    source: sensor.gas_consumption
    name: Monthly Gas
    cycle: monthly
```

此外，您可以添加模板传感器来计算每日和每月的总用量。重要提示，在这些示例中，
我们使用 `is_number()` [函数](/home-assistant/docs/templating/patterns/)来验证从传感器返回的值是否为数值。如果结果为 false，则返回 `None`。

```yaml
template:
  - sensor:
    - name: 'Daily Energy Total'
      device_class: energy
      unit_of_measurement: kWh
      state: >
        {% if is_number(states('sensor.daily_energy_offpeak')) and is_number(states('sensor.daily_energy_peak')) %}
          {{ states('sensor.daily_energy_offpeak') | float + states('sensor.daily_energy_peak') | float }}
        {% else %}
          None
        {% endif %}

    - name: 'Monthly Energy Total'
      device_class: energy
      unit_of_measurement: kWh
      state: >
        {% if is_number(states('sensor.monthly_energy_offpeak')) and is_number(states('sensor.monthly_energy_peak')) %}
          {{ states('sensor.monthly_energy_offpeak') | float + states('sensor.monthly_energy_peak') | float }}
        {% else %}
          None
        {% endif %}
```

{% caution %}
不要将上面类似 `Daily Energy Total` 的传感器添加到能源仪表盘中。由于两个底层的公用事业表传感器可能不会在完全相同的时刻重置，将它们相加可能会在您的长期统计中短暂记录一个错误值，需要手动修正。请改为将每个公用事业表传感器分别添加到仪表盘中。详情请参见[能源仪表盘常见问题](/home-assistant/docs/energy/faq/#why-is-my-energy-dashboard-showing-inflated-totals)。
{% endcaution %}
