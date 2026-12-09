---
description: 将 Hydro-Québec 峰值事件集成到 Home Assistant 的说明。
ha_release: 2026.11
ha_domain: hydroquebec_peak
related:
  - url: https://www.hydroquebec.com/residential/energy-wise/offers-to-save-this-winter/
    title: Hydro-Québec 冬季节省优惠
  - url: https://www.hydroquebec.com/documents-data/open-data/
    title: Hydro-Québec 开放数据
  - url: https://donnees.hydroquebec.com/explore/dataset/evenements-pointe/information/
    title: 峰值需求事件 – 冬季数据集
---

**Hydro-Québec 峰值事件**{% term integration "integration 集成" %}用于跟踪由加拿大魁北克省电力公司 [Hydro-Québec](https://www.hydroquebec.com/) 发布的冬季峰值需求事件（_événements de pointe_）。

峰值事件发生在魁北克的冬季（12 月 1 日至 3 月 31 日）。当寒冷天气导致电力需求升高时，Hydro-Québec 会发布这些事件。参加了峰值节省优惠（例如冬季信用选项或 Rate Flex D）的用户会在这些事件期间减少用电量，作为回报，他们将获得账单抵扣或更低的费率。此集成公开事件时间表，以便您的自动化能够为峰值事件做好准备并作出响应。例如，您可以在事件开始前预热房屋，并在事件进行期间调低恒温器。

该集成使用 [Hydro-Québec 的公开开放数据](https://www.hydroquebec.com/documents-data/open-data/)。它不会连接到您的 Hydro-Québec 账户，也不需要任何凭据。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Offer:
  description: 您所参加的 Hydro-Québec 峰值节省优惠。该列表从 Hydro-Québec 开放数据中获取当前季度的数据，包括住宅和商业优惠。
{% endconfiguration_basic %}

要跟踪多个优惠，请再次添加该集成并选择另一个优惠。每个已配置的优惠都会显示为独立的设备，并拥有自己的一组实体。

## 支持的功能

对于每个已配置的优惠，该集成提供以下实体。事件由 Hydro-Québec 在发生前几小时发布，通常是前一天。

### 二进制传感器

- **峰值事件进行中**
  - **描述**：当峰值事件正在进行时为开启。
- **今日上午峰值事件**和**今日下午峰值事件**
  - **描述**：当今天安排了上午或下午的峰值事件时为开启。适用于具有固定事件时间窗口的住宅优惠，此类优惠中每天变化的只是是否发生事件。
- **明日上午峰值事件**和**明日下午峰值事件**
  - **描述**：当明天安排了上午或下午的峰值事件时为开启。例如，您可以在晚上决定是否在夜间为汽车充电或提前预热。

### 传感器

- **峰值事件开始**
  - **描述**：正在进行的峰值事件或下一个即将发生事件的开始时间。当没有安排事件时，状态为 `unknown`。
- **峰值事件结束**
  - **描述**：正在进行的峰值事件或下一个即将发生事件的结束时间。当没有安排事件时，状态为 `unknown`。

## Hydro-Québec 峰值事件自动化示例

### 自动化：在峰值事件前后运行动作

此蓝图在三个时刻运行动作：峰值事件开始前的可配置时间、事件开始时以及事件结束时。例如，自动化可以在事件开始前预热房屋，在事件开始时调低恒温器，并在事件结束时恢复正常温度。Hydro-Québec 建议在事件开始前约两小时进行预热。

{% blueprint_example blueprint="hydroquebec_peak/peak_event_actions.yaml" %}

## 数据更新

该集成每 15 分钟{% term polling "polling 轮询" %}一次 Hydro-Québec 的开放数据。在两次更新之间，当事件开始或结束时以及午夜时分，实体也会自动刷新，以确保信息保持最新。

## 已知限制

- 事件的可用性、时间和提前期完全由 Hydro-Québec 决定。该集成按发布的数据进行显示。在冬季（12 月至 3 月）之外，大多数优惠不会发布任何事件。
- 此集成仅涵盖 Hydro-Québec 峰值事件。它与 Hilo 需求响应计划无关，后者是一项独立的服务，有自己的资格要求和时间安排。
- 该集成仅提供事件时间表。它不会报告您的用电量或您获得的抵扣；这些信息可在您的 Hydro-Québec 账户中查看。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
