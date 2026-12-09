---
description: 如何将 Watergate 与 Home Assistant 集成的说明。
ha_release: '2025.1'
ha_domain: watergate
---

**Watergate** {% term integration %} 集成（integration）将您的 Watergate 设备（目前为 Sonic Wi-Fi）与您的 Home Assistant 连接起来。
通过此集成，您可以：

- 控制您的阀门
- 监控实时遥测数据（水流、水压、水温）
- 监控用水量
- 当 Sonic 因检测到潜在漏水而关闭阀门时接收信息
- 开启或关闭自动漏水关闭功能

## 前提条件

- 您需要拥有一台 Sonic 设备。
- 必须在 Watergate 应用程序中启用本地 API 功能。

## 支持的设备

以下设备已知受此集成支持：

- Watergate Sonic Wi-Fi

## 不支持的设备

以下设备不受此集成支持：

- Watergate Sonic Pro

## 支持的功能

### 实体

Watergate 集成提供以下实体。

#### 二进制传感器（Binary sensors）

- **Water flowing**
  - **描述**：当前是否有水流经该设备。
  - **备注**：该状态在设备被轮询时更新（参见[数据更新](#data-updates)），因此可能比实际状态滞后最多 2 分钟。如需实时流量信息，请使用 **Water flow rate** 传感器。

- **MQTT connected**
  - **描述**：设备是否已连接到其 MQTT 代理。
  - **备注**：这是一个诊断实体，[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

- **Wi-Fi connected**
  - **描述**：设备是否已连接到 Wi-Fi。
  - **备注**：这是一个诊断实体，默认处于禁用状态。

- **External power**
  - **描述**：设备是否由外部（市电）电源供电。当设备同时使用电池运行时，该状态保持开启。
  - **备注**：这是一个诊断实体。一旦设备报告其电源发生变化，该状态就会更新。

#### 传感器（Sensors）


- **Water meter volume**
  - **描述**：在 Sonic 设备的整个使用寿命期间，以正常流动方向流经该设备的水量。
  - **备注**：可在能源仪表盘中使用。

- **Water meter duration**
  - **描述**：在 Sonic 设备的整个使用寿命期间，水以正常流动方向流经该设备的时间。

- **Water meter negative volume**
  - **描述**：在 Sonic 设备的整个使用寿命期间，以反向流动方向流经该设备的水量。
  - **备注**：在正常运行的安装中，反向流动并不常见，因此该值上升可能表明存在回流问题。需要支持报告方向性读数的 Sonic 固件版本。

- **Water meter negative duration**
  - **描述**：在 Sonic 设备的整个使用寿命期间，水以反向流动方向流经该设备的时间。
  - **备注**：需要支持报告方向性读数的 Sonic 固件版本。

- **Water flow rate**
  - **描述**：当前流经设备的水流速率。
  - **备注**：可用于监控实时用水情况。

- **Water pressure**
  - **描述**：系统中的当前水压。
  - **备注**：可用于检测供水系统中的潜在问题。

- **Water temperature**
  - **描述**：当前的水温。
  - **备注**：可用于监控并确保水温安全。

- **Battery voltage**
  - **描述**：设备电池的电压。
  - **备注**：这是一个诊断实体。仅在设备装有电池时可用，对于仅由外部电源供电的设备不可用。

#### 阀门（Valves）

- **Water valve state**
  - **描述**：水阀的当前状态（打开/关闭）。
  - **备注**：当阀门状态发生变化时会自动更新。
  
#### 开关（Switches）

- **Auto shut-off**
  - **描述**：开启或关闭自动漏水关闭功能。启用后，如果 Sonic 检测到潜在漏水，会自动关闭阀门。
  - **备注**：这是一个配置开关。禁用后，Sonic 在检测到漏水时不再自动关闭阀门。漏水检测和监控不受影响。

#### 数字（Numbers）

- **Auto shut-off volume threshold**
  - **描述**：触发自动关闭的水量阈值（以升为单位）。
  - **备注**：这是一个配置实体。在 **Auto shut-off** 开关关闭时不起作用。

- **Auto shut-off duration threshold**
  - **描述**：触发自动关闭的持续水流时间阈值（以分钟为单位）。
  - **备注**：这是一个配置实体。在 **Auto shut-off** 开关关闭时不起作用。

#### 按钮（Buttons）

- **Reboot**
  - **描述**：重启 Sonic 设备。
  - **备注**：这是一个配置实体。设备在重启期间无法访问，因此实体可能会短暂变为不可用状态，并在设备恢复在线后自行恢复。该按钮不会自动重试重启。

#### 事件（Events）

- **Auto Shut-Off**
  - **描述**：当阀门因检测到漏水而自动关闭时触发的事件。
  - **事件类型**：`volume_threshold` 或 `duration_threshold`
  - **事件数据**：
    - `volume`：触发关闭的水量
    - `duration`：触发关闭的漏水持续时间
  - **备注**：历史事件不会在 Home Assistant 重启后保留。

## 数据更新

Watergate 集成每 2 分钟从 Sonic 设备获取一次数据。
借助 webhook 选项，当有水流时，Sonic 会每秒将实时遥测数据直接发送到 Home Assistant。

## 已知限制

该集成不提供控制设备蜂鸣器或更改设备 Wi-Fi 配置的功能。

Sonic 固件 2.11 及更早版本不会分别报告两个流动方向。在此类设备上，**Water meter negative volume** 和 **Water meter negative duration** 实体保持不可用状态，而 **Water meter volume** 和 **Water meter duration** 报告的是正常方向与反向读数之间的差值，而非仅正常方向的读数。

{% include integrations/config_flow.md %}

{% configuration_basic %}
IP address:
    description: "您的 Sonic 设备的 IP 地址。"
{% endconfiguration_basic %}

## 重新配置

如果您的 Sonic 设备的 IP 地址发生变化，您无需移除并重新添加集成即可更新它：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 **Watergate**。
3. 在该条目旁边，选择 **菜单** {% icon "mdi:dots-vertical" %}，然后选择 **重新配置**。
4. 输入新的 IP 地址并选择 **提交**。

新地址必须属于最初设置的那台 Sonic 设备。如果它属于其他设备，重新配置将停止，并显示消息“此地址上的设备不是最初配置的设备。”要添加其他 Sonic 设备，请改为[设置新的集成条目](#configuration)。

## 示例

### 在能源仪表盘中监控用水量

水表体积实体可以添加到能源仪表盘中，让您能够监控用水量。

### 自动化创意

- 当家中无人时关闭水源。
- 当有人到家时打开水源。
- 当水温过高时发送通知。
- 当水温过低时发送通知。
- 当水流持续时间过长时发送通知。

## 故障排除

### 能源仪表盘显示用水量出现一次性激增

#### 症状：更新 Home Assistant 或 Sonic 固件后，用水量出现一次性的大幅增加

#### 描述

自 Home Assistant 2026.11 起，**Water meter volume** 和 **Water meter duration** 仅报告以正常方向流动的水。在此之前，它们报告的是正常读数减去反向读数。如果您的 Sonic 设备曾记录过反向流动，这两个数值会一次性上升该数量，而 Home Assistant 会将这一上升计为用水量。

#### 解决方法

要消除该激增，请针对激增发生的那一小时[调整统计信息](/home-assistant/docs/tools/dev-tools/#adjusting-a-statistic)中的 **Water meter volume**。

### 水表反向实体不可用

#### 症状：**Water meter negative volume** 和 **Water meter negative duration** 实体不可用

#### 描述

这些实体需要高于 2.11 的 Sonic 固件。连接到 Watergate 云端的 Sonic 由 Watergate 保持更新，因此它已经拥有此固件。曾处于离线状态的 Sonic 可能仍在运行较旧的版本。

#### 解决方法

1. 将 Sonic 连接到您的网络。设备会在 24 小时内自行更新。
2. 更新完成后，重新加载集成：前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **Watergate**，选择该条目旁边的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **重新加载**。重启 Home Assistant 也可以。
3. 如果您的 Sonic 曾记录过反向流动，**Water meter volume** 和 **Water meter duration** 会在重新加载后一次性上升。要消除该激增，请参阅[能源仪表盘显示用水量出现一次性激增](#the-energy-dashboard-shows-a-one-time-spike-in-water-use)。

## 移除集成

此集成遵循标准的集成移除流程，无需执行任何额外步骤。

{% include integrations/remove_device_service.md %}
