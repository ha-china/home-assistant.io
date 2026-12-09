---
description: 如何在 Home Assistant 中设置 Droplet 的说明。
ha_release: '2025.10'
ha_domain: droplet
---

**Droplet** {% term integration %} 可将您的 Home Assistant 设置无缝连接到 [Droplet](https://shop.hydrificwater.com/pages/buy-droplet)——一款先进的一体化智能家居用水传感器。

Droplet 采用前沿的超声波传感技术，能够实时准确地监测您家中的用水量。它可以保护您的财产免受潜在的漏水损害，并帮助您就节水做出明智的决策，及早发现异常情况。

借助 Droplet 和 Home Assistant，您可以高效、智能地掌控家中的用水系统。

## 前提条件

在连接到 Home Assistant 之前，您需要在您的 Droplet 上启用该集成。

在 Droplet 应用中，依次进入 **Settings** > **Smart Home Integrations** > **Home Assistant**。启用该集成，并复制屏幕上显示的令牌。您需要在配置步骤中输入该令牌。

{% include integrations/config_flow.md %}

{% configuration_basic %}
IP address:
  description: "如果您的 Droplet 具有固定 IP 地址，您可以使用它进行手动配置。自动发现时不需要填写此字段。"
Pairing code:
  description: "用于与 Droplet 设备进行身份验证的配对码。您可以在 Droplet 应用的 **Settings** > **Smart Home Integrations** > **Home Assistant** 下找到它。"
{% endconfiguration_basic %}

## 支持的功能

### 传感器

- 流量
- 水量
- 服务器连接状态
- 信号质量

### 二元传感器

- 高流量
- 异常流量

## 数据更新

集成连接后，Droplet 会在传感器数据点可用时立即推送。在活动频繁的时段，推送频率可能高达每 5 秒一次。在无活动的时段，可能低至每 30 秒一次。

高流量和异常流量状态至少每分钟报告一次。在初始设置后，这些值可能需要长达一分钟的时间才能从未知状态发生变化。

{% note %}
为了报告高流量和异常流量，Droplet 必须连接到 Hydrific 服务器，并且固件版本为 v1.4.0 或更高。
{% endnote %}

## 使用场景

### 将 Droplet 添加到您的能源仪表盘

1. 打开能源仪表盘的编辑菜单。
2. 选择用水量卡片。
![用水量卡片截图](/home-assistant/images/integrations/droplet/water_consumption.png)
3. 选择 Droplet 的水量传感器。您也可以选择跟踪您的费用。
![用水量来源选择器截图](/home-assistant/images/integrations/droplet/configure_water_consumption.png)
4. Droplet 记录的用水量现在将纳入您的能源仪表盘。
![能源仪表盘上水量传感器的截图](/home-assistant/images/integrations/droplet/energy_dashboard.png)

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
4. 为防止 Droplet 在移除后作为已发现设备出现，请在 Droplet 应用的 **Settings** > **Smart Home Integrations** > **Home Assistant** 下禁用本地 API。

## 故障排除

如果您在将 Droplet 连接到 Home Assistant 时遇到问题，可以尝试以下步骤。

- 确保您输入的 Droplet 应用中的代码没有空格，并且全部为大写字母。
- 尝试在启用 Home Assistant 或在应用中重新生成代码后等待 1-2 分钟。Droplet 可能需要片刻才能准备好接受连接。

## 常见问题

### 问：为什么 Droplet 的水量传感器有时会显示负值？

**答**：即使您家中没有使用电器，管道中仍可能有活动。Droplet 力求非常精确，并且对小流量很敏感，这可能包括水来回晃动，或因压力差而产生的轻微移动。出现小的负值是正常的，报告这些值是为了让 Home Assistant（或 API 的其他使用者）中的累计统计数据完全准确。

### 问：为什么 Droplet 的水量传感器值这么小？

**答**：Droplet 通过本地 API 报告的水量是点对点的，这意味着每个新值代表自上次发送数据以来记录的体积差值。这些数据可以聚合起来，生成按天、按周或按月计算的累计水量。

### 问：为什么高流量和异常流量传感器没有更新？

**答**：初始设置后，这些传感器可能需要长达一分钟的时间才能更新。如果它们仍显示为未知，请确保您的 Droplet 已连接到服务器，并且运行的固件版本为 v1.4.0 或更高。高流量和异常流量状态需要 Hydrific 服务器连接。
