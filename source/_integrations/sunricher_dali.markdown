---
description: 将 Sunricher DALI 集成到 Home Assistant 的说明。
ha_release: 2025.11
ha_domain: sunricher_dali
related:
  - url: https://www.sunricher.com/din-rail-ethernet-dali-gateway-sr-gw-eda.html
    title: SR-GW-EDA DALI 网关
---

**Sunricher DALI** {% term integration %} 允许您控制和监控连接到 [Sunricher](https://www.sunricher.com/) 网关的 DALI 照明设备。该集成会接收实时推送更新，以保持实体（entity）状态同步。

## 前提条件

该集成通过 Sunricher 网关与 DALI 照明设备通信。您需要：

- 与 Home Assistant 处于同一网络的 Sunricher SR-GW-EDA DALI 网关
- 已连接到网关并在网关上完成配置的 DALI 照明设备

{% include integrations/config_flow.md %}

要将 Sunricher DALI 集成添加到您的 Home Assistant 实例：

1. 确保网关已通电，并与 Home Assistant 连接到同一网络。
2. 选择 **提交** 以开始发现。Home Assistant 将搜索网关，最长持续 3 分钟。
3. 在发现进行期间，按一次 DALI 网关设备上的 **Reset** 按钮。网关会在按下按钮后立即响应。
   ![按下 DALI 网关上的 Reset 按钮](/home-assistant/images/integrations/sunricher_dali_center/gateway_reset_button.png)

设置完成后，网关将显示在 {% my integrations title="**Settings** > **Devices & services**" %} 下。支持多个网关，每个网关都有自己的一组实体。

## 支持的功能

**Sunricher DALI** 集成提供以下实体。

### 灯

连接到网关的每个 DALI 照明设备在 Home Assistant 中都表示为一个灯实体。支持的功能取决于设备类型：

- 开/关和亮度控制（所有 DALI DT6 和 DT8 设备）
- 色温（DALI DT8 Tc 设备）
- 颜色控制（DALI DT8 RGB、XY、RGBW 和 RGBWA 设备）

### 场景

在网关上配置的 DALI 场景会自动作为场景（scene）实体导入 Home Assistant。每个场景都可以被激活，以将预先配置的照明设置应用到关联的 DALI 设备。场景必须在 Sunricher DALI 网关上创建和编辑；不支持从 Home Assistant 创建或编辑场景。

### 传感器

连接到网关的 DALI 传感器设备表示为传感器（sensor）实体：

- **照度传感器**：以勒克斯（lux）报告环境光照水平

每个 DALI 灯设备还提供：

- **能耗传感器**：以瓦时（Wh）跟踪累计能耗。该传感器与能源仪表盘兼容，并在设备报告能耗数据时更新。

### 二进制传感器

DALI 运动传感器设备会创建两个二进制传感器（binary sensor）实体：

- **Motion（运动）**：瞬时运动检测。检测到移动时开启，移动停止时关闭。
- **Occupancy（占用）**：持续性存在检测。检测到任何活动（运动、占用或存在）时开启，并保持开启直到区域变为空闲。

| 设备事件 | 运动传感器 | 占用传感器 |
| ------------ | ------------- | ---------------- |
| MOTION       | 开            | 开               |
| NO_MOTION    | 关           | 无变化        |
| OCCUPANCY    | 无变化        | 开               |
| PRESENCE     | 无变化        | 开               |
| VACANT       | 无变化        | 关              |

### 按钮

每个 DALI 照明设备都有一个 **Identify**（识别）按钮。按下此按钮会使物理设备短暂闪烁，帮助您在拥有众多灯具的安装环境中定位特定灯具。这在初始设置或故障排查时非常有用。

## 数据更新

该集成从网关接收实时推送更新，确保在 Home Assistant 之外所做的更改能够立即反映出来。

## 移除集成

该集成遵循标准的集成移除流程；无需额外步骤。

{% include integrations/remove_device_service.md %}
