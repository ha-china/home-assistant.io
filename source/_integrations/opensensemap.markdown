---
description: 在 Home Assistant 中设置 openSenseMap 传感器的说明。
ha_release: 0.85
ha_domain: opensensemap
---

**openSenseMap** {% term integration %} 集成会查询 [openSenseMap.org](https://opensensemap.org/) 的开放数据 API，以监测传感器站发布的测量数据。

## 设置

要查找站点（station）的 ID，请在 [openSenseMap](https://opensensemap.org/) 上打开该站点，并复制 URL 的最后一段——例如，[https://opensensemap.org/explore/5b450e565dc1ec001bf7cd1d](https://opensensemap.org/explore/5b450e565dc1ec001bf7cd1d) 中的 `5b450e565dc1ec001bf7cd1d`。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Station ID:
  description: 要监测的 openSenseMap 站点的 ID。
{% endconfiguration_basic %}

## 传感器

系统会为该站点报告的以下每项测量数据创建一个传感器实体（entity）：

- **PM1**：粒径小于 1 µm 的颗粒物（µg/m³）
- **PM2.5**：粒径小于 2.5 µm 的颗粒物（µg/m³）
- **PM10**：粒径小于 10 µm 的颗粒物（µg/m³）
- **温度**
- **湿度**（%）
- **大气压**
- **照度**（lx）
- **风速**
- **风向**（°）

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
