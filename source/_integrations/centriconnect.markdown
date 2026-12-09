---
description: 将 CentriConnect/MyPropane 监控器集成到 Home Assistant 的说明。
ha_release: 2026.6
ha_domain: centriconnect
---

**CentriConnect/MyPropane** {% term integration %} 集成允许您在 Home Assistant 中监控配备 [centriconnect.com](https://www.centriconnect.com/) 监控设备的丙烷罐的液位和状态。然后，您可以基于这些信息设置自动化。

## 支持的设备

以下设备已知可被该集成支持：

- MyPropane Tank Monitor（地上式）
- MyPropane Tank Monitor（地下式）

## 前提条件

要使用此集成，您需要在 CentriConnect 注册您的罐体监控器并创建一个账户。

1. 记下设置卡上印制的完整**设备 ID** 和**设备认证码**。
1. 下载 **MyPropane** 应用，并通过扫描罐体监控器背面的二维码进行连接。
1. 按照步骤创建账户并注册设备。
1. 从主菜单中选择**账户**。
1. 复制或记下您的**用户 ID**。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Device ID:
    description: "您的罐体监控器的唯一标识符。您可以在设备背面或设置卡上找到它。"
Device Authentication Code:
    description: "设备的机密认证码。它仅位于设置卡上。"
User ID:
    description: "您的 CentriConnect/MyPropane 账户的唯一标识符。您可以在应用的账户设置中找到它。"
{% endconfiguration_basic %}

## 支持的功能

**CentriConnect/MyPropane** 集成提供以下实体：

### 传感器

- **警报状态**
  - **描述**：罐体液位相对于所配置警报水平的警报状态。
  - **可能的值**：'No Alert'、'Low Level'、'Critical Level'
  - **备注**：警报水平在应用中配置，当罐体液位低于这些水平时，此值会更新。

- **海拔**
  - **描述**：设备当前的海拔高度（米，高于海平面）。
  - **备注**：默认禁用。

- **电池**
  - **描述**：设备当前的电池电量百分比。
  - **备注**：电池由太阳能板充电，如果电池电量低，请检查太阳能板是否清洁，以及设备是否朝向太阳。

- **电池电压**
  - **描述**：当前电池电压（伏特）
  - **备注**：默认禁用。通常在 3.5V 到 4.05V 之间。

- **设备温度**
  - **描述**：设备测量的当前温度（°F）
  - **备注**：[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。作为温度计并不是特别有用，因为该值每天仅更新 2-3 次。

- **LTE 信号水平**
  - **描述**：当前蜂窝信号水平（百分比）
  - **备注**：-

- **LTE 信号强度**
  - **描述**：当前蜂窝信号强度（dBm）
  - **备注**：默认禁用。通常在 -140 dBm 到 -70 dBm 之间。

- **太阳能水平**
  - **描述**：当前太阳能功率水平（百分比）
  - **备注**：-

- **太阳能电压**
  - **描述**：当前太阳能功率（伏特）
  - **备注**：默认禁用。通常在 0V 到 2.86V 之间。

- **罐体液位**
  - **描述**：当前罐体液位（百分比）
  - **备注**：这就是您要找的传感器。

- **罐体剩余容量**
  - **描述**：罐中液体/气体的估计剩余容量
  - **备注**：罐体液位乘以罐体大小。此传感器的单位反映了设备注册时为罐体大小提供的单位。

- **罐体大小**
  - **描述**：罐体的总容量。在设备注册时提供。
  - **备注**：此传感器的单位反映了设备注册时提供的单位。

## 示例

### 以仪表盘形式显示当前罐体液位

下面的示例使用 {% term frontend %} 中常见的[仪表盘卡片](/home-assistant/dashboards/gauge/)，以带颜色的严重程度区间显示罐体液位。

```yaml
type: gauge
entity: sensor.my_propane_tank_level
name: Tank Level
unit: "%"
needle: true
severity:
  green: 30
  yellow: 15
  red: 0
```

## 数据更新

**CentriConnect/MyPropane** 集成每 6 小时通过 {% term polling polling %} 从 API 获取一次数据。

## 已知限制

罐体监控器每天仅提供 2-3 次新数据，因此无法配置更频繁的轮询。

此集成公开了 API 中提供的所有数据，但应用中显示的并非所有关于罐体配置的数据都在 API 中公开。

## 故障排除

在报告问题之前，请启用[调试日志](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)并重启该集成。
一旦问题再次出现，请再次停止调试日志记录（_调试日志文件将自动开始下载_）。
此外，请下载 {% term diagnostics %} 诊断数据。收集好调试日志和诊断数据后，请将它们包含在问题报告中。

## 移除集成

{% include integrations/remove_device_service.md %}
