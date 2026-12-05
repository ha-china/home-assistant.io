---
title: "集成你的太阳能电池板"
description: "了解如何将太阳能电池板的信息添加到 Home Assistant 家庭能源管理中。"
---

通过将太阳能电池板集成到 Home Assistant 中，深入了解你的能源生产情况。

如果你还设置了[太阳能预测集成（Solar Forecast integration）](/integrations/forecast_solar)，你将能够查看预期的太阳能发电量，并根据计划发电量进行自动化。

<img src='/images/docs/energy/solar.png' alt='Graphic showing energy flowing from the solar panels to Home Assistant and back to the grid.' style='border: 0;box-shadow: none; display: block; max-height: 400px; margin: 0 auto;'>

## 硬件

Home Assistant 需要知道正在产生的能源量。这可以通过多种方式实现。

### 使用 CT 夹钳传感器

{% include energy/ct_clamp.md %}

### 连接到你的逆变器

一些太阳能逆变器具有可供 Home Assistant 读取的 API。

[能源集成](/integrations/#energy)
