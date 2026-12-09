---
description: 在 Home Assistant 中设置 Watts Vision + 智能供暖系统的说明。
ha_release: '2026.1'
ha_domain: watts
---

**Watts Vision +** {% term integration %} 集成让您可以直接从 Home Assistant 无缝控制供暖区域。

[Watts Vision +](https://www.watts.eu/en/products/eu/smart-home-and-controls/vision-wireless) 是一套智能供暖管理系统，可对家中各个供暖区域进行远程控制。它通过连接的温控器和执行器，提供精确的室温调节、可编程的时间表以及能耗监测。

此集成使用官方的 Watts Vision + API 来控制您的供暖区域。您可以调节温度、切换供暖模式，并监控家中每个温控器的当前状态。

## 前提条件

在设置此集成之前，请确保您已具备：

1. 通过 Vision + 移动应用创建的 Watts Vision + 账户。
2. 至少一台已连接互联网并已绑定到您账户的 Watts Vision + 网关。
3. 至少一台已与您的网关配对的子设备。

{% note %}
此集成使用 OAuth2 身份验证。您将被重定向到 Watts Vision + 登录页面，使用您的账户凭据进行身份验证。在配置此集成之前，请确保您已通过其移动应用创建了 Watts Vision + 账户。
{% endnote %}

{% include integrations/config_flow.md %}

## 支持的设备

此集成支持以下 Watts Vision + 设备：

### 网关

- BT-CT03-RF
- BT-ST03-RF

### 子设备

- BT-DP02-RF
- BT-D03-RF
- BT-A02-RF
- BT-A03-RF
- BT-TH02-RF
- PR03-RF
- PR03-RF16
- BT-WR03-RF
- BT-WR02-RF

## 支持的功能

此集成提供以下 Home Assistant 实体：

### 空调（climate）实体

此集成为您的 Watts Vision + 系统中的每个温控器设备创建一个空调（climate）实体。每个空调实体提供：

- **当前温度**：当前室内环境温度
- **目标温度**：设置房间的期望温度
- **HVAC 模式**：
  - **制热**：手动舒适或节能模式
  - **关闭**：关闭该区域的供暖
  - **自动**：遵循已编程的时间表
- **HVAC 动作**：报告温控器的当前活动（制热、制冷、空闲或关闭）
- **预设模式**：在 Watts Vision + 温控器的原生模式之间切换：
  - **舒适**：标准舒适温度
  - **节能**：降低设定点以节省能源
  - **防冻**：防冻保护
  - **定时**：临时加强模式
- **温度范围**：为设备配置的最低/最高温度限制

#### 空调实体属性

每个空调实体还暴露以下附加属性：

- **温控器模式**：温控器当前的工作模式
- **设备类型**：温控器设备的类型
- **房间名称**：在 Watts Vision + 应用中配置的房间名称
- **温度单位**：温度单位（°C 或 °F）
- **可用的温控器模式**：设备支持的模式列表

### 开关实体

此集成为您的 Watts Vision + 系统中每个兼容的开关设备创建一个开关实体。每个开关实体提供：

- 开关控制：打开或关闭设备
- 状态报告：查看设备的当前状态

### 共享功能

所有 Watts Vision + 设备共享以下通用功能：

- **设备信息**：制造商（Watts）、型号信息和设备标识
- **可用性**：当设备离线或通信失败时，实体会显示为不可用

## 数据更新

Watts Vision + 集成每 30 秒通过 {% term polling "polling 轮询" %} 从云端 API 获取数据。发送命令（温度更改、模式更改或开关操作）后，集成会等待 7 秒再刷新，以便设备处理更改。

## 使用场景

Watts Vision+ 支持多种供暖系统，包括地暖和制冷。通过与 Home Assistant 集成，Watts Vision 生态系统可以与您智能家庭中任何品牌的其他物联网设备完全互操作，解锁强大的自动化可能性。

此集成使您能够：

- **创建响应天气的供暖时间表**：构建高级自动化，根据室外温度、天气预报、云量和其他气象数据调整供暖，以实现最佳舒适度和能源效率。
- **与整个智能家居生态系统集成**：将您的 Watts 供暖系统与照明、窗帘、空气质量传感器和其他智能设备协同工作
- **智能优化能耗**：根据实时电价、太阳能电池板发电量或分时电价自动调整供暖，在保持舒适的同时将成本降至最低。
- **实现基于在场的供暖控制**：结合占用传感器、门窗传感器或在场检测，只为有人使用的房间供暖，并在房间无人或窗户打开时自动降低温度。
- **设计复杂的供暖程序**：超越基本时间表，创建适应您的生活方式、季节变化和特定房间需求的个性化供暖程序。
- **监控和分析供暖模式**：跟踪能耗、温度趋势和系统性能随时间的变化，以发现优化机会。

## 自动化示例

{% details "无人在家时降低温度" %}

```yaml
alias: "Eco mode when away"
description: "Set all thermostats to eco mode when house is empty"
triggers:
  - trigger: zone.occupancy_cleared
    options:
      zone: zone.home
      for: "00:10:00"
actions:
  - action: climate.set_hvac_mode
    target:
      entity_id: 
        - climate.living_room
        - climate.bedroom
        - climate.office
    data:
      hvac_mode: "heat"
  - action: climate.set_temperature
    target:
      entity_id: 
        - climate.living_room
        - climate.bedroom
        - climate.office
    data:
      temperature: 18
```

{% enddetails %}

{% include integrations/actions.md %}

## 已知限制

- **配对为加热器的 BRT-WR02-RF 设备**不会在 Home Assistant 中作为独立的开关实体暴露。
- 当 BRT-WR02-RF 在网关上配对为加热器时，固件会将其与温控器合并为单个加热器实体。只有在网关上配对为独立开关的 BRT-WR02-RF 设备才会显示为开关实体。

可以通过自动化调整温控器设定点或模式来间接控制这些设备，例如根据太阳能电池板发电量或外部温控器进行调整。然后温控器会管理 BRT-WR02-RF 的 `on`/`off` 状态。这样可以让内置的调节算法有效地管理温度。

## 故障排除

### 设备显示为不可用

#### 症状：空调实体显示为“不可用”

在查看您的 Watts Vision + 空调实体时，它们在 Home Assistant 中显示为“不可用”。

##### 描述

这表明 Home Assistant 无法通过 Watts Vision + 云端 API 与您的设备通信。这通常是由网关与 Watts 云服务之间的连接问题引起的。

##### 解决方法

要解决此问题，请尝试以下步骤：

1. 在 Watts Vision + 应用中检查网关状态：
   - 打开 Watts Vision + 移动应用。
   - 确认网关没有显示为离线。
   - 如果网关显示为离线，则确认存在连接问题。
2. 检查您的 Watts Vision + 网关的 WiFi 连接和配对状态：
   - 在 Watts Vision + 应用中，进入网关设置。
   - 导航到 WiFi 设置。
   - 确认状态显示为 **2/2** 且以**绿色**显示。
   - 如果状态不是 2/2 或不是绿色，则网关未正确连接并配对到云端。
3. 重启网关：
   - 拔下网关电源。
   - 等待 10 秒。
   - 重新插上电源并等待其重新连接。
4. 在 Home Assistant 中重新加载集成：
   - 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
   - 找到 Watts Vision + 集成。
   - 选择三点菜单并选择**重新加载**。

### 新增或移除的设备未反映在 Home Assistant 中

#### 症状：新增或移除的设备不会立即出现

在通过 Watts Vision + 应用添加新设备或移除现有设备后，更改不会立即显示在 Home Assistant 中。

##### 描述

Home Assistant 集成每 15 分钟通过 {% term polling "polling 轮询" %} 一次新设备，因此可能需要长达 15 分钟才能看到新设备。

##### 解决方法

设备的添加或移除可能需要长达 **15 分钟**才能反映在 Home Assistant 中。为确保更改被处理：

1. 在 Watts Vision + 应用中进行更改后，等待最多 15 分钟。
2. 如果 15 分钟后设备仍未出现或消失，请尝试重新加载集成：
   - 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
   - 找到 Watts Vision + 集成。
   - 选择三点菜单并选择**重新加载**。

## 移除集成

此集成遵循标准的集成移除流程。
{% include integrations/remove_device_service.md %}
