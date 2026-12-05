---
description: 将 Freebox 路由器集成到 Home Assistant 的说明。
ha_release: 0.85
ha_domain: freebox
---

**Freebox** {% term integration %} 集成（integration）允许您观察和控制 [Freebox 路由器](https://www.free.fr/freebox/)。

目前 Home Assistant 支持以下设备类型：

- [传感器（sensor）](#sensor)，提供连接速度、内部温度、可用分区空间、未接来电和 LAN 端口等指标
- [二进制传感器（binary sensor）](#binary-sensor)，用于监控 RAID 阵列健康状况和 LAN 端口连接
- [设备追踪器（device tracker）](#presence-detection)，用于追踪已连接的设备
- [开关（switch）](#switch)，用于控制 Wi-Fi
- [摄像头（camera）](#camera)
- [二进制传感器](#binary)
- [警报控制面板（alarm_control_panel）](#alarm-control-panel)
  
{% include integrations/config_flow.md %}

您可以在浏览器中打开 <http://mafreebox.freebox.fr/api_version> 来查看您的 Freebox 主机和端口。
返回的 JSON 应包含 `api_domain`（`host`）和 `https_port`（`port`）。
更多信息请查阅 [API 文档](https://dev.freebox.fr/sdk/os/)。

{% tip %}

<http://mafreebox.freebox.fr/api_version> 返回的 `host`（例如：xxxxxxxx.fbxos.fr）和 `port` 指向您的 Freebox 公网 IP 地址，如果您的 Home Assistant 服务器位于本地局域网内，则可能无法使用。对于本地 API 访问，您可以改用 `host` = *mafreebox.freebox.fr* 和 `port` = *443*。

{% endtip %}

### 初始设置

{% important %}

您必须已为 Freebox 路由器的网页管理页面设置密码。启用“Permettre les nouvelles demandes d'associations”选项，并在“Gestion des ports” > “Connexions entrantes”中确认“Accès à distance sécurisé à Freebox OS”选项已激活。

{% endimportant %}

Home Assistant 首次连接您的 Freebox 时，您需要在提示时按下 Freebox 正面的右箭头键进行授权。

要使 Wi-Fi 开关和重启按钮正常工作，您需要在“Paramètres de la Freebox” > “Gestion des accès” > “Applications”中为 Home Assistant 应用添加“Modification des réglages de la Freebox”权限。

要使用 Freebox Delta 的摄像头，您需要在“Paramètres de la Freebox” > “Gestion des accès” > “Applications”中为 Home Assistant 应用添加“Gestion de l'alarme et maison connectée”权限。

### 支持的路由器

仅支持运行 Freebox OS 的路由器：

- Freebox V9，也称为 Freebox Ultra
- Freebox V8，也称为 Freebox Pop
- Freebox V7，也称为 Freebox Delta
- Freebox V6，也称为 Freebox Revolution
- Freebox mini 4k

## 在线状态检测

此平台通过追踪连接到 [Freebox](https://www.free.fr/freebox/) 路由器的设备来提供在线状态检测。

### 注意事项

请注意，Freebox 会等待一段时间才将设备标记为不活跃，这意味着从您断开设备到它在 Home Assistant 中显示为“离开”之间会有短暂延迟（1 到 2 分钟）。在指定 `consider_home` 参数时应考虑这一点。
相反，Freebox 会立即报告新连接的设备，因此只要 Home Assistant 刷新设备状态，它们几乎会立即显示为“在家”。

## 按钮

- **重启**
  - **描述**：重启您的 Freebox 路由器。

## 传感器

此平台为您提供监控 Freebox 路由器的传感器。
监控的指标包括：
- 内部温度
- 上传和下载速率（单位为 kB/s）
- 已使用磁盘的可用分区空间
- 未接来电数量
- 每个 LAN 端口的链路速度，单位为 Mbit/s
- 每个 LAN 端口的接收和发送速率，单位为 kB/s（默认禁用）

## 二进制传感器

每个 RAID 阵列的健康状态可以通过一个反映 `degraded` 状态的诊断二进制传感器进行监控（OK 表示未降级，PROBLEM 表示已降级）。

每个 LAN 端口还有一个诊断链路二进制传感器。当有设备插入该端口且链路已建立时，它为 `on`。

## 摄像头

摄像头仅在 Freebox V7（也称为 Freebox Delta）上可用。

## 二进制传感器
此平台为您提供监控以下设备的传感器：
- 运动传感器
- 开门器
- 塑料盖

## 警报控制面板

此集成允许您查看和控制 Freebox 警报控制面板。

## 开关

此平台为您提供一个开关，用于打开或关闭 Wi-Fi。这将切换路由器的所有 Wi-Fi 接口（所有 SSID 和所有频段）。

## 窗帘

此平台允许您观察和控制与 Freebox Delta 配对的卷帘（Somfy RTS 和 io-homecontrol）。
