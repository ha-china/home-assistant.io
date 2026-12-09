---
description: 如何通过低功耗蓝牙（BLE）将 Exicom Spin 电动汽车充电桩与 Home Assistant 集成的说明。
ha_release: "2026.11"
ha_domain: exicom_spin_ble
---

**Spin EV Charger** {% term integration %} 集成通过低功耗蓝牙将 Home Assistant 连接到 [Exicom](https://www.exicom.in/) Spin 电动汽车充电桩。

充电桩通过 Home Assistant 的 [Bluetooth](/home-assistant/integrations/bluetooth) 协议栈直接读取，不涉及任何云服务或厂商账户。

您可以用它来在[能源仪表盘](/home-assistant/home-energy-management)中追踪车辆的能耗、通过自动化启动和停止充电（例如在低谷电价时段充电），并在充电桩报告问题时收到通知。

## 使用场景

Spin EV Charger 集成适用于以下场景：

- 追踪每次充电会话的能耗，并将充电桩添加到[能源仪表盘](/home-assistant/home-energy-management)，以了解电动汽车充电随时间推移的成本。
- 在低谷电价开始时启动充电，并在高峰电价开始前停止充电。
- 在烤箱或热泵等其他大功率负载运行时暂停充电，以避免超出电力服务的容量限制。
- 在车辆插入充电枪、充电会话结束或充电桩报告问题时收到通知。

## 支持的设备

以下设备已验证可与该集成配合使用：

- Exicom Spin AC 壁挂式充电桩

充电桩会将其序列号作为蓝牙名称进行广播，格式为 `123456789012_ab12`。某些设备广播时会带一个前导空格，Home Assistant 在匹配时会忽略它。

## 前提条件

- 充电桩信号范围内需有一个蓝牙适配器或 [ESPHome 蓝牙代理](https://esphome.io/projects/?type=bluetooth)。代理必须启用主动连接，因为充电桩是通过 GATT 连接读取的，而不是通过其广播。
- 设置期间不要有其他蓝牙客户端连接到充电桩。充电桩一次只接受**一个蓝牙客户端**，因此在添加集成之前请关闭厂商的手机应用。

{% include integrations/config_flow.md %}

Home Assistant 会发现在信号范围内并正在广播的充电桩。如果您的充电桩没有被自动提供，请手动添加集成并从发现的设备列表中选择它。设置过程会连接到充电桩并从中读取一个值，因此超出信号范围或已被其他客户端占用的充电桩无法添加。

## 配置选项

{% configuration_basic %}
Bluetooth connection:
  description: "集成如何使用充电桩唯一的蓝牙连接槽位。**每次轮询时重新连接**（默认）会在轮询之间释放槽位，使厂商手机应用保持可用。**保持连接**则为 Home Assistant 独占该槽位，使轮询更快、更不易失败，但会将包括手机应用在内的所有其他客户端锁定在充电桩之外。"
{% endconfiguration_basic %}

更改此选项会重新加载集成。

## 支持的功能

### 传感器

该集成会创建以下传感器：

- **State（状态）**：充电桩正在执行的操作。取值为 *Available*、*Starting up*、*Starting*、*Charging*、*Paused by vehicle*、*Paused by charger*、*Finishing*、*Idle*、*Fault* 或 *Out of service* 之一。
- **Power（功率）**：当前正在输出的功率，单位为瓦特（W）。
- **Current（电流）**：当前正在输出的电流，单位为安培（A）。
- **Session energy（会话电量）**：当前或最近一次充电会话期间输送的电量，单位为千瓦时（kWh）。新会话开始时该值会重置。
- **Lifetime energy（累计电量）**：充电桩在其使用寿命内输送的总电量，单位为千瓦时（kWh）。将充电桩添加到[能源仪表盘](/home-assistant/home-energy-management)时请使用此传感器。

### 二进制传感器

- **Plug（插枪）**：车辆插入充电枪时为开启。充电桩在启动中或停止服务时无法判断，因此此时该传感器为关闭。
- **Problem（问题）**：充电桩报告至少一个活动告警（如市电故障或地线断开）时为开启。

### 开关

- **Charging（充电）**：启动和停止充电会话。会话处于打开状态时该开关为开启，包括被车辆或充电桩暂停的会话，因为暂停的会话无需命令即可恢复。必须插入车辆才能开始充电。

## Spin EV Charger 自动化示例

该集成通过本地方式与充电桩通信，因此读取或控制充电桩的自动化在没有互联网连接的情况下也能正常工作。以下是一些入门示例。

{% include docs/paste_yaml_tip.md %}

### 自动化：在低谷电价时段充电

如果您的电价在夜间更便宜，可以让车辆保持插枪状态，并在低谷时段开始时启动充电。

- **触发器**：时间：22:00
- **条件**：状态：**Plug** 二进制传感器为开启
  - **实体**：充电桩的 Plug 传感器（`binary_sensor.ev_charger_plug`）
- **动作**：打开开关
  - **目标**：充电桩的 Charging 开关（`switch.ev_charger_charging`）

{% details "低谷电价时段充电的 YAML 示例" %}

{% example %}
automation: |
  alias: "Start EV charging at off-peak hours"
  triggers:
    - trigger: time
      at: "22:00:00"
  conditions:
    - condition: state
      entity_id: binary_sensor.ev_charger_plug
      state: "on"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.ev_charger_charging
{% endexample %}

{% enddetails %}

### 自动化：充电桩报告问题时收到通知

当充电桩报告告警（如市电故障）时，**Problem** 二进制传感器会开启。收到通知后，您可以在需要用车之前检查充电桩。

- **触发器**：状态：**Problem** 二进制传感器变为开启
  - **实体**：充电桩的 Problem 传感器（`binary_sensor.ev_charger_problem`）
- **动作**：发送通知消息
  - **目标**：您的通知实体（`notify.my_device`）
  - **消息**：`The EV charger reports a problem.`

{% details "问题通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the EV charger reports a problem"
  triggers:
    - trigger: state
      entity_id: binary_sensor.ev_charger_problem
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The EV charger reports a problem."
{% endexample %}

{% enddetails %}

### 自动化：充电会话结束时收到通知

充电会话关闭时，通知会告知您该会话输送了多少电量。

- **触发器**：状态：**Charging** 开关变为关闭
  - **实体**：充电桩的 Charging 开关（`switch.ev_charger_charging`）
- **动作**：发送包含 **Session energy** 传感器值的通知消息
  - **目标**：您的通知实体（`notify.my_device`）
  - **消息**：`Charging finished after {{ states('sensor.ev_charger_session_energy') }} kWh.`

{% details "会话摘要通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when EV charging ends"
  triggers:
    - trigger: state
      entity_id: switch.ev_charger_charging
      from: "on"
      to: "off"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Charging finished after
          {{ states('sensor.ev_charger_session_energy') }} kWh.
{% endexample %}

{% enddetails %}

## 数据更新

该集成通过蓝牙{% term polling "polling 轮询" %}充电桩。轮询间隔取决于充电桩的当前状态：

- 充电会话处于打开状态时每 60 秒一次，包括被车辆或充电桩暂停的会话，因为这些会话无需命令即可恢复。
- 其他情况下每 5 分钟一次，以便在轮询之间释放的槽位能让手机应用获得较长时间的不受竞争的使用。

在发出命令约 2 秒后，充电桩也会被再次读取，以便其有时间报告新状态。该间隔不可配置。当充电桩无法访问时（例如超出信号范围或其他蓝牙客户端占用了其槽位），实体会变为不可用。

## 已知限制

### 蓝牙连接

- 充电桩一次只接受**一个蓝牙客户端**。当 Home Assistant 与其通信时，厂商手机应用无法连接，反之亦然。**Bluetooth connection** 选项决定了在轮询间隙哪一方获胜。
- 每个充电桩都需要在其所连接的蓝牙适配器或代理上占用一个空闲的主动连接槽位。设置为**每次轮询时重新连接**的充电桩仅在被读取时占用槽位，而设置为**保持连接**的充电桩在配置期间始终占用一个槽位。

### 充电桩控制

- 不支持设置充电电流。
- 没有插入车辆时充电桩拒绝开始充电，没有打开的会话时拒绝停止充电。充电桩不会说明拒绝的原因，因此 Home Assistant 对每次拒绝都显示相同的错误。
- 命令需要占用充电桩的蓝牙槽位，与轮询相同。当厂商手机应用占用槽位时，命令会失败。

## 故障排除

{% details "设置期间未找到充电桩" %}

### 症状：“未通过蓝牙找到 Spin EV 充电桩”

设置过程报告未找到充电桩。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 检查充电桩是否已通电。
2. 关闭厂商手机应用，并停止任何其他可能连接到充电桩的工具。
3. 确认充电桩出现在 **Settings** > **Connectivity** > **Bluetooth** > **Advertisement monitor** 中，名称格式为 `123456789012_ab12`。
4. 将 ESPHome 蓝牙代理移近充电桩，或将本地蓝牙适配器放置在其附近。
5. 确保代理已启用主动连接。仅支持被动模式的适配器可以看到充电桩的广播，但无法从中读取数据。

{% enddetails %}

{% details "无法连接到充电桩" %}

### 症状：“连接失败”

设置过程找到了充电桩，但无法从中读取数据。

#### 描述

另一个蓝牙客户端已经占用了充电桩唯一的槽位，或者充电桩处于信号范围边缘。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 关闭厂商手机应用并重试。
2. 检查 **Settings** > **Connectivity** > **Bluetooth** > **Connection monitor**，确认适配器或代理有空闲的主动连接槽位。
3. 移动充电桩、代理或适配器，使它们彼此更靠近。

{% enddetails %}

{% details "充电桩拒绝开始或停止充电" %}

### 症状：“充电桩拒绝了命令”

打开或关闭 **Charging** 开关时报告充电桩拒绝了命令。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 要开始充电，请检查车辆是否已插枪，以及 **State** 传感器是否未显示 *Starting up*。
2. 要停止充电，请检查 **State** 传感器是否显示会话正在进行中。如果没有打开的会话，则没有可停止的内容。

{% enddetails %}

{% details "传感器变为不可用" %}

### 症状：所有充电桩传感器均显示为不可用

充电桩已成功设置，但其传感器后来变为不可用。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 检查厂商手机应用或其他客户端是否连接到充电桩。它占用了 Home Assistant 所需的槽位。
2. 验证连接充电桩的适配器或代理是否仍有空闲的主动连接槽位。
3. 如果充电桩是通过处于信号范围边缘的代理连接的，请将代理移近，或优先使用以太网连接的代理。
4. 将 **Bluetooth connection** 选项设置为 **Stay connected**，这样可以保持占用槽位，而不是在每次轮询时进行竞争。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
