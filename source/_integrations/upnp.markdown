---
description: 适用于 Home Assistant 的 Internet Gateway Device (IGD) 协议。
ha_release: 0.18
ha_domain: upnp
---

**UPnP/IGD** {% term integration %} 集成让您可以从路由器收集网络统计数据，例如流入/流出的字节数和数据包数、运行时间、WAN IP 地址以及 WAN 连接状态。这些信息由 [UPnP](https://en.wikipedia.org/wiki/Universal_Plug_and_Play)/[Internet Gateway Device (IGD) Protocol](https://en.wikipedia.org/wiki/Internet_Gateway_Device_Protocol) 提供（前提是您的路由器已启用该功能）。

目前 Home Assistant 支持以下设备类型：

- **二进制传感器（Binary Sensor）** - 检测路由器是否连接到 WAN。
- **传感器（Sensor）** - 允许您从路由器获取网络统计数据，例如流入/流出的字节数和数据包数、运行时间、状态和 IP。运行时间传感器只有在路由器支持时才会显示。

要使此 {% term integration %} 正常工作，需要在路由器上启用 UPnP 或 NAT-PMP。

{% include integrations/config_flow.md %}

## 强制轮询数据

某些 UPnP/IGD 设备的 UPnP 实现有缺陷，会提供无效数据或根本不提供数据。我们提供了一个配置选项，可以回退为对所有传感器数据进行轮询。当您发现某些本应正常工作的传感器未正常工作时，请尝试此选项。

## 故障排除

### 流量计数器未正确处理翻转

路由器会持续记录通过它们的数据总量。该总量存储在一个具有最大值的计数器中。一旦总量达到该最大值，计数器就会归零并重新开始计数。这种重置称为_翻转（rollover）_。**下载速度**、**上传速度**、**数据包下载速度**和**数据包上传速度**传感器会对此进行校正，以便在计数器翻转时速度仍保持准确。

有些路由器不能正确报告这些计数器，校正可能会出错，导致突然出现较大的峰值。如果您看到这些峰值，请切换到跳过校正的对应传感器，它们在检测到翻转时会报告 `unavailable`：

- **下载速度（无翻转处理）**
- **上传速度（无翻转处理）**
- **数据包下载速度（无翻转处理）**
- **数据包上传速度（无翻转处理）**

这些传感器[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。您可以在集成的设备页面中启用它们，并可选择禁用原始的速度传感器。

### 调试集成

如果您在使用此 {% term integration %} 时遇到问题，可以在日志中添加调试输出。

```yaml
logger:
  default: info
  logs:
    homeassistant.components.upnp: debug
    async_upnp_client: debug
    async_upnp_client.traffic: error
```

在创建 issue 时，请附上（相关的）日志。任何敏感信息（如 IP 地址）都可以进行模糊处理。
