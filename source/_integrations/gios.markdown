---
description: 将 GIOŚ（波兰环境监察总署）空气质量服务集成到 Home Assistant 的说明。
ha_release: 0.104
ha_domain: gios
---

**GIOŚ** {% term integration %} 集成使用波兰环境监察总署（Główny Inspektorat Ochrony Środowiska）的 [GIOŚ](https://powietrze.gios.gov.pl/pjp/current) 网络服务作为您所在位置空气质量数据的数据源。该集成提供波兰所选测量站测得的当前污染物浓度和空气质量指数。

## 使用场景

- 监测您家附近的室外空气质量。
- 当空气质量较差时，收到关闭窗户的通知。
- 根据空气质量控制您的通风系统或空气净化器。
- 在您的仪表盘上显示当前的室外空气质量。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Measuring station:
    description: "采集环境数据的测量站。从列表中选择距离您位置最近的测量站。每个测量站都会作为单独的集成条目添加，且不能重复添加同一个测量站。"
{% endconfiguration_basic %}

## 支持的功能

**GIOŚ** 集成提供以下实体。具体创建哪些实体取决于所选测量站测量的污染物。

### 传感器

- **空气质量指数**
  - **描述**：显示测量站的整体空气质量指数。可能的取值为 **非常好**、**良好**、**中等**、**及格**、**差** 和 **非常差**。
- **苯**
  - **描述**：显示苯（C6H6）的浓度，单位为微克/立方米。
- **一氧化碳**
  - **描述**：显示一氧化碳（CO）的浓度，单位为微克/立方米。
- **二氧化氮**
  - **描述**：显示二氧化氮（NO2）的浓度，单位为微克/立方米。
- **二氧化氮指数**
  - **描述**：显示二氧化氮的空气质量指数。可能的取值与 **空气质量指数** 传感器相同。
- **一氧化氮**
  - **描述**：显示一氧化氮（NO）的浓度，单位为微克/立方米。
- **氮氧化物**
  - **描述**：显示氮氧化物（NOx）的浓度，单位为微克/立方米。
- **臭氧**
  - **描述**：显示臭氧（O3）的浓度，单位为微克/立方米。
- **臭氧指数**
  - **描述**：显示臭氧的空气质量指数。可能的取值与 **空气质量指数** 传感器相同。
- **PM10**
  - **描述**：显示直径小于 10 微米的颗粒物浓度，单位为微克/立方米。
- **PM10 指数**
  - **描述**：显示 PM10 的空气质量指数。可能的取值与 **空气质量指数** 传感器相同。
- **PM2.5**
  - **描述**：显示直径小于 2.5 微米的颗粒物浓度，单位为微克/立方米。
- **PM2.5 指数**
  - **描述**：显示 PM2.5 的空气质量指数。可能的取值与 **空气质量指数** 传感器相同。
- **二氧化硫**
  - **描述**：显示二氧化硫（SO2）的浓度，单位为微克/立方米。
- **二氧化硫指数**
  - **描述**：显示二氧化硫的空气质量指数。可能的取值与 **空气质量指数** 传感器相同。

当 GIOŚ 未发布相关污染物的指数时，指数传感器将变为不可用。

## GIOŚ 自动化示例

以下示例展示了如何在 Home Assistant 自动化中使用该集成。这只是一个起点，您可以以此为灵感创建自己的自动化。

{% include docs/paste_yaml_tip.md %}

### 自动化：PM10 水平过高时通知

当 PM10 水平超过 100 µg/m³ 时，此自动化会向您的移动设备发送通知。请将示例中的实体 ID 替换为您测量站的 **PM10** 传感器的实体 ID。

- **触发器**：数值状态越过阈值
  - **实体**：PM10 (`sensor.czerniawa_pm10`)
  - **高于**：`100`
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)
  - **标题**：`High PM10 level alert`
  - **消息**：当前的 PM10 水平以及待在室内的提醒

{% details "PM10 水平过高时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the PM10 level is too high"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.czerniawa_pm10
      above: 100
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "High PM10 level alert"
        message: >
          The PM10 level is too high at
          {{ states('sensor.czerniawa_pm10') }} µg/m³.
          Avoid going outside.
{% endexample %}

{% enddetails %}

## 数据更新

**GIOŚ** 集成每 30 分钟从 GIOŚ 网络服务{% term polling "polling 轮询" %}一次数据。GIOŚ 的服务条款允许每小时下载数据不超过两次，因此无法更改此间隔。

## 已知限制

- 传感器的可用性取决于所选的测量站。并非所有测量站都提供所有污染物或指数的数据。
- GIOŚ 发布新测量数据的频率可能低于每 30 分钟一次，因此连续的{% term polling "polling 轮询" %}可能返回未变化的数据。

## 故障排除

{% details "无法设置集成" %}

### 症状：“无法连接”

当您尝试设置集成时，Home Assistant 显示“无法连接”消息，或者测量站列表无法加载。

#### 描述

Home Assistant 无法访问 GIOŚ 网络服务，或者该网络服务未及时响应。

#### 解决方法

1. 检查 Home Assistant 是否具有可用的互联网连接。
2. 检查 [GIOŚ 网站](https://powietrze.gios.gov.pl/pjp/current)是否可用。该网络服务可能因维护而暂时停用。
3. 稍后重试。

### 症状：“此测量站的传感器数据无效。”

当您选择一个测量站时，Home Assistant 显示“此测量站的传感器数据无效。”消息。

#### 描述

GIOŚ 网络服务未为所选测量站返回任何可用的测量数据。当测量站暂时停止服务时可能会发生这种情况。

#### 解决方法

1. 选择您位置附近的其他测量站。
2. 如果您需要这个特定的测量站，请稍后在该测量站重新发布数据时重试。

{% enddetails %}

{% details "实体不可用" %}

### 症状：测量站的实体变为不可用

测量站的实体显示为不可用，或者 {% my logs title="**Settings** > **System** > **Logs**" %} 中包含有关连接 GIOŚ 网络服务或从中检索数据的消息。

#### 描述

Home Assistant 无法访问 GIOŚ 网络服务，或者该网络服务未为所选测量站返回数据。当 GIOŚ 暂时未发布某种污染物的指数时，单个指数传感器也可能变为不可用。

#### 解决方法

1. 检查 Home Assistant 是否具有可用的互联网连接。
2. 等待下一次数据更新。集成每 30 分钟自动重试一次，当 GIOŚ 网络服务返回数据时，实体将重新变为可用。
3. 如果问题仍然存在，请启用[调试日志记录](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)，下载{% term diagnostics "diagnostics 诊断" %}数据，并将两者一并附在您的问题报告中。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需执行任何额外步骤。

{% include integrations/remove_device_service.md %}
