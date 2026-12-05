---
description: 在 Home Assistant 中设置 PVPC Hourly Pricing 传感器的说明。
ha_release: '0.108'
ha_domain: pvpc_hourly_pricing
---

此{% term integration %}使用官方 API 从 <https://www.esios.ree.es/en/pvpc> 获取西班牙的分时电价。

具体来说，它显示当前的__有效能源计费价格（FEU）__（单位为 €/kWh），这是适用于合同功率不超过 15 kW 且处于 PVPC（小型消费者自愿价格，Voluntary Price for Small Consumer）机制下的消费者电费账单中的能源分时价格。

它包含接入费中的能源部分、各种收费以及生产成本。不包含税费。除休达（Ceuta）和梅利利亚（Melilla）两座城市的价格略有不同外，无论时区如何，整个西班牙境内的分时电价和能源时段都是相同的。请在[有效能源计费价格](https://www.esios.ree.es/en/embed/active-energy-invoicing-price-pvpc)页面查看数据。

更多信息请访问 <https://www.cnmc.es/en/> 和 <https://www.omie.es/en/>

## 配置

要配置 PVPC Hourly Pricing，请通过配置界面中的集成面板进行设置。

在设置过程中，请根据您在西班牙的地理位置，选择两种可用电价之一：

- `2.0TD`，适用于半岛、巴利阿里群岛和加那利群岛。
- `2.0TD (Ceuta/Melilla)`，适用于休达和梅利利亚两座城市。

同时请设置新 2.0TD 电价下适用的两个功率时段的合同功率（单位为 kW）（一个对应 P1/P2，另一个对应谷时段 P3），以便将您的可用电力功率显示为传感器属性。

如果您在 2021-06-01 电价变更后未做任何更改，则两个功率值相同，且与您现有合同中的功率一致。

要从 ESIOS API 访问额外的价格传感器，例如**自发自用余电**的价格，或开放市场的电价（如果您的供电商会以此作为其定价的参考，这会很有用），
您必须通过[访问令牌申请表单](https://www.esios.ree.es/en/token)**申请个人令牌**。
然后，为此集成启用 API Token 选项。

您可以设置该集成 2 次；每个地理区域各一次。为此，请在{% my integrations title="**Settings** > **Devices & services" %}下的集成面板中重新添加它们。
您可以随时在集成选项中更改配置。

{% note %}
该传感器提供的是所消耗能源的分时价格，但能源的可变成本只是构成电费账单的因素之一：

- 合同功率的固定成本
- 所消耗能源的固定成本
- 所消耗能源的可变成本（即传感器的数值）
- 其他固定费用，例如电表的租金
- 应用的多种税费
{% endnote %}
