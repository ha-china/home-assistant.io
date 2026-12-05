---
description: 在 Home Assistant 中设置 Harbor Sleep 婴儿监视器的说明。
ha_release: 2026.8
ha_domain: harbor
---

**Harbor Sleep** {% term integration %} 集成（integration）让您可以在 Home Assistant 中监控 [Harbor Sleep](https://harbor.co/) 婴儿监视器。

如需了解设置流程的完整演示，请观看下方视频。

<lite-youtube videoid="2HrpScE2vLw" videotitle="Harbor Home Assistant Setup"></lite-youtube>

## 支持的设备

支持以下设备：

- Harbor Sleep 婴儿监视器

## 前提条件

在设置集成之前，请确保您已具备：

- 已在 Harbor 应用中设置好的 Harbor Sleep 婴儿监视器
- 印在 Harbor 摄像头上的 10 位序列号
- 来自 Harbor 应用的客户端证书
- 与客户端证书匹配的私钥
- Harbor 设备在您网络中的本地 IP 地址

### 获取客户端证书和私钥

要从 Harbor 应用获取客户端证书和私钥：

1. 打开应用。
2. 前往 **Live**。
3. 打开 **Camera Settings**。
4. 一直向下滚动，直到找到 **Advanced Settings**。
5. 选择 **Request Client Certs**。
6. 将证书保存在您在集成设置过程中可以访问的位置。集成设置完成后请将其删除。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Serial number:
  description: "印在 Harbor 设备上的 10 位序列号。"
Client certificate:
  description: "来自 Harbor 应用的客户端证书。请粘贴完整的 PEM 证书，包括 `-----BEGIN CERTIFICATE-----` 和 `-----END CERTIFICATE-----` 行。"
Private key:
  description: "来自 Harbor 应用的私钥。请粘贴完整的 PEM 私钥，包括 `-----BEGIN PRIVATE KEY-----` 和 `-----END PRIVATE KEY-----` 行。"
IP address:
  description: "Harbor 设备的本地 IP 地址。"
{% endconfiguration_basic %}

## 支持的功能

Harbor Sleep 集成为已连接的 Harbor 设备提供选择（select）、传感器（sensor）和开关（switch）实体。

### 选择实体

- **夜间模式**：将摄像头的夜间模式设置为 **Auto**、**On** 或 **Off**。

### 传感器

- **观看者**：当前活跃观看者的数量。
- **温度**：Harbor 设备报告的温度。
- **比特率**：当前视频流的比特率。
- **Wi-Fi 强度**：Harbor 设备报告的 Wi-Fi 信号强度。
- **视频流质量**：当前视频流的质量。可能的值为 **Excellent**、**Good**、**Fair**、**Poor** 和 **Unknown**。

### 开关

- **摄像头**：开启或关闭摄像头视频流。
- **翻转图像**：将摄像头图像旋转 180 度，或恢复为正向。
- **时钟叠加**：显示或隐藏烧录在视频中的时钟叠加层。

## 数据更新

Harbor Sleep 集成使用本地推送。Home Assistant 与 Harbor 设备保持本地连接，并在设备发送新数据时更新实体。

## 动作

此集成不提供额外的动作。

## 已知限制

该集成不提供摄像头实体。要获取摄像头视频流，您必须在 `go2rtc`、`frigate` 或类似平台上设置 WHIP 端点，然后添加一个连接到接收该 WHIP 端点的服务器的摄像头实体。更多信息请参阅 [Harbor Python README](https://github.com/Harbor-Systems/harbor-python#whip-endpoint)。

## 故障排除

### 无法连接

如果 Home Assistant 在设置过程中无法连接到 Harbor 设备，请尝试以下步骤：

1. 确保 Harbor 设备已通电。
2. 确保 Harbor 设备和 Home Assistant 处于同一本地网络。
3. 确保序列号恰好为 10 位数字。
4. 确保客户端证书和私钥已完整复制。
5. 确保您输入的本地 IP 地址属于 Harbor 设备，并且可以从 Home Assistant 访问。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
