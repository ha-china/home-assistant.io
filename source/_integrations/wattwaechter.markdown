---
description: 将 WattWächter 设备集成到 Home Assistant 的说明。
ha_release: 2026.7
ha_domain: wattwaechter
---

**WattWächter** {% term integration %} 将 Home Assistant 连接到 [SmartCircuits GmbH](https://smartcircuits.de) 的 [WattWächter](https://wattwächter.de) 设备。**WattWächter Plus** 能源监测设备通过 <abbr title="Smart Message Language">SML</abbr>/<abbr title="Object Identification System">OBIS</abbr> 协议从您的智能电表读取数据，并通过本地 HTTP API 提供这些数据。所有通信都保留在您的本地网络中，不涉及任何云服务。

同一集成还支持 **WattWächter Gas** 和 **WattWächter Wasser** 设备，它们可读取机械式燃气表或水表。

使用此集成可以监测您的用电量、上网电量、电压、电流和功率因数，或您的燃气和用水量。收集的数据可用于[能源仪表盘](/home-assistant/home-energy-management)。

## 支持的设备

- **WattWächter Plus**：基于 ESP 的智能电表读取器，支持 SML/OBIS。连接到您电表的光学接口，并通过本地 HTTP API 提供实时能源数据。
- **WattWächter Gas** 和 **WattWächter Wasser**：用于机械式燃气表和水表的基于 ESP 的读取器。电表上的磁性或电感传感器统计表盘的转数。设备可在其网页界面中设置为燃气或水，并以所选介质命名。

## 前提条件

- WattWächter 设备必须已连接到您的本地网络，并且 Home Assistant 可以访问它。
- 在将设备添加到 Home Assistant 之前，请先按照 [WattWächter 文档](https://docs.wattwächter.de)设置您的设备。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "您的 WattWächter 设备的 IP 地址或主机名。"
API token:
  description: "用于身份验证的 API 令牌（可选，仅当设备上启用了基于令牌的身份验证时才需要）。"
{% endconfiguration_basic %}

## 支持的功能

WattWächter Plus 提供基于您的智能电表通过 SML/OBIS 协议上报数据的传感器。并非所有电表都会提供每个数值。集成中仅显示可用的传感器。

### 能源传感器

- **总用电量（kWh）**：自安装智能电表以来累计输入的电能。
- **总上网电量（kWh）**：累计输出的电能（回馈到电网）。
- **费率 1 / 2 用电量（kWh）**：每个费率的用电量（如果您的电表支持双费率）。
- **费率 1 / 2 上网电量（kWh）**：每个费率的上网电量。
- **绝对电能（kWh）**：不区分方向的总电能（如果您的电表有上报）。
- **无功电量 输入 / 输出（kvarh）**：无功电能总量（如果您的电表有上报）。
- **无功电能象限 I / II / III / IV（kvarh）**：每个象限的无功电能（适用于上报四个象限寄存器的电表）。

### 功率传感器

- **有功功率（W）**：当前消耗或回馈的功率。负值表示上网（回馈电网）。
- **有功功率 L1 / L2 / L3（W）**：每相的有功功率。设备会根据电表情况，为每相上报一个数值。它上报该相的净功率（负值表示上网）或仅上报其消耗部分。默认禁用。要启用它，请参阅[禁用或启用实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
- **上网功率 L1 / L2 / L3（W）**：每相的上网功率（适用于单独上报该数据的电表）。默认禁用。要启用它，请参阅[禁用或启用实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
- **消耗功率 / 上网功率（W）**：单独的输入和输出功率读数（适用于将其作为两个寄存器上报的电表）。
- **绝对功率（W）**：不区分方向的功率（适用于上报无符号数值的电表）。
- **无功功率 输入 / 输出（var）**：无功功率（如果您的电表有上报）。
- **视在功率 输入 / 输出（VA）**：视在功率（如果您的电表有上报）。
- **最大需量（kW）**：最大功率需量（如果您的电表有上报）。

### 电压和电流传感器

- **电压 L1 / L2 / L3（V）**：每相的电压。
- **电流 L1 / L2 / L3（A）**：每相的电流。

### 其他传感器

- **电网频率（Hz）**：当前电网频率。
- **功率因数 / 功率因数 L1 / L2 / L3**：功率因数（总功率因数及每相功率因数）。

### 附加电表数值

智能电表可以上报上述已知数值之外的其他数值。集成会为您的电表上报的每个附加 OBIS 代码创建一个传感器，并根据上报的单位推导传感器类型。电表的累计电能寄存器以及燃气表和水表的 m³ 寄存器会被记录为持续递增的总量。这些附加传感器默认禁用；请在设备页面中启用您需要的传感器。设备元数据寄存器（例如电表的序列号）不会创建传感器。

### 燃气和水传感器

WattWächter Gas 或 WattWächter Wasser 会为其介质创建以下传感器：

- **燃气用量（m³）**：燃气表读数。
- **燃气流量（m³/h）**：当前燃气流量。
- **燃气功率（kW）**：当前燃气功率，由设备根据燃气流量和其网页界面中设置的能量系数（热值 × 燃气修正系数）计算得出。
- **用水量（m³）**：水表读数。
- **水流量（m³/h）**：当前水流量。

当您在燃气和水之间切换设备时，集成会移除之前介质的传感器，并添加新介质的传感器。

### 诊断传感器

以下传感器以诊断实体类别创建，并且[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)：

- **Wi-Fi 信号（dBm）**：设备的无线信号强度。
- **Wi-Fi SSID**：设备所连接的无线网络名称。

### 固件更新

集成会添加一个更新实体，用于报告您的 WattWächter 设备上安装的固件版本以及是否有更新版本可用。当有更新可用时，您可以查看发行说明并直接从 Home Assistant 安装。设备会自行下载并应用固件。

## 数据更新

集成每 2 分钟（120 秒）在本地{% term polling "polling 轮询" %}一次您的 WattWächter 设备。每次轮询会获取电表数据、系统信息和固件更新状态。

## 动作

此集成不提供额外的动作。

## 示例

### 将您的能源数据添加到能源仪表盘

WattWächter 集成提供的能源传感器可用于能源仪表盘。要添加您的数据，请按照[能源仪表盘文档](/home-assistant/home-energy-management)中的步骤操作。

使用**总用电量**传感器表示电网用电量，使用**总上网电量**传感器表示回馈到电网的电能。对于 WattWächter Gas，请将**燃气用量**传感器添加为燃气消耗。对于 WattWächter Wasser，请将**用水量**传感器添加为用水消耗。

### 高功耗时收到通知

当您的功耗在设定时长内持续高于阈值时运行动作，例如发送通知：

{% my blueprint_import badge blueprint_url="https://www.home-assistant.io/blueprints/integrations/wattwaechter_high_power_alert.yaml" %}

{% details "Example YAML automation" %}
{% raw %}

```yaml
alias: "High power consumption alert"
description: "Notify when power consumption exceeds 4 kW for 5 minutes."
triggers:
  - trigger: numeric_state
    entity_id: sensor.<your_wattwaechter_device_name>_active_power
    above: 4000
    for:
      minutes: 5
actions:
  - action: notify.mobile_app_phone
    data:
      title: "High power consumption"
      message: >-
        WattWächter reports
        {{ states('sensor.wattwaechter_plus_active_power') }} W.
```

{% endraw %}
{% enddetails %}

请将阈值和 `notify` 目标替换为适合您设置的值。

## 已知限制

### 传感器可用性取决于您的智能电表

并非所有智能电表都提供相同的 OBIS 代码。例如，有些电表不上报每相电压或电流。集成只能显示您的电表提供的数据。

### 在燃气和水之间切换

之前介质的传感器会被移除，但其长期统计数据会保留。切换后，请将新介质的用量传感器添加到能源仪表盘。要删除已移除传感器的统计数据，请使用 {% my tools_statistics title="**Settings** > **Tools** > **Statistics**" %}。

### 修正或更换电表读数

**燃气用量**和**用水量**传感器会跟随设备上设置的电表读数：

- 当您修正读数时，差值会计入该小时的用量，包括向下修正的情况。这与设备上显示的用量一致。
- 当您更换电表并在设备上将其录入为新电表时，Home Assistant 会开始一个新的周期。新电表的完整读数会计入该小时的用量。

要调整受影响的小时，请使用 {% my tools_statistics title="**Settings** > **Tools** > **Statistics**" %}。

### 需要智能电表 PIN 解锁才能获得完整精度

大多数智能电表需要使用能源供应商提供的 PIN 解锁后才会提供详细的电表数据。没有 PIN 的情况下，许多电表只上报整数值（无小数位），并且可能不提供每相读数。请联系您的能源供应商索取 PIN，并在您的智能电表上输入以解锁扩展数据。

## 故障排除

### 设备未被自动发现

- 确保 WattWächter 设备与 Home Assistant 连接到同一网络。
- 确认设备已通电且可访问（尝试在浏览器中访问其网页界面）。
- 如果设备已通过 MQTT 设置，Home Assistant 不会将其提供用于发现，因为每个传感器都会重复存在。您仍然可以手动添加它。一旦您在 Home Assistant 中删除其 MQTT 设备，该设备会在下次发现时再次被提供，例如在重启 Home Assistant 之后。
- 您始终可以通过输入其 IP 地址手动添加设备。

### 身份验证失败

如果您在设备上设置了 API 令牌，请确保在设置过程中正确输入。

### 没有传感器数据

- 如果设备可访问但没有显示电表传感器，可能是您的智能电表未连接或尚未发送数据。请检查设备的网页界面，确认是否正在接收 SML 数据。
- 光学读取头必须与您电表的光学接口正确对准。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
