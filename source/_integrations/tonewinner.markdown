---
description: 有关如何将 Tonewinner 处理器和接收器集成到 Home Assistant 的说明。
ha_domain: tonewinner
ha_release: '2026.9'
---

**Tonewinner** {% term integration %} 集成允许您通过 RS-232 串口连接，从 Home Assistant 控制 [Tonewinner](https://en.tonewinner.com/) 的 AV 处理器、接收器和功放。

## 支持的设备

该集成已知可与 AT-500 配合使用，但也应适用于其他 Tonewinner 设备。

## 前提条件

{% include integrations/serial_connected.md %}

- 一台带有 RS-232 串口的 Tonewinner 处理器或接收器。
- 接收器以 9600 波特率通信。如果您使用串口代理，请将其 UART 配置为 9600 波特率。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Port:
  description: >-
    接收器所连接的串口，例如 `/dev/ttyUSB0`。
    列表中显示的是 Home Assistant 检测到的串口，包括
    USB 转串口适配器和基于 ESPHome 的串口代理。如果您的端口
    不在列表中，您可以手动输入其路径。
{% endconfiguration_basic %}

## 更改串口

若要稍后将接收器连接到其他串口，请在集成页面上选择 **重新配置**，然后选择新的端口。

## 支持的功能

### 媒体播放器控制

您可以使用 Home Assistant 来：

- 打开和关闭接收器。
- 控制音量（设置、增大和减小）以及静音。
- 选择输入源。
- 选择声音模式（例如 Direct、Pure、Stereo 或 All Stereo）。

## 已知限制

- 至少对于 AT-500 而言，设备在启动后的几秒钟内可能无法接受命令，并可能报告错误信息。启动过程完成后，状态应当会恢复正常。
- 在设置集成之前，设备需要已连接到串口，但设备可以处于开机或待机状态。在设置过程中，设备将被打开以读取其型号名称，如果之前处于待机状态，之后会恢复为待机状态。

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

{% include integrations/remove_device_service.md %}
