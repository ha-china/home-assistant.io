---
description: 将 ChirpStack LoRaWAN 应用连接到 Home Assistant。
ha_release: 2026.11
ha_domain: chirpstack
---

**ChirpStack** {% term integration %} 可将您的 [ChirpStack](https://www.chirpstack.io/) LoRaWAN 网络连接到 Home Assistant。选择一个租户及其应用，使其设备可供 [LoRaWAN](/home-assistant/integrations/lorawan/) 设备集成使用。

## 支持的设备

安装 LoRaWAN 设备集成，为其支持的型号添加传感器或控制项。

## 前提条件

- 一个正在运行的 ChirpStack v4 服务器，且设备已注册在某个应用中。
- Home Assistant 能够访问服务器的 gRPC API。如果使用反向代理，请将其配置为转发 gRPC 流量。
- 在 ChirpStack 中启用了设备事件保留。
- 一个 ChirpStack API 密钥，可访问该租户及其应用、设备和设备配置文件。
- 如果您的密钥仅限一个租户，则需要该租户的 UUID。在 ChirpStack 中打开该租户后，可从 URL 中找到它。

在 ChirpStack 的 **API keys** 页面创建 API 密钥，可在服务器级别或租户内部创建。只读密钥可以接收数据，但设备命令需要写入权限。

使用与 ChirpStack 全局设备目录中匹配型号相关联的设备配置文件，以便 Home Assistant 能够识别制造商和型号。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Endpoint:
  description: "ChirpStack 服务器地址，例如 `http://192.168.1.20:8080`。您可以粘贴 ChirpStack Web 界面中的 URL；Home Assistant 会保留协议、主机和端口。使用 `https://` 可通过受信任证书建立安全连接。"
API key:
  description: "在 ChirpStack 中创建的 API 密钥。"
Tenant:
  description: "从列表中选择一个租户。对于限定租户范围的密钥，请改为输入其 UUID。当密钥只能列出一个租户时，将跳过此步骤。"
Applications:
  description: "选择一个或多个应用。只有这些应用中的设备才可供 Home Assistant 使用。"
{% endconfiguration_basic %}

Home Assistant 会为所选应用发现设备集成。确认后即可添加支持的设备。要连接另一个租户，请再添加一个 ChirpStack 条目。

## 数据更新

设备读数通过 ChirpStack 的实时事件流到达。该集成每 30 秒检查一次新增和移除的设备。如果连接失败，Home Assistant 会自动重试。如果 ChirpStack 拒绝该 API 密钥，Home Assistant 会要求您重新进行身份验证。

## 已知限制

- 不支持 ChirpStack v3 和 gRPC-Web 端点。
- 设备的配置文件必须使用可识别的制造商和型号标识。
- Home Assistant 离线期间发送的测量值不会被恢复。

## 故障排查

{% details "无法连接" %}

### 现象：设置报告连接错误

#### 描述

Home Assistant 无法访问 ChirpStack gRPC API。

#### 解决方法

检查端点协议和端口、防火墙规则以及反向代理配置。代理必须同时转发 gRPC 流量和 Web 界面流量。

{% enddetails %}

{% details "API 密钥被拒绝" %}

### 现象：设置拒绝 API 密钥

#### 描述

该密钥无法访问所选租户或应用。

#### 解决方法

检查该密钥是否有权访问所选租户、应用、设备和设备配置文件。限定租户范围的密钥无法列出租户，因此被要求时请提供租户 UUID。

{% enddetails %}

{% details "没有设备或读数" %}

### 现象：设备缺失或传感器读数保持未知

#### 描述

Home Assistant 无法识别设备型号，或尚未收到读数。

#### 解决方法

检查应用中是否包含设备，以及其配置文件是否标识了某个受 Home Assistant 设备集成支持的型号。自定义载荷格式化器不提供制造商和型号标识。

如果设备出现但读数保持未知，请检查 ChirpStack 是否保留设备事件，以及 Home Assistant 和 ChirpStack 的时钟是否同步。读数会在上行链路到达时更新。

{% enddetails %}

## 移除集成

{% include integrations/remove_device_service.md %}

移除 ChirpStack 条目会将该租户与 Home Assistant 断开连接，并从相应的设备集成中移除其设备。它不会从 ChirpStack 中删除设备或应用。
