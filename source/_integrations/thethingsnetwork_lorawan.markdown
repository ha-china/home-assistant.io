---
description: 将 The Things Network 和 The Things Stack 应用程序连接到 Home Assistant。
ha_release: 2026.11
ha_domain: thethingsnetwork_lorawan
---

**The Things Network** {% term integration %} 集成将 [The Things Network](https://www.thethingsnetwork.org/) 或您自己的 The Things Stack 服务器连接到 [LoRaWAN](/home-assistant/integrations/lorawan/)。单独的设备集成会将您的 LoRaWAN 传感器的读数转换为可在仪表盘和自动化中使用的实体（entity）。

对于基于存储的已解码载荷字段的传感器，请使用 [The Things Network (Cloud Storage)](/home-assistant/integrations/thethingsnetwork/)。

## 前提条件

- 在 The Things Network 或 The Things Stack 中拥有一个已注册设备的应用程序。
- 附近有一个网关，可将您设备的流量转发到该网络。
- 一个有权访问该应用程序的 API 密钥。

要创建应用程序 API 密钥：

1. 在 [The Things Network 控制台](https://console.thethingsnetwork.org/)或您服务器的控制台中打开您的应用程序。
2. 选择 **API keys** > **Add API key**。
3. 输入一个名称，例如 `Home Assistant`，并授予以下单独权限：
   - **View devices in application**（查看应用程序中的设备）。
   - **Read application traffic (uplink and downlink)**（读取应用程序流量（上行和下行））。
   - **Write downlink application traffic**（写入下行应用程序流量），如果您想通过兼容的设备集成发送命令。
4. 创建密钥并复制它。控制台只显示一次。

更多详情请参阅 [The Things Stack API 密钥说明](https://www.thethingsindustries.com/docs/integrations/adding-applications/#create-application-api-key)。应用程序 API 密钥仅能访问该应用程序。

请使用设备的目录条目注册设备，以便 Home Assistant 能够识别其品牌和型号。实体支持取决于相应的 LoRaWAN 设备集成。不需要载荷格式化器和存储集成（Storage Integration）。

{% include integrations/config_flow.md %}

选择您的区域，输入 API 密钥，并选择要连接的应用程序。Home Assistant 会在显示应用程序列表之前检查该密钥。

{% configuration_basic %}
Region:
  description: "在控制台 URL 中选择区域：**Europe (EU1)**、**North America (NAM1)** 或 **Australia (AU1)**。默认为 **Europe (EU1)**。对于其他 The Things Stack 部署，请选择 **Custom server**。"
API key:
  description: "上面创建的密钥。它需要对每个所选应用程序具有设备读取和流量读取权限。"
Application Server:
  description: "选择 **Custom server** 时显示。输入 API 服务器地址，包括协议和端口，例如 `https://thethings.example.com:8884`。标准区域选项会自动填写服务器地址。"
Identity Server:
  description: "选择 **Custom server** 时显示。如果它与 Application Server 不同，请输入其 API 服务器地址。留空则使用相同地址。"
Applications:
  description: "选择 API 密钥可访问的一个或多个应用程序。只有这些应用程序中的设备才会暴露给 Home Assistant。"
{% endconfiguration_basic %}

## 支持的功能

此集成本身不会创建实体。它提供与您应用程序的连接。当出现受支持的设备时，Home Assistant 会在 {% my integrations title="**Settings** > **Devices & services**" %} 的 **Discovered** 部分显示匹配的 LoRaWAN 设备集成。该设备集成会创建实体。

## 数据更新

设备读数通过实时事件流到达。设备列表的更改通过服务器事件和每 30 秒一次的检查来检测。如果连接中断，Home Assistant 会重新连接。

## 已知限制

- 不会从存储中获取历史读数。重启或重新连接后，请等待设备的下一次传输。
- 对于同一个 Identity Server，每个应用程序只能属于一个连接。
- 应用程序必须提供已解密的载荷。不支持配置为跳过载荷解密的应用程序。

## 故障排除

{% details "Cannot connect to The Things Stack" %}

### 症状：无法连接到 The Things Stack

#### 描述

API 服务器地址和端口可能与 Web 控制台地址不同。

#### 解决方法

检查所选区域是否与您的应用程序匹配，以及 Home Assistant 是否可以访问该服务器。The Things Network 使用端口 `8884`。对于自定义部署，请与您的服务器管理员确认 API 服务器地址和端口。

{% enddetails %}

{% details "API key rejected or no applications available" %}

### 症状：API 密钥被拒绝或没有可用的应用程序

#### 描述

API 密钥受其权限和范围限制。应用程序密钥仅暴露其自己的应用程序。

#### 解决方法

检查密钥是否未过期或未被撤销，并且具有[前提条件](#prerequisites)中列出的权限。如果 Home Assistant 要求您重新进行身份验证，请输入一个可访问相同应用程序的替换密钥。

{% enddetails %}

{% details "A device has no entities or readings" %}

### 症状：设备没有实体或读数

#### 描述

实体需要兼容的设备集成和新的上行数据。不会重放存储的读数。

#### 解决方法

检查设备是否属于所选应用程序、是否具有 DevEUI，以及是否使用正确的目录品牌和型号。发现时添加兼容的 LoRaWAN 设备集成。

在服务器控制台中检查设备的实时数据。如果那里没有出现上行数据，请检查设备的网络设置和网关覆盖范围。如果出现了上行数据，请在 Home Assistant 保持连接的情况下等待新的传输。

{% enddetails %}

## 移除集成

{% include integrations/remove_device_service.md %}

移除连接会停止来自其应用程序的更新。您的应用程序、网关和设备仍保留在服务器上的注册状态。如果 API 密钥不再使用，您可以在服务器控制台中将其删除。
