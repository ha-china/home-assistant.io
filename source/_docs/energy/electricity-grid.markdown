---
title: "将你的电网接入 Home Assistant"
description: "了解如何将电网相关信息添加到 Home Assistant 家庭能源管理中。"
---

能源管理的核心在于了解你消耗了多少能源、能源来自哪里以及去向何处。

几乎所有房屋都连接到电网，由电网提供家庭所需的能源。能源使用量由你的电表记录，并由你的能源供应商向你计费。能源价格可能因时段而异，或随市场价格波动。

<img src='/home-assistant/images/docs/energy/grid.png' alt='Graphic showing energy flowing from the grid to Home Assistant.' style='border: 0;box-shadow: none; display: block; max-height: 400px; margin: 0 auto;'>

## 费率

能源公司按一天中的不同时段划分能源价格的做法已变得很流行；这样做是为了激励消费者将用电需求转移到电网负载较低的时段。这些时段通常被称为高峰（Peak）和低谷（Off-Peak）。它们分别对应所有人都在用电的时段（高峰）和能源充足却无人使用的时段（低谷）。因此，高峰时段的能源比低谷时段更贵。

如果你想将能源使用量按多个费率拆分，请[阅读此文](/home-assistant/docs/energy/faq/#split-consumption-by-tariffs)。

## 硬件

Home Assistant 需要知道流经你电表的能源总量。这些数据可以通过多种方式进行追踪。

### 连接到你的电表

获取这些数据的最佳方式是直接从位于房屋与电网之间的电表读取。在某些国家，这些电表包含标准化的本地读取信息的方式。

#### 通过 P1 端口连接

P1 端口是荷兰、比利时和卢森堡的一种标准化端口。P1 读取器可以连接到该端口并接收实时信息。

我们与创作者 [Marcel Zuidwijk](https://www.zuidwijk.com) 合作开发了 [SlimmeLezer+](https://www.zuidwijk.com/product/slimmelezer-plus/)。这是一款价格实惠的 P1 读取器，由 [ESPHome](https://esphome.io) 驱动，可以将这些信息无缝集成到 Home Assistant 中。它在其[网站](https://www.zuidwijk.com/product/slimmelezer-plus/)上销售，固件在 [GitHub](https://github.com/zuidwijk/dsmr) 上开源。

![Photo of SlimmeLezer attached to a smart electricity meter](/home-assistant/images/docs/energy/slimmelezer.jpg)

#### 通过 Zigbee Energy Profile 连接

Zigbee Energy Profile 是一种无线能源标准，用于提供有关用电量的实时信息。该标准在美国、英国、加拿大和澳大利亚的部分电表中可用。这不是 Home Assistant 所实现的“普通”Zigbee，而是需要特殊的认证硬件，并且通常需要由你的能源供应商来配置 Zigbee 连接。因此，如果你的能源供应商支持此功能，他们会提供一份当前支持的硬件列表。

[Rainforest Automation Eagle](/home-assistant/integrations/rainforest_eagle) 就是实现此标准的设备之一，它支持本地 API 并与 Home Assistant 兼容。

#### 通过脉冲计数器读取电表

许多电表（包括较旧的电表）都有一个 LED，每当有电能通过时就会闪烁。例如，每次闪烁代表 1/1000 千瓦时。通过监测闪烁之间的时间间隔，就可以确定能源消耗量。

我们开发了 [Home Assistant Glow](https://github.com/klaasnicolaas/home-assistant-glow)，这是一个由 ESPHome 的[脉冲计量传感器](https://esphome.io/components/sensor/pulse_meter/)驱动的开源解决方案。你只需将它放在电表活动 LED 的上方，它就能将你的用电量带入 Home Assistant。

![Photo of Home Assistant Glow attached to an electricity meter](/home-assistant/images/docs/energy/home-assistant-glow.jpg)

#### 通过 IEC62056-21 读取电表

IEC62056-21 是一种常见协议，不仅适用于电表。它使用红外端口读取数据。
[Aquaticus](https://github.com/aquaticus) 创建了一个用于读取这些数据的 [ESPHome 组件](https://community.home-assistant.io/t/555236)。[PiggyMeter](https://aquaticus.info/meter.html) 是一个完整的项目，便于安装。
![Photo of PiggyMeter attached to an electricity meter](https://aquaticus.info/_images/meter_and_probe.png)

#### 使用（Smart Message Language）接口

在德国等国家，通常使用 SML（Smart Message Language）。ESPHome 的 [SML (Smart Message Language)](https://esphome.io/components/sml/) 是集成它的一种方式。如果你更倾向于通过 MQTT 集成，[sml2mqtt](https://github.com/spacemanspiff2007/sml2mqtt) 是另一个开源选择。

#### 使用 AI-on-the-edge-device 读取电表

[AI-on-the-edge-device](https://github.com/jomjol/AI-on-the-edge-device) 是一个运行在 ESP32-CAM 上的项目，可以通过 MQTT 的 Home Assistant 发现功能完全集成到 Home Assistant 中。它将你的燃气/水/电表读数数字化，并以多种方式提供数据。

![Photo of the AI-on-the-edge-device Workflow](/home-assistant/images/docs/energy/ai-on-the-edge-device.jpg)

#### 通过 RTL-SDR 无线读取电表

{% include energy/rtl_sdr.md %}

### 使用 CT 钳形传感器

{% include energy/ct_clamp.md %}

### 由能源供应商提供的数据

一些能源供应商提供集成，可以向 Home Assistant 提供实时或历史能源使用数据。

历史使用数据可能会有几天的延迟，具体取决于你的供应商。如果能源仪表盘今天没有数据，请选择你的供应商已发布数据的较早日期。

### 手动集成

如果你手动集成传感器，例如使用 [MQTT](/home-assistant/integrations/mqtt) 或 [Template](/home-assistant/integrations/template) 集成：请确保为这些传感器设置并提供 `device_class`、`state_class` 和 `unit_of_measurement`。

### Creating an energy sensor from a power sensor

A grid connection needs energy sensors, measured in kWh.
If your meter or CT clamp only reports power, measured in W or kW, you can calculate energy from it with the [Integration (Riemann sum integral)](/home-assistant/integrations/integration/#energy) integration.

1. Go to {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %} and select **Create helper**.
2. Select **Integral sensor**.
3. For **Input sensor**, select your power sensor.
4. Set **Metric prefix** to **k** and **Time unit** to **Hours**, so the result is in kWh.
5. Select **Submit**, then add the new sensor to your grid connection.

The new sensor starts counting when you create it, so earlier values are not included.

Each energy sensor needs a power sensor that only reports positive values.
If your power sensor is positive when importing and negative when exporting, first split it into two positive power sensors, for example with [template sensors](/home-assistant/integrations/template/).
Then create one energy sensor for energy consumed from the grid and one for energy returned to the grid.
For details on the sign, see [power measurement sign conventions](/home-assistant/docs/energy/faq/#power-measurement-sign-conventions).

## Add the data to the Energy dashboard

一旦你的能源数据在 Home Assistant 中可用，就可以将其添加到能源仪表盘：

1. Go to **Settings** > **Dashboards** > **Energy**.
2. Under **Electricity grid**, select **Add grid connection**.
3. Select the statistic that represents the energy consumed from the grid.
4. If applicable, also select the statistic for energy returned to the grid.
5. Optional: enter a **Display name** for the grid connection. If you leave it empty, each selected statistic is shown with its own name.
6. Optional: to show real-time power on the dashboard, set **Type of power measurement** and select your power sensor or sensors. If you select **Two sensors**, select one sensor for **Power imported from grid** and one for **Power exported to grid**.
   For details, see [power measurement sign conventions](/docs/energy/faq/#power-measurement-sign-conventions).
7. Save the grid connection.

只有兼容的统计项可供选择。这些统计项可以来自传感器实体，也可以由集成直接提供。由集成直接提供的统计项不会作为传感器实体显示在其集成页面上，但你可以在能源仪表盘配置中选择它们。

对于提供历史使用统计数据的集成，请选择该集成文档中描述的消耗统计项。集成页面上显示的账单汇总和使用预测有不同的用途。

功率传感器为仪表盘添加实时和历史功率视图。能源总量在没有它的情况下也能正常工作。

如果你的能源供应商使用多个费率，请为每个费率添加一个电网连接，每个连接都有各自的能源消耗统计项，以及（如适用）能源回馈统计项。由于功率传感器测量的是你的整个电表，你只需将其添加到其中一个连接即可。同一个功率传感器不能用于多个电网连接。

### 故障排除

如果你无法在电网消耗下拉菜单中选择你的能源或功率传感器，请确保其数值已在记录器（Recorder）设置中被记录。

[能源集成](/home-assistant/integrations/#energy)

_免责声明：本页面上的某些链接是帮助支持 Home Assistant 项目的联盟营销链接。_
