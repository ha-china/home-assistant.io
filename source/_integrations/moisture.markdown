---
description: 此集成提供与湿度（moisture）相关的自动化触发器和条件。
ha_release: 2026.4
ha_domain: moisture
---

此 {% term integration %} 为具有湿度（moisture）设备类别的二进制传感器、传感器和数字实体提供自动化触发器和条件。此集成没有配置选项。

## 湿度（moisture）与湿度（humidity）

moisture 和 humidity 集成都与水有关，但它们适用于不同的方面：

- **Moisture（水分）** 描述存在于表面之上或之中的水。它涵盖干湿检测（例如漏水传感器报告水槽下有水）以及材料的含水量（例如土壤传感器报告花盆中土壤的湿润程度）。水分传感器有两种形式：
  - **二进制水分传感器**（具有 moisture 设备类别的 `binary_sensor` 实体）仅报告**湿**或**干**，例如漏水传感器。
  - **数值型水分传感器**（具有 moisture 设备类别的 `sensor` 实体）以百分比形式报告含水量，例如土壤湿度探头。
- **Humidity（空气湿度）** 描述空气中的水蒸气。气候设备、加湿器、天气传感器和专用湿度传感器以相对湿度百分比的形式报告它。对于基于空气湿度的自动化，请改用 [Humidity 集成](/home-assistant/integrations/humidity/)。

如果您要对表面之上或之中的水做出反应（漏水、土壤、海绵），请使用 **moisture** 触发器和条件。如果您要对房间内空气的潮湿程度做出反应，请使用 **humidity**。

{% include integrations/triggers.md %}

{% include integrations/conditions.md %}
