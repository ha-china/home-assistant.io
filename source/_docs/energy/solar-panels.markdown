---
title: "集成你的太阳能电池板"
description: "了解如何将太阳能电池板的信息添加到 Home Assistant 家庭能源管理中。"
---

通过将太阳能电池板集成到 Home Assistant 中，深入了解你的能源生产情况。

如果你还设置了[太阳能预测集成（Solar Forecast integration）](/home-assistant/integrations/forecast_solar)，你将能够查看预期的太阳能发电量，并根据计划发电量进行自动化。

<img src='/home-assistant/images/docs/energy/solar.png' alt='Graphic showing energy flowing from the solar panels to Home Assistant and back to the grid.' style='border: 0;box-shadow: none; display: block; max-height: 400px; margin: 0 auto;'>

## 硬件

Home Assistant 需要知道正在产生的能源量。这可以通过多种方式实现。

### 使用 CT 夹钳传感器

{% include energy/ct_clamp.md %}

### 连接到你的逆变器

一些太阳能逆变器具有可供 Home Assistant 读取的 API。

If you add a **Solar production power** sensor, use a single sensor that reports production as a positive value. Solar sources do not have a **Type of power measurement** setting.

### Creating an energy sensor from a power sensor

The Energy dashboard tracks solar production in kWh.
If your inverter or CT clamp only reports power, measured in W or kW, Home Assistant can create the energy sensor for you when you add the power sensor as your solar production.
For the steps, see [Using a power sensor or a flow rate sensor](/home-assistant/docs/energy/faq/#using-a-power-sensor-or-a-flow-rate-sensor).

If you want to choose the sensor settings yourself, create it first with the [Integration (Riemann sum integral)](/home-assistant/integrations/integration/#energy) integration, then add it as your solar production.
[Energy integrations](/home-assistant/integrations/#energy)
