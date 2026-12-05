---
description: 有关如何在 Home Assistant 中集成 Ecowitt 气象站的说明。
ha_release: 2022.9
ha_domain: ecowitt
---

**Ecowitt** {% term integration %} 允许您将 [Ecowitt](https://www.ecowitt.com/) 设备集成到 Home Assistant 中。

## 支持的设备

以下设备已被报告可与 **Ecowitt** {% term integration %} 配合使用：

### 网关/集线器

- GW1200 Wi-Fi 网关
- GW2000 以太网和 Wi-Fi 网关
- GW3000 带数据存储功能的以太网和 Wi-Fi 网关

### 传感器

- WH51 无线土壤湿度传感器
- WH40 无线自排水雨量计传感器
- WH57 室外无线雷电检测传感器
- WS90 无线七合一气象传感器

## 前提条件

- 您的气象站已设置完毕，传感器已连接并正常工作。

- 您的网关已通过 Wi-Fi 或以太网连接到本地网络。您可以使用以下方法之一配置网络连接：

  - **Ecowitt 移动应用**（需要创建 Ecowitt 账户）

  - **内嵌 Web 界面**，连接到设备的 Wi-Fi 热点并在浏览器中打开 `192.168.4.1`（无需账户）
- 您的 Home Assistant 实例可通过 HTTP 访问。Ecowitt 设备不支持 HTTPS 连接。如果您的实例仅接受 HTTPS，请参阅 [TLS/SSL 限制](#tlsssl-limitations)。

{% include integrations/config_flow.md %}

## Ecowitt 气象站配置

**Ecowitt** {% term integration %} 的工作方式是：首先在您的 Home Assistant 实例上创建一个回调端点，然后将此配置添加到 Ecowitt 控制台，使其开始发送数据。

该集成将显示服务器 IP / 主机名、路径和端口。您可以通过以下两种方式之一将其输入到 Ecowitt 配置中：

**选项 1**：使用 Ecowitt 应用（在手机上）：

1. 在左上角，选择菜单图标（{% icon "mdi:menu" %}）并选择 **Devices**。
   - 在 **My Devices** 下，选择您的 Ecowitt 气象站。
2. 在右上角，选择省略号图标（{% icon "mdi:dots-horizontal" %}）。
   - 从列表中选择 **Device Setting**。
   - 在屏幕底部选择 **Others**。
   - 选择 **DIY Upload Servers** 按钮，然后从 **Supported Servers List** 中选择 **Customized**。
   - 从 **Protocol Type Same As** 列表中，选择 **Ecowitt**。
   - 输入集成中显示的服务器 IP / 主机名、路径和端口。
     - 路径必须匹配！请移除路径开头的斜杠，因为应用会自动添加一个。
3. 保存您的设置。

**选项 2**：在浏览器中通过气象站的 IP 地址访问 Ecowitt Web 界面：

1. 选择 **Weather Services**，然后向下滚动到 **Customized** 部分。
2. 在 **Customized** 下，选择 🔘 Enable 和 **Protocol Type Same As** 🔘 Ecowitt。
3. 输入集成中显示的服务器 IP / 主机名、路径和端口。
4. 保存您的设置。

## 支持的功能

**Ecowitt** {% term integration %} 提供以下 {% term entities %}。可用的实体取决于连接到您气象站的传感器。

### 二进制传感器（binary sensor）

- **电池状态**：指示无线传感器的低电量状态。
- **漏水传感器**：使用兼容的漏水检测传感器时检测漏水情况。
- **降雨状态**：指示当前是否正在下雨。

### 传感器（sensor）

#### 空气质量

- **CO2**：二氧化碳浓度（ppm）。
- **PM1**：超细颗粒物 1.0 浓度（µg/m³）。
- **PM2.5**：细颗粒物 2.5 浓度（µg/m³）。
- **PM4**：颗粒物 4.0 浓度（µg/m³）。
- **PM10**：粗颗粒物 10 浓度（µg/m³）。

#### 雷电检测

- **雷电计数**：检测到的雷电击打总次数。
- **雷电距离**：与最近一次检测到的雷电击打的距离（km 或 mi）。

#### 电源与诊断

- **电池电量**：无线传感器的电池百分比。
- **电池电压**：已连接传感器的电池电压，单位为伏特（V）。
- **信号强度**：无线传感器的信号质量指标，以百分比表示。

#### 降水

- **降雨速率**：当前降雨强度（mm/h 或 in/h）。
- **降雨量**：累计总降雨量（mm 或 in）。
- **日降雨量**：当天的降雨量（mm 或 in）。
- **周降雨量**：本周的降雨量（mm 或 in）。
- **月降雨量**：当月的降雨量（mm 或 in）。
- **年降雨量**：当年的降雨量（mm 或 in）。

#### 土壤

- **土壤湿度**：已连接土壤湿度传感器的土壤湿度百分比。
- **土壤温度**：来自土壤温度传感器的温度读数（°C 或 °F）。

#### 太阳能与紫外线

- **光照强度**：照度测量值（lx）。勒克斯（Lux）衡量照射在表面上的光量。
- **太阳辐射**：太阳辐照度（W/m²）。
- **紫外线指数**：当前紫外线指数值。紫外线指数是对太阳紫外线辐射强度的标准化测量。
  - 数值范围为 0-2（低风险）、3-5（中等）、6-7（高）、8-10（非常高）到 11+（极高）。

#### 天气

- **气压**：大气压力（hPa 或 inHg）。
- **露点**：计算得出的露点温度（°C 或 °F）。
- **湿度**：室内和室外湿度百分比。
- **温度**：室内和室外温度测量值（°C 或 °F）。

#### 风

- **风向**：风向（度）。
- **阵风**：最大阵风速度（km/h 或 mph）。
- **风速**：当前风速（km/h 或 mph）。

## TLS/SSL 限制

Ecowitt 设备不支持 TLS/SSL 连接（HTTPS）。如果您的 Home Assistant 实例配置为仅使用 HTTPS，Ecowitt 集成将无法正常工作。您必须确保 Home Assistant 实例可通过 HTTP（非安全）访问，以便 Ecowitt 设备成功发送数据。

如果您的 Home Assistant 实例使用了 SSL/TLS，您需要配置您的设置以同时接受安全（HTTPS）和非安全（HTTP）连接。这通常可以通过调整反向代理配置，或使用能够同时处理 HTTP 和 HTTPS 流量的 Home Assistant NGINX 应用来实现。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
