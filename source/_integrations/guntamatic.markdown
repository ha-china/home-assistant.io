---
description: Guntamatic 木材/颗粒燃料加热炉集成。
ha_release: 2026.6
ha_domain: guntamatic
---

Guntamatic 集成允许您从 Home Assistant 监控您的 [Guntamatic](https://www.guntamatic.com) 木材或颗粒燃料加热炉。

## 支持的设备

此集成已在运行固件 32a 的 Guntamatic BMK 20 kW 上测试。其他 Guntamatic 加热炉如果提供相同的本地网页界面，也可能可以使用。

要检查您的加热炉是否提供此界面：

1. 在网页浏览器中打开 `http://<ip>/daqdata.cgi`，并将 `<ip>` 替换为您加热炉的 IP 地址。
2. 确认响应中包含加热炉报告的当前数值。

具体的数据点及其名称可能因加热炉型号和固件版本而异。

## 前提条件

您的 Guntamatic 加热炉必须连接到本地网络，并可通过其 IP 地址或主机名访问。
请在 Guntamatic 的屏幕上检查：Customer Level（客户级别）、Detailed Display（详细显示），向下滚动到网络部分。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: 您的 Guntamatic 加热炉的 IP 地址或可解析的主机名。例如，`192.168.1.42` 或 `kessel001.internal`
{% endconfiguration_basic %}

## 数据更新

该集成每 30 秒轮询一次 Guntamatic 加热炉。加热炉不支持推送更新。所有传感器（包括加热回路设备的传感器）都在这一次轮询中刷新。

加热炉提供一个可能同时服务于其他工具或仪表盘的小型嵌入式网页界面。多个客户端同时轮询相同的端点可能会影响响应时间，因此请避免添加以高频率读取这些端点的其他集成或脚本。

## 设备

加热炉本身表示为一个设备。每个连接的加热回路表示为一个额外的设备（"Heating circuit N"，即加热回路 N），因此其实体可以轻松分配到其供暖房间所在的区域。仅会创建报告数据的加热回路。

## 传感器

该集成为加热炉提供的每个数据点创建一个传感器。可用的传感器取决于加热炉型号和固件版本。示例传感器包括锅炉温度、室外温度和缓冲罐负载。请注意，值为 `-20.00 °C` 或 `-9.00 °C` 的传感器不会被返回。

以下传感器适用于 Guntamatic BMK 20 加热炉：

- **锅炉温度**（Boiler temperature）：
  - **描述**：锅炉本身热水的当前温度
  - **示例值**：14.09
  - **单位**：°C

- **缓冲罐负载**（Buffer load）：
  - **描述**：热缓冲罐的当前负载百分比
  - **示例值**：22

- **缓冲罐底部温度**（Buffer bottom temperature）：
  - **描述**：在缓冲罐底部测得的温度
  - **示例值**：34.01
  - **单位**：°C

- **缓冲罐中部温度**（Buffer center temperature）：
  - **描述**：在缓冲罐中部测得的温度
  - **示例值**：43.48
  - **单位**：°C
- **缓冲罐顶部温度**（Buffer top temperature）：
  - **描述**：在缓冲罐顶部测得的温度
  - **示例值**：44.56
  - **单位**：°C

- **生活热水回路 0 温度**（Domestic hot water circuit 0 temperature）：
  - **描述**：生活热水回路 0 的温度
  - **示例值**：44.50
  - **单位**：°C

- **室外温度**（Outdoor temperature）：
  - **描述**：由外部传感器测得的室外环境温度
  - **示例值**：16.15
  - **单位**：°C

- **程序**（Program）：
  - **描述**：当前的全局运行程序模式
  - **可能的值**：
    - 离家模式
    - 生活热水
    - 生活热水加强
    - 供暖
    - 关闭
    - 节能模式
    - 定时器
  - **单位**：无

- **状态**（Status）：
  - **描述**：系统的当前运行状态。
  - **示例值**：Service Ign.
  - **单位**：无

### 加热回路设备

每个连接的加热回路设备提供以下传感器：

- **房间温度**（Room temperature）：
  - **描述**：此加热回路的房间温度传感器读数。
  - **单位**：°C

- **供水温度**（Flow temperature）（诊断）：
  - **描述**：流向此回路的水的温度。
  - **单位**：°C

- **水泵**（Pump）（诊断）：
  - **描述**：循环泵的运行模式。
  - **可能的值**：Auto（自动）、Non-stop（不停机）、Off（关闭）

- **程序**（Program）：
  - **描述**：此加热回路的活动程序。
  - **可能的值**：Off（关闭）、Timer（定时器）、Heat（供暖）、Setback mode（节能模式）、Setback mode until（节能模式直至）

### 额外传感器

额外传感器[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，可以在实体设置中启用。这些包括缓冲罐分级温度（顶部/底部 0–2）、辅助和额外生活热水泵、额外生活热水温度、锅炉分流泵、吸气风机、一次风和二次风、CO₂ 含量、中断、运行时间（小时）和保养日期（下一次保养，ISO 日期格式）。

## 示例

### 缓冲罐负载过低通知

当缓冲罐负载低于所选百分比时收到通知，以便您知道该添加燃料了。

{% blueprint_example blueprint="guntamatic/low-buffer-load.yaml" %}

### 保养提醒

当灰盒需要清空或定期保养即将到期时收到通知。

{% blueprint_example blueprint="guntamatic/maintenance-reminders.yaml" %}

## 移除集成

此集成遵循标准的集成移除流程。无需额外的步骤。

{% include integrations/remove_device_service.md %}
