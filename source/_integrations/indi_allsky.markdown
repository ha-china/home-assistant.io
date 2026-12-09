---
description: 有关如何将 INDI Allsky 集成到 Home Assistant 的说明。
ha_release: '2026.10'
ha_domain: indi_allsky
---

**INDI Allsky** {% term integration %}会将 Home Assistant 与你的 [INDI Allsky](https://github.com/aaronwmorris/indi-allsky) 摄像头服务器连接起来。INDI Allsky 是一套全天候摄像头系统，专为天文摄影、夜空拍摄、云量监测和大气监测而设计。

## 前提条件

你的 INDI Allsky 服务器必须正在运行并连接到你的本地网络。在大多数情况下，Home Assistant 会使用 Zeroconf/mDNS 自动发现你的服务器。

如果你的服务器未被自动发现，你需要提供 INDI Allsky Web 服务器实例的连接详细信息，包括主机名或 IP 地址以及端口号（默认启用 SSL 时使用端口 `443`）。

如果你的实例需要登录，你还需要一个 INDI Allsky 用户账户的用户名和密码。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "你的 INDI Allsky Web 服务器的主机名或 IP 地址（例如 `allsky.local` 或 `192.168.1.100`）。"
Port:
  description: "INDI Allsky 的 Web 服务器端口号（默认：`443`）。"
Username:
  description: "你的 INDI Allsky 用户账户的用户名。如果你的 INDI Allsky 实例需要登录才能查看页面，例如启用了 `INDI_ALLSKY_AUTH_ALL_VIEWS`，则此项为必填项。请同时输入用户名和密码，或将两者都留空。"
Password:
  description: "你的 INDI Allsky 用户账户的密码。如果你的 INDI Allsky 实例需要登录，则此项为必填项。"
SSL:
  description: "是否使用 HTTPS/SSL 连接（默认：`true`）。"
Verify SSL:
  description: "是否验证 INDI Allsky Web 服务器的 SSL 证书（默认：`true`）。"
{% endconfiguration_basic %}

如果你在 INDI Allsky 中更改了密码，或在设置集成后开启了登录功能，Home Assistant 会要求你输入用户名和密码。

## 重新配置集成

要在初始设置后更新连接详细信息（主机、端口、凭据或 SSL 设置）：

1. 前往 {% my integrations title="**设置** > **设备与服务**" %}。
2. 在 **INDI Allsky** 集成条目上，选择 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **重新配置**。
3. 根据需要更新连接设置，然后选择 **提交**。

## 支持的功能

**INDI Allsky** {% term integration %}提供以下实体：

### 二元传感器

- **夜间**：指示最新一次拍摄是否发生在夜间。

### 摄像头

- **最新拍摄**：提供来自你的 INDI Allsky 服务器的最新图像。

### 图像

- **最新 keogram**：显示最近生成的全天图像合成图（keogram）。
- **最新星轨**：显示最近生成的星轨图像合成图。

### 传感器

- **摄像头传感器温度**：摄像头传感器温度（单位为 °C）。
- **摄像头 SQM**：根据摄像头曝光计算出的天空质量计（SQM）星等值。
- **摄像头 SQM ADU**：摄像头 SQM 原始模拟数字单位（ADU）计数。
- **设备 SQM**：来自专用硬件 SQM 设备的天空质量计星等读数。
- **除露加热器占空比**：除露加热器功率输出水平（单位为 %）。
- **露点**：计算得出的空气露点温度（单位为 °C）。
- **曝光时间**：最新一次拍摄的曝光时长（单位为秒）。
- **风扇占空比**：散热风扇输出水平（单位为 %）。
- **霜点**：计算得出的空气霜点温度（单位为 °C）。
- **热指数**：计算得出的热指数温度（单位为 °C）。
- **天空质量**：天空质量计（SQM）读数。
- **恒星**：最新图像中检测到的恒星数量。
- **风向**：测得的风向（单位为度）。

- **像素合并模式**（默认禁用）：拍摄时使用的像素合并模式。
- **摄像头 ID**（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）：摄像头的标识符。
- **CPU 温度**（默认禁用）：服务器主机的 CPU 温度（单位为 °C）。
- **曝光创建时间**（默认禁用）：创建曝光时的时间戳。
- **文件名**（默认禁用）：最新拍摄图像的文件名。
- **增益**（默认禁用）：摄像头增益设置。

### 动态硬件传感器

连接到你的 INDI Allsky 实例的其他硬件传感器（例如环境温度、相对湿度、气压、电压、电流、功率或照度传感器）会自动被发现，并使用适当的测量单位和设备类别动态创建。

## 媒体源

该集成会将你的 INDI Allsky 摄像头添加到[媒体浏览器](/home-assistant/integrations/media_source/)中，以便你可以在 Home Assistant 中查看其图像并播放其延时视频。要打开它，请在侧边栏中选择 **媒体**，选择 **INDI Allsky**，然后选择你的 INDI Allsky 实例。

媒体按三个文件夹组织：

- **最新媒体**：最新的快照、keogram、星轨和延时视频。
- **延时与生成的媒体**：白天和夜晚的延时视频及其 keogram 和星轨，按年份和月份组织。
- **拍摄图像历史记录**：你的摄像头拍摄的各个图像，按年、月、日、小时组织。

## 数据更新

每当 Home Assistant 请求时，摄像头实体会按需从 INDI Allsky 服务器获取最新图像。传感器数据通过持久的本地 WebSocket 连接实时推送。

## 故障排查

### 设置期间无法连接

如果在设置期间看到“无法连接”错误，请验证以下事项：

1. INDI Allsky 服务器已开机并连接到你的本地网络。
2. 主机名或 IP 地址以及端口号正确，并且可以从 Home Assistant 访问。
3. 如果使用带有自签名 SSL 证书的 HTTPS 连接，请在配置选项中禁用 **验证 SSL**。

大多数 INDI Allsky 服务器会通过 Zeroconf 自动发现。如果你的服务器未被发现，请验证你的 INDI Allsky 服务器上已启用 Zeroconf/mDNS（Avahi），并且跨网络子网或 VLAN 的多播流量未被阻止。

### 下载诊断信息

如果你需要报告问题，可以从 **INDI Allsky** 集成下载[诊断信息](/home-assistant/integrations/diagnostics/)。

下载的 JSON 文件包含你的连接状态和最新的协调器数据。主机、用户名和密码等敏感字段会自动脱敏。在分享文件之前，请检查该文件，确认其中不包含任何其他敏感信息。

## 已知限制

- 该集成无法使用 OpenID Connect（OIDC）登录。如果你在 INDI Allsky 中使用 OIDC，请保持用户名和密码登录开启（将 `LOCAL_AUTH_ENABLE` 设置为 `true`），并为 Home Assistant 使用本地用户账户。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
