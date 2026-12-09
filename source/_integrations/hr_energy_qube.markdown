---
description: 将您的 Qube 热泵与 Home Assistant 集成的说明。
ha_release: 2026.4
ha_domain: hr_energy_qube
---

**Qube 热泵** {% term integration %}（集成）允许您通过 Modbus TCP 协议监控和控制 [Qube](https://www.hr-energy.com/nl/pvt-systemen/onderdelen/qube-warmtepomp/) 热泵。

## 使用场景

- 监控热泵的温度、功率、能耗和性能系数（COP），并将电力消耗添加到[能源仪表盘](/home-assistant/docs/energy/)。
- 利用多余太阳能：当您的太阳能板向电网输出电力时，将智能电网就绪模式切换为 **Plus** 或 **Max**，让热泵将能量以热量形式储存起来。
- 在电价便宜时加热生活热水，在低动态电价时段提升热水器功率。
- 通过自动化在夏季和冬季模式之间切换，或在高峰时段封锁热泵，而无需使用热泵面板。

## 支持的设备

以下设备已知受该集成支持：

- Qube 热泵

## 不支持的设备

以下设备不受该集成支持：

- Qbooster 热泵（Qube 热泵的前身）

{% include integrations/config_flow.md %}

当 Qube 热泵与 Home Assistant 在同一网络中时，Home Assistant 会通过控制器的 mDNS（Bonjour）广播自动发现它。如果热泵位于单独的网络或 VLAN 中，请使用其 IP 地址或主机名手动添加，或在路由器上允许网络之间的 mDNS。

{% configuration_basic %}
Host:
  description: 您的 Qube 热泵的 IP 地址或主机名。
{% endconfiguration_basic %}

## 重新配置

如果热泵的 IP 地址或主机名发生更改，您无需删除并重新添加集成即可更新它：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 在 **Qube 热泵** 集成上，选择三点菜单并选择 **Reconfigure**。
3. 输入新的 IP 地址或主机名。
4. 选择 **Submit** 以保存新设置。

Home Assistant 会检查新地址是否属于 Qube 热泵，并且当它能够读取热泵的 mDNS 广播时，还会检查它是否与之前是同一台热泵。

## 支持的功能

### 二进制传感器

- **Source pump**
  - **Description**: 指示源泵是否正在运行。
- **User pump**
  - **Description**: 指示用户泵是否正在运行。
- **Buffer pump**
  - **Description**: 指示缓冲泵是否正在运行。
- **Four-way valve**
  - **Description**: 指示四通阀的状态。
- **Three-way valve**
  - **Description**: 指示三通阀的状态。
- **Cooling output**
  - **Description**: 指示制冷输出是否处于活动状态。
- **Heater step 1 / 2 / 3**
  - **Description**: 指示电加热档位是否处于活动状态。
- **Keypad**
  - **Description**: 指示键盘是否已启用。
- **Day mode**
  - **Description**: 指示日间模式是否处于活动状态。
- **Summer mode**
  - **Description**: 指示夏季模式（制冷）是否处于活动状态。
- **Anti-legionella**
  - **Description**: 指示防军团菌循环是否正在运行。
- **Dewpoint**
  - **Description**: 指示露点输入是否处于活动状态。
- **Booster security**
  - **Description**: 指示增压安全输入是否处于活动状态。
- **Source flow**
  - **Description**: 指示是否检测到源侧流量。
- **PV surplus**
  - **Description**: 指示是否有光伏多余能量可用。
- **Thermostat demand**
  - **Description**: 指示温控器是否正在请求供暖或制冷。
- **Plant demand**
  - **Description**: 指示机组控制器是否正在请求供暖或制冷。
- **External demand**
  - **Description**: 指示外部需求信号是否处于活动状态。
- **Anti-legionella timeout alarm**
  - **Description**: 指示防军团菌循环是否超过了其最大时间。
- **DHW timeout alarm**
  - **Description**: 指示生活热水循环是否超过了其最大时间。
- **Dewpoint alarm**
  - **Description**: 指示与露点相关的报警状态。
- **Supply too hot alarm**
  - **Description**: 指示供水温度超过了安全限制。
- **Flow alarm**
  - **Description**: 指示与流量相关的报警状态。
- **Central heating alarm**
  - **Description**: 指示中央供暖的报警状态。
- **Cooling alarm**
  - **Description**: 指示与制冷相关的报警状态。
- **Heating alarm**
  - **Description**: 指示与供暖相关的报警状态。
- **Working hours alarm**
  - **Description**: 指示工作小时数报警状态。
- **Source alarm**
  - **Description**: 指示与源侧相关的报警状态。
- **Global alarm**
  - **Description**: 指示热泵上任何处于活动状态的报警。
- **Compressor alarm**
  - **Description**: 指示与压缩机相关的报警状态。
- **Room sensor enabled**
  - **Description**: 指示室温传感器是否已启用。[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
- **Plant sensor enabled**
  - **Description**: 指示机组温度传感器是否已启用。默认禁用。
- **Buffer sensor enabled**
  - **Description**: 指示缓冲温度传感器是否已启用。默认禁用。
- **DHW controller enabled**
  - **Description**: 指示生活热水控制器是否已启用。默认禁用。

### 选择器

- **SG Ready mode**
  - **Description**: 控制智能电网就绪（SG Ready）模式，以便根据电网状况或太阳能余量进行负荷转移。
  - **Options**:
    - **Off**: 正常运行。
    - **Block**: 阻止热泵运行（电网要求减少用电）。
    - **Plus**: 常规供暖曲线，室温设定点 +1K，并启用生活热水日间模式（电网有富余能量）。
    - **Max**: 运行一次防军团菌循环，使用室温设定点 +1K 的富余曲线（最大能量吸收）。

### 传感器

- **Supply temperature CH**
  - **Description**: 中央供暖的当前供水温度。
- **Return temperature**
  - **Description**: 当前回水温度。
- **Source temperature in**
  - **Description**: 进入热泵的源侧流体温度。
- **Source temperature out**
  - **Description**: 离开热泵的源侧流体温度。
- **Room temperature**
  - **Description**: 由连接到热泵的室温传感器测量的当前室温。仅当热泵报告有室温传感器时才会创建。
- **DHW temperature**
  - **Description**: 当前生活热水温度。
- **Outside temperature**
  - **Description**: 当前室外温度。
- **Thermal power**
  - **Description**: 当前热功率输出。
- **Electric power**
  - **Description**: 当前电力消耗功率。
- **Total electric consumption**
  - **Description**: 累计消耗的电能。
- **Total thermal yield**
  - **Description**: 累计产生的热能。
- **COP**
  - **Description**: 当前性能系数。
- **Compressor speed**
  - **Description**: 当前压缩机转速（每分钟转数）。
- **Measured PVT flow**
  - **Description**: 当前光伏-热（PVT）流量。
- **Room setpoint heating (day)**
  - **Description**: 白天供暖的目标室温。
- **Room setpoint heating (night)**
  - **Description**: 夜间供暖的目标室温。
- **Room setpoint cooling (day)**
  - **Description**: 白天制冷的目标室温。
- **Room setpoint cooling (night)**
  - **Description**: 夜间制冷的目标室温。
- **Heat pump status**
  - **Description**: 热泵当前的运行状态。
- **Working hours DHW**, **Working hours heating**, **Working hours cooling**
  - **Description**: 热泵用于生活热水、供暖和制冷的总运行小时数。这些是诊断传感器。
- **Working hours heater 1**, **Working hours heater 2**, **Working hours heater 3**
  - **Description**: 每个电辅助加热器的总运行小时数。这些诊断传感器默认禁用；请启用已安装加热器对应的传感器。

### 开关

- **Summer mode**
  - **Description**: 在供暖和制冷模式之间切换。
- **Anti-legionella cycle**
  - **Description**: 手动启动防军团菌预防循环。
- **Heating curve**
  - **Description**: 启用或禁用动态供暖曲线补偿。
- **Heating demand**
  - **Description**: 通过 Modbus 激活或停用供暖需求。

### 热水器

- **Domestic hot water**
  - **Description**: 控制生活热水温度和运行模式。
  - **Current temperature**: 测得的生活热水温度。
  - **Target temperature**: 用户定义的生活热水设定点（可调节）。
  - **Operation modes**: 热泵（正常运行）和性能（生活热水提升，强制立即进行加热循环）。

## Qube 热泵自动化示例

{% include docs/paste_yaml_tip.md %}

### 自动化：将多余太阳能以热量形式储存

当您的太阳能板输出功率超过热泵所需时，将智能电网就绪模式提升为 **Plus**，让热泵利用这些余量。当输出功率下降时切换回 **Off**。

- **触发器**: 电网输出功率传感器高于 1500 W 持续 5 分钟，或低于 500 W 持续 5 分钟。
- **动作**: 在智能电网就绪模式选择器中选择 **Plus** 或 **Off**。

{% details "YAML example for storing surplus solar power" %}

{% example %}
automation: |
  alias: "Qube: use surplus solar power"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.grid_export_power
      above: 1500
      for:
        minutes: 5
      id: surplus
    - trigger: numeric_state
      entity_id: sensor.grid_export_power
      below: 500
      for:
        minutes: 5
      id: no_surplus
  actions:
    - action: select.select_option
      target:
        entity_id: select.qube_heat_pump_smart_grid_ready_mode
      data:
        option: "{{ 'plus' if trigger.id == 'surplus' else 'off' }}"
{% endexample %}

{% enddetails %}

### 自动化：在电价便宜时加热热水

在电价较低时提升生活热水加热功率，之后恢复正常运行。

- **触发器**: 电价发生变化。
- **动作**: 当价格低于每千瓦时 0.10 时，将热水器运行模式设置为 **Performance**，否则设置为 **Heat pump**。

{% details "YAML example for heating hot water at low prices" %}

{% example %}
automation: |
  alias: "Qube: heat hot water at low prices"
  triggers:
    - trigger: state
      entity_id: sensor.electricity_price
  actions:
    - action: water_heater.set_operation_mode
      target:
        entity_id: water_heater.qube_heat_pump_domestic_hot_water
      data:
        operation_mode: >-
          {{ 'performance' if trigger.to_state.state | float(1) < 0.10
             else 'heat_pump' }}
{% endexample %}

{% enddetails %}

请将 `sensor.grid_export_power` 和 `sensor.electricity_price` 替换为您电表和能源供应商的传感器，并根据其单位调整阈值。这些示例假设输出功率以瓦特为单位且在输出时为正值，价格以每千瓦时为单位。

## 数据更新

该集成每 15 秒通过 Modbus TCP 轮询一次热泵。

## 诊断信息

诊断信息下载包含：

- 集成上次从热泵读取的值。
- 开关的状态。
- 智能电网就绪模式。
- 热泵的软件版本。

主机地址会被脱敏处理。报告问题时请附上下载的文件。更多信息，请参阅[下载诊断信息](/home-assistant/docs/configuration/troubleshooting/#download-diagnostics)。

## 已知限制

- 该集成仅通过本地网络上的 Modbus TCP 与热泵通信。未在[支持的功能](#supported-functionality)下列出的设置（例如供暖曲线参数）需要在热泵面板上配置。
- 在热泵面板上所做的更改会在下一次轮询后（15 秒内）显示在 Home Assistant 中。
- 自动发现使用 mDNS，除非您的路由器转发它，否则 mDNS 不会跨越网络或 VLAN 边界。如果没有 mDNS，请手动添加热泵。
- 设备页面显示来自热泵 mDNS 广播的软件版本，与其面板上显示的一致。它会在 Home Assistant 发现热泵后显示。如果没有 mDNS，版本信息来自 Modbus，而某些固件版本不会通过 Modbus 报告该信息。
- 当热泵的能量计数器短暂报告较低值时，能量传感器会保持之前的值，直到计数器再次超过该值，这样能源仪表盘就不会重复计算差值。持续三次轮询且超过 1 kWh 的下降将被视为计数器重置。
- 无法从 Home Assistant 重启热泵。要重启热泵，请对其断电再通电。

## 故障排除

{% details "Can't set up the heat pump" %}

### 症状："Failed to connect" 或 "Could not verify this is a Qube heat pump"

尝试设置集成时，表单显示 "Failed to connect" 或 "Could not verify this is a Qube heat pump"。

#### 描述

Home Assistant 通过端口 502 上的 Modbus TCP 连接到热泵，并读取一个寄存器以验证它是 Qube 热泵。当地址错误或端口无法访问时，连接会失败；当该地址上的应答来自其他设备时，验证会失败。

#### 解决方法

1. 检查热泵的 IP 地址或主机名，例如在路由器的已连接设备列表中查看。
2. 确保 Home Assistant 可以访问热泵上的端口 502。如果热泵位于单独的网络或 VLAN 中，请在路由器或防火墙中允许此流量。

{% enddetails %}

{% details "The heat pump is not discovered" %}

### 症状：热泵未显示为已发现的设备

Home Assistant 未将 Qube 热泵显示为已发现的设备。

#### 描述

热泵通过 mDNS 广播自身。只有当两者位于同一网络，或者您的路由器在网络之间转发 mDNS 时，这些广播才能到达 Home Assistant。

#### 解决方法

1. 使用热泵的 IP 地址或主机名手动添加它。
2. 或者，在路由器中启用网络之间的 mDNS 转发（有时称为 mDNS 反射器或多播 DNS）。

{% enddetails %}

{% details "Entities are unavailable" %}

### 症状：所有实体都显示为不可用

热泵的所有实体都显示为不可用。

#### 描述

热泵停止响应 Modbus 请求。该集成会在每次轮询时重试，当热泵再次响应时，实体会自动恢复。

#### 解决方法

1. 检查热泵是否已通电并连接到您的网络。
2. 如果热泵的 IP 地址发生了更改，当热泵再次被发现时，Home Assistant 会自动更新它。否则，请使用新地址[重新配置](#reconfiguration)集成，并考虑在路由器中为热泵分配固定的 IP 地址。
3. 如果问题仍然存在，请[下载诊断信息](#diagnostics)，并在报告问题时附上它们。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
