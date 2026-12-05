---
description: 如何在 Home Assistant 中集成 AquaLogic 控制器的说明。
ha_release: '0.80'
ha_domain: aqualogic
---

**AquaLogic** {% term integration %} 提供与 Hayward/Goldline AquaLogic/ProLogic 泳池控制器的连接。请注意，需要将 RS-485 转以太网适配器连接到泳池控制器。

{% include integrations/config_flow.md %}

### 配置参数

{% configuration_basic %}
Host:
    description: "AquaLogic 控制器的主机名或 IP 地址。例如，`192. 168.1.50`。"
Port:
    description: "用于连接 AquaLogic 控制器的 TCP 端口。例如，`8899`。"
{% endconfiguration_basic %}

## 支持的功能

### 传感器

AquaLogic 集成提供以下传感器。

{% note %}
并非所有 AquaLogic 控制器/设置都会向所有传感器提供数据。
{% endnote %}

- **Air Temperature（空气温度）**
  - **描述**：空气温度。
- **Pool Temperature（泳池温度）**
  - **描述**：泳池温度。
- **Spa Temperature（水疗池温度）**
  - **描述**：水疗池温度。
- **Pool Chlorinator（泳池加氯器）**
  - **描述**：泳池加氯器设置。
- **Spa Chlorinator（水疗池加氯器）**
  - **描述**：水疗池加氯器设置。
- **Salt Level（盐度）**
  - **描述**：当前盐度。
- **Pump Speed（水泵速度）**
  - **描述**：当前水泵速度（仅限 Hayward VS 水泵）。
- **Pump Power（水泵功率）**
  - **描述**：当前水泵功耗（仅限 Hayward VS 水泵）。
- **Status（状态）**
  - **描述**：当前系统状态。

### 开关

AquaLogic 集成提供以下开关。

{% note %}
并非所有 AquaLogic 控制器/设置都使用/支持所有开关。
{% endnote %}

- **Filter（过滤器）**
  - **描述**：控制过滤泵。
- **Filter Low Speed（过滤器低速）**
  - **描述**：控制过滤泵的低速模式（仅限多速水泵）。
- **Lights（灯光）**
  - **描述**：控制 Lights 继电器。
- **Aux 1**
  - **描述**：控制 Aux 1 继电器。
- **Aux 2**
  - **描述**：控制 Aux 2 继电器。
- **Aux 3**
  - **描述**：控制 Aux 3 继电器。
- **Aux 4**
  - **描述**：控制 Aux 4 继电器。
- **Aux 5**
  - **描述**：控制 Aux 5 继电器。
- **Aux 6**
  - **描述**：控制 Aux 6 继电器。
- **Aux 7**
  - **描述**：控制 Aux 7 继电器。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
