---
description: 介绍如何通过 RS-232 串口将 Marantz 功放集成到 Home Assistant 中。
ha_release: 2026.11
ha_domain: marantz_rs232
---

**Marantz RS-232** {% term integration %} 让您可以通过 RS-232 串口控制 [Marantz](https://www.marantz.com/) 功放。它提供本地控制，并通过串口连接接收功放的状态变化。

借助它，您可以将功放加入电影之夜场景（该场景会选择电视输入源并设置聆听音量）、独立于主聆听区域控制附加区域，或在就寝时让某个区域进入待机状态，避免整夜开机。

## 支持的设备

该集成支持使用 2007 Marantz RS-232 协议的 Marantz 功放。

### 已测试的型号

该集成已在以下型号上测试通过：

- Marantz SR7002
- Marantz SR6004

其他使用 2007 Marantz 协议的功放也可能正常工作，但尚未经过测试。

## 前提条件

{% include integrations/serial_connected.md %}

- 一台带有 RS-232 端口且使用 2007 Marantz 协议的 Marantz 功放。
- 在初始设置时请打开功放电源。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Port:
    description: "连接到功放的串口。选择本地串口或 ESPHome Serial Proxy。"
{% endconfiguration_basic %}

设置完成后没有其他配置选项。

## 支持的功能

Home Assistant 会为每个受支持的区域添加一个媒体播放器 {% term entity %}，让您可以独立控制各个区域。主区域始终会被添加。如果功放在 Home Assistant 连接时报告了附加的 **Multi-room A** 区域，Home Assistant 会为该区域添加一个名为 **Multi-room** 的独立媒体播放器。

每个区域的媒体播放器支持：

- 打开和关闭该区域。
- 设置音量以及增大或减小音量。对于 **Multi-room** 媒体播放器，音量控制调节的是功放的多房间输出音量，而不是主区域音量。
- 静音和取消静音。
- 选择输入源。

## 数据更新

该集成在连接时会启用自动状态反馈。使用功放遥控器或前面板所做的更改会通过串口连接推送到 Home Assistant，无需定期 {% term polling %}。

## 已知限制

- 输入源列表包含 2007 协议定义的所有源。某些输入源在您的功放上可能不可用，其名称也可能有所不同。
- 不支持调谐器预设、环绕声模式选择以及其他高级功放设置。
- 在功放的最低音量设置下，Home Assistant 可能无法显示数字音量级别。

## 故障排除

### 无法设置设备

#### 症状："Failed to connect"

设置表单显示 "Failed to connect"。

#### 描述

Home Assistant 无法通过所选串口与功放通信。

#### 解决方法

1. 确认功放使用 2007 Marantz 协议并且已通电。
2. 检查是否选择了正确的串口，并确保没有其他软件正在使用该串口。
3. 检查 RS-232 线缆和适配器的连接。
4. 如果您使用 ESPHome Serial Proxy，请检查其与 Home Assistant 和功放的连接。

### 功放变为不可用

如果串口连接丢失，实体会变为不可用，Home Assistant 会尝试重新连接。请检查线缆、适配器以及（如果使用的话）ESPHome Serial Proxy 的连接。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
