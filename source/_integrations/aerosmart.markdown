---
title: aerosmart
description: 有关如何将 aerosmart 通风与热泵系统集成到 Home Assistant 的说明。
ha_release: 2026.11
ha_categories:
  - climate.fans_ventilation
  - climate.heat_pumps_air_conditioning
ha_iot_class: Local Polling
ha_config_flow: true
ha_codeowners:
  - '@kayloehmann'
ha_domain: aerosmart
ha_platforms:
  - binary_sensor
  - number
  - select
  - sensor
ha_integration_type: device
ha_quality_scale: bronze
---

**aerosmart** {% term integration %} 可让您监视和控制一套 aerosmart 通风与热泵组合安装。Home Assistant 通过 Modbus TCP 网关或直接连接的串行 Modbus RTU 端口在本地连接，无需云服务。

该集成将通风控制器和热泵控制器表示为一个设备。它提供运行值、过滤器信息和控制器状态。

## 支持的设备

该集成支持这样的 aerosmart 安装：它通过一个 Modbus 连接（TCP 或串行 RTU）将预期的寄存器映射暴露为两个 Modbus 单元：

- 通风控制器，通常位于单元地址 `1`。
- 热泵和热水控制器，通常位于单元地址 `2`。

由于没有可用的制造商官方寄存器规范，寄存器映射源自一台实际安装设备。其他安装可能使用不同的地址或返回不同的值。

## 前提条件

- 对于网络设置，通过一个将控制器的串行 Modbus 通信转换为 Modbus TCP 的网关连接控制器，并确保 Home Assistant 可以访问其主机和端口。
- 对于串行设置，将 aerosmart Modbus 总线连接到 Home Assistant 可用的串行端口。
- 查找每个控制器的 Modbus 单元地址。通风的默认地址是 `1`，热泵的默认地址是 `2`。

{% include integrations/config_flow.md %}

{% configuration_basic %}
连接类型:
  description: "选择 **网络** 以使用 Modbus TCP 网关，或选择 **串行端口** 以使用 Modbus RTU。"
主机:
  description: "Modbus TCP 网关的主机名或 IP 地址。例如，`192.168.1.100`。"
端口:
  description: "Modbus 网关的 TCP 端口。默认值为 `502`。"
串行端口:
  description: "连接到 aerosmart Modbus 总线的串行端口。"
波特率:
  description: "串行 Modbus RTU 连接的速度。默认值为 `9600`。"
通风单元:
  description: "通风控制器的 Modbus 单元地址。默认值为 `1`。"
热泵单元:
  description: "热泵和热水控制器的 Modbus 单元地址。默认值为 `2`。"
{% endconfiguration_basic %}

## 支持的功能

该集成提供针对整套安装的控制项和传感器实体。

### 控制项

您可以从 aerosmart 设备页面、仪表盘、脚本和自动化中控制以下设置：

- 室温设定点，范围为 14 至 26 °C。
- 生活热水温度设定点，范围为 20 至 55 °C。
- 通风模式：手动档位 0、1、2 或 3；自动；或派对。

每次更改后，Home Assistant 会从控制器读回该值。如果控制器未确认所请求的值，Home Assistant 会报告错误，并且不会将该更改显示为已接受。

### 传感器

传感器报告的信息包括：

- 送风、排风、室外、房间、热泵和热水温度。
- 送风和排风风扇速度以及风量值。
- 热泵状态、压力输入以及当前状态的剩余时间。
- 过滤器运行小时数、使用寿命和体积值。
- 运行小时计数器和控制器信息。

### 二进制传感器

二进制传感器报告的状态包括：

- 热泵高压和低压故障。
- 温度传感器、风扇、电加热器和热水系统故障。
- 过滤器更换信号和汇总的控制器故障。
- 空间供暖、热水和电加热器的公用事业公司锁定。
- 供暖、热水、除霜、风扇和夏季旁通请求。
- 已安装的功能，包括过滤器、制冷、传感器和电加热器。

故障、请求、触点和锁定状态默认启用，并可在自动化中用作触发器或条件。静态的已安装功能实体默认禁用。如果您需要在仪表盘或自动化中使用其中任何实体，可以在 aerosmart 设备页面启用它们。

## aerosmart 自动化示例

在自动化中使用 aerosmart 传感器和二进制传感器，以便对安装中的变化做出反应。在 {% my automations title="**Settings** > **Automations & scenes**" %} 中创建自动化，并使用下面的触发器和动作。

{% include docs/paste_yaml_tip.md %}

### 自动化：当 CO2 水平过高时通知

当测得的二氧化碳水平升至 1000 ppm 以上时，此自动化会发送通知。

- **触发器**：数值状态跨越阈值
  - **实体**：Aerosmart CO2（`sensor.aerosmart_co2`）
  - **高于**：`1000`
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）
  - **消息**：`The aerosmart CO2 level is above 1000 ppm`.

{% details "YAML example for a high CO2 notification" %}

请将实体 ID 替换为您 aerosmart 安装和通知设备中的实体 ID。

{% example %}
automation: |
  alias: "Notify when aerosmart CO2 is high"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.aerosmart_co2
      above: 1000
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The aerosmart CO2 level is above 1000 ppm."
{% endexample %}

{% enddetails %}

## 数据更新

该集成每 60 秒 {% term polling polls %} 一次运行值和控制器时钟。它每 10 分钟轮询一次过滤器计数器和其它变化缓慢的值。

对两个单元的请求会串行执行，因为某些串口转 Modbus TCP 网关需要在请求之间留出静默时间。如果一个子系统没有响应，只有它的实体会变为不可用。已响应子系统的值仍保持可用。

在设置过程中，集成会等待来自两个控制器单元的首次更新。因此，较慢的网关可能使设置延迟超过 30 秒。如果初始更新失败，Home Assistant 会重试设置。设置完成后，集成会按常规间隔轮询值。

## 已知限制

- 寄存器映射源自一台实际安装设备，而不是制造商的官方规范。实体名称和单位可能不匹配每一套 aerosmart 安装。
- 该集成会为整个安装创建一个 Home Assistant 设备，即使通风控制器和热泵控制器使用不同的 Modbus 单元。
- 当其他 Modbus 客户端共享同一网关或串行总线时，它们可能会干扰通信。
- 每个值都单独读取，因为参考控制器会拒绝较大的组合寄存器读取。因此，通过较慢的网关完成一次完整更新可能需要超过 30 秒。

## 故障排除

{% details "The integration can't connect during setup" %}

### 症状：设置报告连接失败

在您提交连接和单元详细信息后，设置表单报告 Home Assistant 无法连接。

#### 解决方法

1. 对于网络设置，确认网关已通电且可从 Home Assistant 访问，然后检查其主机和 TCP 端口。
2. 对于串行设置，确认所选的串行端口和波特率与 Modbus 总线匹配。
3. 检查两个控制器的单元地址。
4. 如果有其他 Modbus 客户端共享同一网关或串行总线，请暂时停止它。

{% enddetails %}

{% details "Entities become unavailable intermittently" %}

### 症状：部分或全部实体变为不可用

较慢的网关、繁忙的串行线路或其他客户端可能导致轮询周期超时。一个子系统中的故障只会影响该子系统中的实体。

#### 解决方法

1. 检查 {% my logs title="**Settings** > **System** > **Logs**" %} 中是否有 Modbus 超时或响应不匹配。
2. 确保没有外部客户端过于频繁地轮询同一网关。
3. 确认网关能够隔离不同的 TCP 客户端，或者仅使用 Home Assistant 作为客户端。
4. 等待下一个轮询周期。该集成会自动重新连接并重试。

{% enddetails %}

{% details "A specific entity shows an unexpected value" %}

### 症状：某个值与安装不匹配

寄存器映射可能与参考安装所使用的映射不同。

#### 解决方法

1. 从 aerosmart 设备页面下载诊断信息。
2. 将原始值与 aerosmart 控制器显示的值进行比较。
3. 在向集成所有者报告不匹配时，请包含受影响的实体和诊断信息。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

当集成被卸载时，Home Assistant 会释放其对共享 Modbus 连接的使用。
