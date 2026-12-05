---
description: 有关如何将 AirTouch 5 空调控制器集成到 Home Assistant 的说明。
ha_release: 2024.2
ha_domain: airtouch5
---

**AirTouch 5** {% term integration %} 允许您控制使用 [AirTouch 5](https://www.airtouch.net.au/smart-air-conditioning/airtouch-5/) 控制器的管道式空调系统。

{% include integrations/config_flow.md %}

## 实体

### 空调（Climate）

该集成将为每台空调机组和每个区域创建一个空调（climate）实体。

### 窗帘（Cover）

每个区域都有一个窗帘（cover）实体来表示风门的状态。

{% note %}

不建议在装有温度传感器的区域手动调节风门，因为 AirTouch 5 会自动控制风门。

{% endnote %}
