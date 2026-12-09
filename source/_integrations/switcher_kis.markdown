---
description: 集成 Switcher 设备。
ha_release: 0.93
ha_domain: switcher_kis
---

**Switcher** {% term integration %} 集成允许您在本地控制 [Switcher 设备](https://www.switcher.co.il/)，无需云连接。

使用它可以将您的热水器、插座、卷帘、灯光和空调接入 Home Assistant。例如，您可以在醒来前加热水、在日落时关闭卷帘、在睡前为卧室降温，或跟踪热水器的用电量。

## 支持的设备

以下设备已知可被该集成支持：

- Switcher Power Plug
- Switcher Touch（固件 1.51 及以上）
- Switcher V2（Espressif 芯片组 - 固件 3.21 及以上）
- Switcher V2（Qualcomm 芯片组 - 固件 72.32 及以上）
- Switcher V4
- Switcher Mini
- Switcher Breeze
- Switcher Runner
- Switcher Runner Mini
- Switcher Runner S11
- Switcher Runner S12
- Switcher Light SL01
- Switcher Light SL01 Mini
- Switcher Light SL02
- Switcher Light SL02 Mini
- Switcher Light SL03
- Switcher Heater

## 前提条件

在集成能够发现设备之前，您需要使用 Switcher 应用将其连接到您的网络。

为了增强安全性，某些 Switcher 设备需要令牌（token）才能运行。以下设备需要令牌：

- Switcher Runner S11
- Switcher Runner S12
- Switcher Light SL01
- Switcher Light SL01 Mini
- Switcher Light SL02
- Switcher Light SL02 Mini
- Switcher Light SL03
- Switcher Heater

要将基于令牌的 Switcher 设备与 Home Assistant 集成，您需要以下信息：

- **您的 Switcher 账户用户名**：要找到用户名，请打开 Switcher 应用。
- **本地控制密钥令牌**：要找到本地控制密钥令牌，请访问
  [Switcher GetKey API][token]，输入您的 Switcher 账户用户名（即电子邮件地址），然后按下
  **Send Me The Code**。

  令牌将通过电子邮件发送给您。它看起来类似于这样：`zvVvd7JxtN7CgvkD1Psujw==`

[token]: https://switcher.co.il/GetKey/

{% include integrations/config_flow.md %}

## 支持的功能

该集成创建的实体取决于 Switcher 设备的类型。

### 按钮

对于 Switcher Breeze，该集成提供以下按钮：

- 对于还会通过其他方式控制、或经常与 Switcher Breeze 状态不同步的设备，有 **Assume on** 和 **Assume off** 按钮。使用它们可以告诉 Switcher Breeze 您的设备当前是否正在运行，而无需向设备发送新命令。
- 对于不支持垂直摆风状态的设备，该集成提供单独的 **Vertical swing on** 和 **Vertical swing off** 按钮。

### 空调（Climate）

对于 Switcher Breeze，该集成提供一个 {% term climate %} 实体来控制连接到 Switcher Breeze 的空调。Switcher Breeze 使用红外命令控制空调，使用的是您在 Switcher 应用中为空调选择的遥控器。可用选项取决于该遥控器支持的功能：

- **HVAC 模式**：**Off**，以及遥控器支持的模式：**Cool**、**Heat**、**Fan only**、**Dry** 和 **Heat/Cool**（空调的自动模式）。
- **目标温度**：以整摄氏度设置，在遥控器支持的范围内。仅在支持温度控制的模式下可用。
- **风扇模式**：**Low**、**Medium**、**High** 和 **Auto**（如果遥控器在当前模式下支持风扇档位）。
- **摆风模式**：**Vertical** 或 **Off**（如果遥控器支持用一条命令开启和关闭垂直摆风）。对于使用单独命令的遥控器，请改用 **Vertical swing on** 和 **Vertical swing off** 按钮。
- **当前温度**：由 Switcher Breeze 测量的室温。

### 卷帘（Covers）

对于 Switcher 卷帘控制设备（Switcher Runner、Switcher Runner Mini、Switcher Runner S11、Switcher Runner S12），该集成允许您控制其卷帘的开/关状态、设置特定的卷帘位置，并获取卷帘方向（UP/DOWN/STOP）的信息。

### 灯光（Lights）

对于 Switcher 灯光控制设备（Switcher Runner S11、Switcher Runner S12 和 Switcher Lights），该集成允许您控制其灯光的开/关状态。

### 传感器

对于 Switcher 电源控制设备（Switcher Power Plug、Switcher Touch、Switcher V2/V4、Switcher Mini、Switcher Heater），该集成提供以下传感器：

- **Shutdown time**（关闭时间）：设备将关闭的日期和时间，无论是自动关闭还是定时器关闭。当没有定时器运行时，该传感器为 **Unknown**。Switcher Power Plug 不提供此功能。
- **Auto-off**（自动关闭）：设备上配置的自动关闭时间限制，默认以分钟显示。此传感器默认禁用。Switcher Power Plug 不提供此功能。
- **Electric current**（电流）：以安培为单位的电流，例如 12.5 A。
- **Power consumption**（功耗）：以瓦特为单位的功耗，例如 2756 W。

对于 Switcher Breeze，该集成提供以下传感器：

- **Current temperature**（当前温度）：以摄氏度为单位的当前温度，例如 25.0 °C。

### 开关（Switches）

对于 Switcher 电源控制设备（Switcher Power Plug、Switcher Touch、Switcher V2/V4、Switcher Mini、Switcher Heater），该集成提供一个开关来打开和关闭设备。

对于 Switcher 卷帘控制设备（Switcher Runner、Switcher Runner Mini、Switcher Runner S11、Switcher Runner S12），该集成允许您控制其童锁状态；ON 表示锁定，OFF 表示解锁。

{% include integrations/actions.md %}

## Switcher 自动化示例

Switcher 设备与自动化配合良好。以下是一些帮助您入门的想法。

{% include docs/paste_yaml_tip.md %}

### 自动化：在您醒来前加热水

在早晨准备好热水，而无需整夜开启热水器。在工作日的 6:00，此自动化会打开热水器 45 分钟。之后热水器会自行关闭。

- **触发器**：时间：在工作日的 06:00
- **动作**：使用定时器打开
  - **目标**：热水器（`switch.switcher_kis_boiler`）
  - **定时器**：45

{% details "YAML example for heating water before you wake up" %}

{% example %}
automation: |
  alias: "Heat water before waking up"
  triggers:
    - trigger: time
      at: "06:00:00"
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: switcher_kis.turn_on_with_timer
      target:
        entity_id: switch.switcher_kis_boiler
      data:
        timer_minutes: 45
{% endexample %}

{% enddetails %}

### 自动化：在日落时关闭卷帘

在太阳下山时关闭卷帘。

- **触发器**：太阳：在日落时
- **动作**：关闭卷帘
  - **目标**：客厅卷帘（`cover.living_room_shutter`）

{% details "YAML example for closing the shutters at sunset" %}

{% example %}
automation: |
  alias: "Close the shutters at sunset"
  triggers:
    - trigger: sun
      event: sunset
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_shutter
{% endexample %}

{% enddetails %}

### 自动化：在睡前为卧室降温

在您上床睡觉前开始为卧室降温。每天 21:30，此自动化会将空调设置为制冷至 24 °C。

- **触发器**：时间：在 21:30
- **动作**：设置恒温器目标温度
  - **目标**：卧室空调（`climate.bedroom_air_conditioner`）
  - **温度**：24
  - **HVAC 模式**：Cool

{% details "YAML example for cooling the bedroom before bedtime" %}

{% example %}
automation: |
  alias: "Cool the bedroom before bedtime"
  triggers:
    - trigger: time
      at: "21:30:00"
  actions:
    - action: climate.set_temperature
      target:
        entity_id: climate.bedroom_air_conditioner
      data:
        temperature: 24
        hvac_mode: cool
{% endexample %}

{% enddetails %}

### 自动化：使用功率传感器保持空调状态同步

如果 Switcher Breeze 错过了来自空调自带遥控器的命令，Home Assistant 中的状态可能会失去同步。如果您测量空调的用电量，例如使用智能插座或电能表，您可以用它来自动纠正状态。当用电量上升时，此自动化会按下 **Assume on** 按钮。当用电量下降时，它会按下 **Assume off** 按钮。这些按钮仅更新 Home Assistant 中的状态，不会向空调发送命令。

调整功率阈值以匹配您的空调。选择一个低于空调仅风扇运行时功率的关闭阈值，这样在空调暂停制冷时状态就不会改变。

- **触发器**：
  - 数值状态：空调功率高于 30 W 持续 2 分钟，触发器 ID 为 `on`
  - 数值状态：空调功率低于 10 W 持续 5 分钟，触发器 ID 为 `off`
- **动作**：选择
  - **选项 1**：由 `on` 触发
    - **动作**：按下按钮
      - **目标**：卧室空调 Assume on（`button.bedroom_air_conditioner_assume_on`）
  - **选项 2**：由 `off` 触发
    - **动作**：按下按钮
      - **目标**：卧室空调 Assume off（`button.bedroom_air_conditioner_assume_off`）

{% details "YAML example for keeping the air conditioner state in sync" %}

{% example %}
automation: |
  alias: "Sync air conditioner state with power use"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.air_conditioner_power
      above: 30
      for:
        minutes: 2
      id: "on"
    - trigger: numeric_state
      entity_id: sensor.air_conditioner_power
      below: 10
      for:
        minutes: 5
      id: "off"
  actions:
    - choose:
        - conditions:
            - condition: trigger
              id: "on"
          sequence:
            - action: button.press
              target:
                entity_id: button.bedroom_air_conditioner_assume_on
        - conditions:
            - condition: trigger
              id: "off"
          sequence:
            - action: button.press
              target:
                entity_id: button.bedroom_air_conditioner_assume_off
{% endexample %}

{% enddetails %}

### 将剩余时间显示为倒计时

**Shutdown time** 传感器显示设备将何时关闭。如果您更喜欢 `HH:MM:SS` 格式的倒计时，可以基于 **Shutdown time** 传感器创建一个[模板传感器](/home-assistant/integrations/template/)。下面的示例每 5 秒更新一次，并在没有定时器运行时显示 `00:00:00`。请将 `sensor.water_heater_shutdown_time` 替换为您 **Shutdown time** 传感器的实体 ID。

将以下内容添加到您的 {% term "`configuration.yaml`" %} 中：

{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
template:
  - triggers:
      - trigger: time_pattern
        seconds: "/5"
      - trigger: state
        entity_id: sensor.water_heater_shutdown_time
    sensor:
      - name: "Water heater remaining time"
        unique_id: water_heater_remaining_time
        icon: mdi:av-timer
        state: >
          {% set entity = 'sensor.water_heater_shutdown_time' %}
          {% set s = 0 %}
          {% if has_value(entity) %}
            {% set left = states(entity) | as_datetime - now() %}
            {% set s = [left.total_seconds() | int, 0] | max %}
          {% endif %}
          {{ '%02d:%02d:%02d' % (s // 3600, s % 3600 // 60, s % 60) }}
```

## 数据更新

Switcher 设备会将其状态推送到 Home Assistant。每个设备每隔几秒就会在本地网络上广播其当前状态，集成在收到广播后立即更新实体。没有轮询。

如果 Home Assistant 在 30 秒内未收到来自设备的广播，该设备的实体将被标记为不可用。一旦收到下一个广播，它们就会再次变为可用。

## 已知限制

- 该集成依赖于来自 Switcher 设备的广播，因此 Home Assistant 和设备需要位于同一本地网络上。如果它们位于不同的网络（如不同的 VLAN 或子网），您需要在它们之间转发广播流量。详情请参阅[设备未被发现或变为不可用](#devices-are-not-discovered-or-become-unavailable)。
- Switcher Breeze 会接收来自空调自带遥控器的命令以保持其状态最新。如果它错过了某个命令，例如因为遥控器没有对准它，Home Assistant 中的状态可能会失去同步。使用 **Assume on** 和 **Assume off** 按钮来纠正它。要自动纠正，请参阅[使用功率传感器保持空调状态同步](#automation-keep-the-air-conditioner-state-in-sync-using-a-power-sensor)。
- 只有当集成支持在 Switcher 应用中选择的空调遥控器时，才会创建 Switcher Breeze 的空调（climate）实体。如果不支持该遥控器，则会记录一条警告，并且不会创建空调实体。
- **Set auto-off** 和 **Turn on with timer** 动作，以及 **Shutdown time** 和 **Auto-off** 传感器，不适用于 Switcher Power Plug。
- Switcher 灯光只能打开和关闭。不支持亮度和颜色控制。
- 该集成不支持更改仅在 Switcher 应用中可用的设备设置，例如定时计划。

## 故障排除

### 设备未被发现或变为不可用

该集成通过设备在本地网络上发送的 UDP 广播来发现设备并接收其状态，并通过 TCP 向设备发送命令。

- 确保设备已使用 Switcher 应用连接到您的网络。
- 确保 Home Assistant 主机的防火墙允许 UDP 端口 10002、10003、20002 和 20003 上的传入流量，以及到 TCP 端口 9957 和 10000 上 Switcher 设备的传出连接。
- 广播不会跨越网络边界。如果 Home Assistant 和 Switcher 设备不在同一网络上（例如，在不同的 VLAN 或子网上），您需要在两个网络之间转发广播流量。

### 无法控制设备

如果您已完成集成设置但仍无法控制设备，请确保您设备的固件是最新的。

### Home Assistant 要求重新认证

当发现需要令牌的设备且未配置令牌时，Home Assistant 会要求您重新认证该集成。请按照[前提条件](#prerequisites)中的说明，输入您的 Switcher 账户用户名和本地控制密钥令牌。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
