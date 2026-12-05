---
description: 将 SAJ 太阳能逆变器连接到 Home Assistant 的说明。
ha_release: '0.100'
ha_domain: saj
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**SAJ 太阳能逆变器**{% term integration %}集成通过其本地网页界面轮询 [SAJ](https://www.saj-electric.com/) 太阳能逆变器，并将数值作为传感器呈现在 Home Assistant 中。

在开始之前，请确保您可以在网络上的浏览器中打开逆变器的本地网页界面。并非每个 SAJ 连接模块都提供本地网页界面。

通过以太网模块连接的逆变器与通过 Wi-Fi 模块连接的逆变器有所不同。Wi-Fi 模块需要用户名和密码进行身份验证，而以太网模块则不需要。

## 支持的设备

以下连接模块在提供本地网页界面的情况下，已知可与本集成配合使用：

- 以太网连接模块
- 较旧的 Wi-Fi 模块，如 WiFi-D 和 OLED

## 不支持的设备

以下连接模块不受本集成支持：

- **AIO3**。该模块不提供本集成所需的本地网页界面。

{% include integrations/config_flow.md %}

{% configuration_basic %}
host:
  description: "SAJ 太阳能逆变器的 IP 地址。"
type:
  description: "连接模块类型：'ethernet' 或 'wifi'。默认值：'ethernet'。"
username:
  description: "登录 SAJ 太阳能逆变器的用户名（仅在类型为 'wifi' 时使用，但如果逆变器仍使用默认凭据（可能为空），则可以跳过）。"
password:
  description: "登录 SAJ 太阳能逆变器的密码（仅在类型为 'wifi' 时使用，但如果逆变器仍使用默认凭据（可能为空），则可以跳过）。"
{% endconfiguration_basic %}

在设置过程中，系统会提示您选择连接类型（以太网或 Wi-Fi）并提供必要的信息。Wi-Fi 连接可能需要用户名和密码。

## 传感器

### 能源传感器

本集成提供以下与能源相关的传感器：

| name              | 单位 | 描述                                                                |
| ----------------- | ---- | :------------------------------------------------------------------------- |
| current_power     | W    | 逆变器当前产生的功率。                                   |
| today_yield       | kWh  | 今日发电量。                                                     |
| today_time        | h    | 逆变器今日运行时间。                                         |
| today_max_current | W    | 今日最大瞬时功率。（仅适用于通过以太网模块的连接） |
| total_yield       | kWh  | 累计总发电量。                                               |
| total_time        | h    | 逆变器总运行时间。                                        |
| total_co2_reduced | kg   | 累计减少的 CO2（千克）。                                                   |
| temperature       | °C   | 逆变器的温度。                                               |
| state             | N/A  | 逆变器的实时状态。                                                |

### 诊断传感器

本集成还提供诊断传感器，帮助您了解和排查与逆变器的连接问题。

诊断传感器包括：

- **逆变器 IP 地址**
  - **单位**：无
  - **描述**：显示 Home Assistant 当前用于连接逆变器的 IP 地址，当您的路由器分配动态 IP 地址时非常有用

- **连接类型**
  - **单位**：无
  - **描述**：指示本集成是使用以太网模块还是 Wi-Fi 模块与逆变器通信

- **序列号**
  - **单位**：无
  - **描述**：显示设备报告的逆变器序列号，可帮助您将 Home Assistant 中的设备与物理逆变器上的标签或 SAJ 网页界面中的条目进行匹配

## 故障排除

本集成不支持自动发现。请通过输入逆变器的 IP 地址或主机名手动进行设置。

对于 Wi-Fi 连接，请确保使用正确的凭据。

如果设置失败是因为 Home Assistant 无法连接到逆变器，请确认您可以在浏览器中打开逆变器的本地网页界面。如果没有本地网页界面（例如使用 AIO3 模块），本集成将无法连接。请参阅[不支持的设备](#unsupported-devices)。
