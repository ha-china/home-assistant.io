---
description: 将 Flexit 新风机组集成到 Home Assistant 的说明。
ha_release: 0.47
ha_domain: flexit
---

**Flexit** {% term integration %} 可将配备 CI66 Modbus 适配器的 [Flexit](https://www.flexit.no/en/) 新风机组连接到 Home Assistant。

## 前提条件

您的 Flexit 机组需要一个 [CI66 Modbus 适配器](https://www.flexit.com/en/products/111647/modbus-adapter-ci66-k2-c2-uni/)。根据适配器的连接方式，您需要以下方式之一：

- **串口（Modbus RTU）**：CI66 适配器通过 RS-485 接口连接。您可以使用连接到 Home Assistant 主机的 USB 转 RS485 转换器。或者，作为实验性选项，带有 RS-485 接口的 [ESPHome Serial Proxy](https://esphome.io/components/serial_proxy/) 可以将该连接作为网络串口暴露给 Home Assistant。
- **Modbus TCP**：CI66 适配器连接到您网络中的 Modbus TCP 网桥或网关。

{% include integrations/config_flow.md %}

设置集成时，系统会要求您在串口连接和网络连接之间进行选择。

{% configuration_basic %}
Serial port:
  description: "您的 Flexit CI66 Modbus 适配器所连接的串口。仅在串口连接时显示。"
Baud rate:
  description: "串口连接的波特率。默认为 `9600`。仅在串口连接时显示。"
Host:
  description: "您的 Flexit CI66 Modbus 网桥的主机名或 IP 地址。仅在网络连接时显示。"
Port:
  description: "您的 Flexit CI66 Modbus 网桥的端口。默认为 `502`。仅在网络连接时显示。"
Unit ID:
  description: "您的 Flexit 机组的 Modbus 单元 ID。请输入 `1` 到 `31` 之间的值。"
{% endconfiguration_basic %}

{% note %}
当连接设置兼容时，Home Assistant 可以在多个集成之间共享 Modbus 连接。如果另一个集成使用相同连接但不兼容的设置，设置将失败并出现连接错误。
{% endnote %}

## 从 YAML 配置迁移

如果您之前通过 {% term "configuration.yaml" %} 配置了此集成，则无法自动导入。Modbus 连接详细信息以前存放在单独的 `modbus:` 部分，而该部分无法从 `climate` 平台配置中访问。

1. 从您的 {% term "configuration.yaml" %} 文件中删除 `climate:` 下的 `flexit` 条目。
2. 在 Home Assistant UI 中重新设置集成，提供您的 Flexit 机组的 Modbus 连接详细信息和单元 ID。
3. 重启 Home Assistant。

{% my integrations title="**Settings** > **Devices & services**" %} 中的修复问题将引导您完成相同的步骤。

## 支持的功能

### Climate

该集成为 Flexit 机组添加一个 climate 实体。您可以设置目标温度并选择风扇模式（**Off**、**Low**、**Medium** 或 **High**）。当前的运行状态（如制热、制冷或空闲）将显示为该实体的 HVAC 动作。

### 二进制传感器

以下二进制传感器被归类为诊断实体：

- **滤网报警**：指示机组是否需要更换滤网。
- **电加热器已启用**：指示电加热器是否已启用。

### 传感器

以下传感器被归类为诊断实体：

- **空气滤网运行时间**：当前空气滤网已使用的小时数。
- **热交换器调节**：热交换器的当前调节级别。
- **电加热器调节**：电加热器的当前调节级别。
- **制冷调节**：制冷功能的当前调节级别。
- **室外空气温度**：从室外进入机组的空气温度。

## 数据更新

**Flexit** 集成每 30 秒{% term polling polls %}一次机组。

## 故障排除

如果设置失败并出现连接错误：

- 确保串口或主机和端口正确，并且可以从 Home Assistant 访问。
- 确保没有其他集成已在使用相同连接但设置了不同的参数。
- 确保单元 ID 与您的 CI66 适配器上配置的 Modbus 地址匹配。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
