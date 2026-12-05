---
description: 在 Home Assistant 中直接监控西班牙和葡萄牙的 OMIE 日前电力市场价格。
ha_release: 2026.5
ha_domain: omie
---

[OMIE](https://www.omie.es/en) 是西班牙和葡萄牙日前及日内能源市场的电力市场运营商。**OMIE** {% term integration %} 集成从 OMIE API 获取日前市场价格，并使其在 Home Assistant 中可用。

在 Home Assistant 中获取批发电力价格可以实现多种用例，例如：

- 提前计算电费账单（适用于电价与批发价格挂钩的浮动电价用户）
- 决定是否将本地生产的能源（例如来自太阳能电池板）输出到电网

{% include integrations/config_flow.md %}

## 传感器

**OMIE** 集成每天获取西班牙和葡萄牙的[日前市场](https://www.omie.es/en/mercado-de-electricidad)结果，并将其公开为以下 {% term sensors %} 传感器。

- **葡萄牙现货价格**：葡萄牙当前一刻钟的电力现货价格，单位为 €/kWh。
- **西班牙现货价格**：西班牙当前一刻钟的电力现货价格，单位为 €/kWh。

{% include integrations/actions.md %}

## 数据更新

OMIE 集成在每个一刻钟开始时（按中欧时间）{% term polling polls %} 轮询 OMIE 以获取新数据。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
