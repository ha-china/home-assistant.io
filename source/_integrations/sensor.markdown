---
description: 关于如何在 Home Assistant 中设置传感器的说明。
ha_release: 0.7
ha_domain: sensor
related:
  - docs: /docs/configuration/customizing-entities/
    title: 自定义设备
  - docs: /dashboards/
    title: 仪表盘
---

传感器（sensor）是 Home Assistant 中的一项基础集成。它们监控各种实体的状态和状况。实体可以是很多东西：可以是报告电池电量的运动传感器等物理设备，可以是获取天气温度的 Web 服务，可以是根据你的 GPS 位置计算太阳仰角的内置功能，甚至可以是你自己创建的、用于报告笔记本电脑剩余空间的传感器。这些都是报告不同类型信息的“东西”。

其中一些传感器内置于 Home Assistant，一些在你添加集成时自动创建（参见此[列表](/home-assistant/integrations/#sensor)），还有一些可以手动创建。[Statistics](/home-assistant/integrations/statistics)（统计）和 [Template](/home-assistant/integrations/template)（模板）传感器就是最后一种情况的两个例子。

## 传感器状态

传感器实体的{% term state %}（状态）是它当前的值。传感器的类型决定了 Home Assistant 如何存储该值以及界面如何显示它：

- 数值传感器存储不带单位的数字，例如 `21.5`。界面以你本地的数字格式显示该数字，如果它有单位则连同单位一起显示，例如 **21.5 °C**。
- 时间戳传感器以 UTC 存储日期和时间，例如 `2026-01-01T12:00:00+00:00`。界面以你本地的日期和时间格式显示它。
- 其他传感器存储文本。如果集成对可能的值进行了翻译，界面会显示翻译后的标签，而不是存储的文本。

此外，实体还可以具有以下状态。每一项显示界面标签，后跟存储的状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

## 状态类别（state class）

状态类别告诉 Home Assistant 传感器的值属于哪种类型。Home Assistant 主要用它来为传感器保存{% term "long-term statistics" %}（长期统计），例如你可以在**能源**仪表盘和[统计卡片](/home-assistant/dashboards/statistic/)中看到的内容。

并非每个传感器都有状态类别。具有状态类别的传感器必须以数字作为其状态，因此显示文本或日期的传感器没有状态类别。没有状态类别的传感器没有长期统计。

提供传感器的集成通常会设置状态类别。当你自己创建传感器时，例如使用[模板辅助元素](/home-assistant/integrations/template/)，你可以选择状态类别。在模板中，状态类别是实体的 `state_class` 属性。

共有四种状态类别。每一项显示你在 Home Assistant 界面中看到的名称，后跟 Home Assistant 存储的状态类别。

- **测量值**（`measurement`）：当前时刻的值，例如温度或当前用电功率。
- **测量角度**（`measurement_angle`）：当前时刻的角度，以度为单位，例如风向。
- **总量**（`total`）：可以增减的量，例如充入和放出家用电池的电能。
- **递增总量**（`total_increasing`）：只会增加的量，重置时除外，例如电表。

## 设备类别（device class）

设备类别告诉 Home Assistant 传感器测量的是什么，例如温度或能量。Home Assistant 使用设备类别来选择图标、单位以及值的显示方式。设备类别还决定你可以在哪里使用该传感器，例如在触发器和条件中、在[能源仪表盘](/home-assistant/docs/energy/)上，或作为某个[区域](/home-assistant/docs/organizing/areas/)的温度传感器。如果传感器没有出现在你期望的位置，请检查它的设备类别。

提供传感器的集成会设置设备类别。当你自己创建传感器时，例如使用[模板辅助元素](/home-assistant/integrations/template/)，你可以选择设备类别。

### 自动化和模板中的设备类别

- 自动化：某些设备类别有自己的触发器和条件，例如[温度变化](/home-assistant/triggers/temperature.changed/)。对于你的传感器，这些触发器和条件只列出具有该设备类别的传感器。下面的列表显示了每个设备类别的触发器和条件。
- 模板：设备类别是实体的 `device_class` 属性。请使用存储的值，例如 `temperature`。例如，你可以[按设备类别查找实体](/home-assistant/docs/templating/patterns/#finding-entities-by-device-class)。

### 可用设备类别列表

没有设备类别的传感器是通用传感器。

每一项显示你在 Home Assistant 界面中看到的名称，后跟 Home Assistant 存储的设备类别。描述中列出了该设备类别支持的单位。如果该设备类别有自己的触发器和条件，它们会列在该项下方。

- **绝对湿度**（`absolute_humidity`）：空气中的水蒸气含量，单位为 `g/m³` 或 `mg/m³`。
- **视在功率**（`apparent_power`）：视在功率，单位为 `mVA`、`VA` 或 `kVA`。
- **空气质量指数**（`aqi`）：空气质量指数，无单位。
- **面积**（`area`）：面积，单位为 `m²`、`cm²`、`km²`、`mm²`、`in²`、`ft²`、`yd²`、`mi²`、`ac` 或 `ha`。
- **大气压**（`atmospheric_pressure`）：大气压力，单位为 `mPa`、`Pa`、`hPa`、`kPa`、`bar`、`cbar`、`mbar`、`mmHg`、`inHg`、`inH₂O`、`psi` 或 `atm`。
- **电池**（`battery`）：电池电量，单位为 `%`。
  - 触发器：[电池电量变化](/home-assistant/triggers/battery.level_changed/)、[电池电量越过阈值](/home-assistant/triggers/battery.level_crossed_threshold/)
  - 条件：[电池电量](/home-assistant/conditions/battery.is_level/)
- **血糖浓度**（`blood_glucose_concentration`）：血糖浓度，单位为 `mg/dL` 或 `mmol/L`。
- **二氧化碳**（`carbon_dioxide`）：二氧化碳（CO₂）浓度，单位为 `ppm`。
  - 触发器：[二氧化碳浓度变化](/home-assistant/triggers/air_quality.co2_changed/)、[二氧化碳浓度越过阈值](/home-assistant/triggers/air_quality.co2_crossed_threshold/)
  - 条件：[二氧化碳数值](/home-assistant/conditions/air_quality.is_co2_value/)
- **一氧化碳**（`carbon_monoxide`）：一氧化碳（CO）浓度，单位为 `ppb`、`ppm`、`μg/m³` 或 `mg/m³`。
  - 触发器：[一氧化碳浓度变化](/home-assistant/triggers/air_quality.co_changed/)、[一氧化碳浓度越过阈值](/home-assistant/triggers/air_quality.co_crossed_threshold/)
  - 条件：[一氧化碳数值](/home-assistant/conditions/air_quality.is_co_value/)
- **电导率**（`conductivity`）：电导率，单位为 `S/cm`、`mS/cm` 或 `μS/cm`。
- **电流**（`current`）：电流，单位为 `A`、`mA` 或 `μA`。
- **数据速率**（`data_rate`）：数据速率，单位为 `bit/s`、`kbit/s`、`Mbit/s`、`Gbit/s`、`B/s`、`kB/s`、`MB/s`、`GB/s`、`KiB/s`、`MiB/s` 或 `GiB/s`。
- **数据大小**（`data_size`）：数据大小，单位为 `bit`、`kbit`、`Mbit`、`Gbit`、`B`、`kB`、`MB`、`GB`、`TB`、`PB`、`EB`、`ZB`、`YB`、`KiB`、`MiB`、`GiB`、`TiB`、`PiB`、`EiB`、`ZiB` 或 `YiB`。
- **日期**（`date`）：一个日期。
- **距离**（`distance`）：距离，单位为 `km`、`m`、`cm`、`mm`、`mi`、`nmi`、`yd`、`ft` 或 `in`。
- **时长**（`duration`）：持续时间，单位为 `d`、`h`、`min`、`s`、`ms` 或 `μs`。
- **能量**（`energy`）：能量，单位为 `J`、`kJ`、`MJ`、`GJ`、`mWh`、`Wh`、`kWh`、`MWh`、`GWh`、`TWh`、`cal`、`kcal`、`Mcal`、`Gcal` 或 `thm`。
- **单位距离能量**（`energy_distance`）：每单位距离消耗的能量，单位为 `kWh/100km`、`Wh/km`、`mi/kWh` 或 `km/kWh`。
- **储能**（`energy_storage`）：储存的能量，例如电池中的能量，单位为 `J`、`kJ`、`MJ`、`GJ`、`mWh`、`Wh`、`kWh`、`MWh`、`GWh`、`TWh`、`cal`、`kcal`、`Mcal`、`Gcal` 或 `thm`。
- **传感器**（`enum`）：具有固定文本状态列表的传感器。
- **频率**（`frequency`）：频率，单位为 `mHz`、`Hz`、`kHz`、`MHz` 或 `GHz`。
- **燃气**（`gas`）：燃气用量，单位为 `L`、`m³`、`ft³`、`CCF` 或 `MCF`。
- **湿度**（`humidity`）：空气的相对湿度，单位为 `%`。
  - 触发器：[相对湿度变化](/home-assistant/triggers/humidity.changed/)、[相对湿度越过阈值](/home-assistant/triggers/humidity.crossed_threshold/)
  - 条件：[相对湿度](/home-assistant/conditions/humidity.is_value/)
- **照度**（`illuminance`）：光照强度，单位为 `lx`。
  - 触发器：[照度变化](/home-assistant/triggers/illuminance.changed/)、[照度越过阈值](/home-assistant/triggers/illuminance.crossed_threshold/)
  - 条件：[照度](/home-assistant/conditions/illuminance.is_value/)
- **辐照度**（`irradiance`）：辐照度，例如阳光照射在表面上的功率，单位为 `W/m²` 或 `BTU/(h⋅ft²)`。
- **湿度（水分）**（`moisture`）：物质（如土壤）的含水量，单位为 `%`。
  - 触发器：[含水量变化](/home-assistant/triggers/moisture.changed/)、[含水量越过阈值](/home-assistant/triggers/moisture.crossed_threshold/)
  - 条件：[水分含量](/home-assistant/conditions/moisture.is_value/)
- **货币余额**（`monetary`）：金额。单位是来自 [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217#Active_codes) 的三字母货币代码，例如 `EUR` 或 `USD`，而不是货币符号。
- **二氧化氮**（`nitrogen_dioxide`）：二氧化氮浓度，单位为 `ppb`、`ppm` 或 `μg/m³`。
  - 触发器：[二氧化氮浓度变化](/home-assistant/triggers/air_quality.no2_changed/)、[二氧化氮浓度越过阈值](/home-assistant/triggers/air_quality.no2_crossed_threshold/)
  - 条件：[二氧化氮数值](/home-assistant/conditions/air_quality.is_no2_value/)
- **一氧化氮**（`nitrogen_monoxide`）：一氧化氮浓度，单位为 `ppb` 或 `μg/m³`。
  - 触发器：[一氧化氮浓度变化](/home-assistant/triggers/air_quality.no_changed/)、[一氧化氮浓度越过阈值](/home-assistant/triggers/air_quality.no_crossed_threshold/)
  - 条件：[一氧化氮数值](/home-assistant/conditions/air_quality.is_no_value/)
- **一氧化二氮**（`nitrous_oxide`）：一氧化二氮浓度，单位为 `μg/m³`。
  - 触发器：[一氧化二氮浓度变化](/home-assistant/triggers/air_quality.n2o_changed/)、[一氧化二氮浓度越过阈值](/home-assistant/triggers/air_quality.n2o_crossed_threshold/)
  - 条件：[一氧化二氮数值](/home-assistant/conditions/air_quality.is_n2o_value/)
- **臭氧**（`ozone`）：臭氧浓度，单位为 `ppb`、`ppm` 或 `μg/m³`。
  - 触发器：[臭氧浓度变化](/home-assistant/triggers/air_quality.ozone_changed/)、[臭氧浓度越过阈值](/home-assistant/triggers/air_quality.ozone_crossed_threshold/)
  - 条件：[臭氧数值](/home-assistant/conditions/air_quality.is_ozone_value/)
- **pH**（`ph`）：水溶液的 pH 值，无单位。
- **PM1**（`pm1`）：直径小于 1 微米的颗粒物浓度，单位为 `μg/m³`。
  - 触发器：[PM1 浓度变化](/home-assistant/triggers/air_quality.pm1_changed/)、[PM1 浓度越过阈值](/home-assistant/triggers/air_quality.pm1_crossed_threshold/)
  - 条件：[PM1 数值](/home-assistant/conditions/air_quality.is_pm1_value/)
- **PM2.5**（`pm25`）：直径小于 2.5 微米的颗粒物浓度，单位为 `μg/m³`。
  - 触发器：[PM2.5 浓度变化](/home-assistant/triggers/air_quality.pm25_changed/)、[PM2.5 浓度越过阈值](/home-assistant/triggers/air_quality.pm25_crossed_threshold/)
  - 条件：[PM2.5 数值](/home-assistant/conditions/air_quality.is_pm25_value/)
- **PM4**（`pm4`）：直径小于 4 微米的颗粒物浓度，单位为 `μg/m³`。
  - 触发器：[PM4 浓度变化](/home-assistant/triggers/air_quality.pm4_changed/)、[PM4 浓度越过阈值](/home-assistant/triggers/air_quality.pm4_crossed_threshold/)
  - 条件：[PM4 数值](/home-assistant/conditions/air_quality.is_pm4_value/)
- **PM10**（`pm10`）：直径小于 10 微米的颗粒物浓度，单位为 `μg/m³`。
  - 触发器：[PM10 浓度变化](/home-assistant/triggers/air_quality.pm10_changed/)、[PM10 浓度越过阈值](/home-assistant/triggers/air_quality.pm10_crossed_threshold/)
  - 条件：[PM10 数值](/home-assistant/conditions/air_quality.is_pm10_value/)
- **功率因数**（`power_factor`）：功率因数，无单位或单位为 `%`。
- **功率**（`power`）：功率，单位为 `mW`、`W`、`kW`、`MW`、`GW` 或 `TW`。
  - 触发器：[功率变化](/home-assistant/triggers/power.changed/)、[功率越过阈值](/home-assistant/triggers/power.crossed_threshold/)
  - 条件：[功率数值](/home-assistant/conditions/power.is_value/)
- **降水量**（`precipitation`）：累计降水量，单位为 `cm`、`in` 或 `mm`。
- **降水强度**（`precipitation_intensity`）：降水强度，单位为 `in/d`、`in/h`、`mm/d` 或 `mm/h`。
- **压强**（`pressure`）：压强，单位为 `mPa`、`Pa`、`hPa`、`kPa`、`bar`、`cbar`、`mbar`、`mmHg`、`inHg`、`inH₂O`、`psi` 或 `atm`。
- **氡**（`radon`）：氡浓度，单位为 `Bq/m³` 或 `pCi/L`。
- **无功电能**（`reactive_energy`）：无功电能，单位为 `varh` 或 `kvarh`。
- **无功功率**（`reactive_power`）：无功功率，单位为 `mvar`、`var` 或 `kvar`。
- **信号强度**（`signal_strength`）：信号强度，单位为 `dB` 或 `dBm`。
- **声压**（`sound_pressure`）：声压，单位为 `dB` 或 `dBA`。
- **速度**（`speed`）：速度，单位为 `Beaufort`、`ft/s`、`in/d`、`in/h`、`in/s`、`km/h`、`kn`、`m/min`、`m/s`、`mph`、`mm/d`、`mm/h` 或 `mm/s`。
- **二氧化硫**（`sulphur_dioxide`）：二氧化硫浓度，单位为 `ppb` 或 `μg/m³`。
  - 触发器：[二氧化硫浓度变化](/home-assistant/triggers/air_quality.so2_changed/)、[二氧化硫浓度越过阈值](/home-assistant/triggers/air_quality.so2_crossed_threshold/)
  - 条件：[二氧化硫数值](/home-assistant/conditions/air_quality.is_so2_value/)
- **温度**（`temperature`）：温度，单位为 `°C`、`°F` 或 `K`。
  - 触发器：[温度变化](/home-assistant/triggers/temperature.changed/)、[温度越过阈值](/home-assistant/triggers/temperature.crossed_threshold/)
  - 条件：[温度数值](/home-assistant/conditions/temperature.is_value/)
- **温度差**（`temperature_delta`）：两个温度之间的差值，单位为 `°C`、`°F` 或 `K`。
- **时间戳**（`timestamp`）：日期和时间，例如某事发生的时间。
  - 触发器：[时间](/home-assistant/triggers/time/)
- **运行时间**（`uptime`）：设备上次启动的日期和时间。
- **挥发性有机化合物**（`volatile_organic_compounds`）：挥发性有机化合物浓度，单位为 `μg/m³` 或 `mg/m³`。
  - 触发器：[挥发性有机化合物浓度变化](/home-assistant/triggers/air_quality.voc_changed/)、[挥发性有机化合物浓度越过阈值](/home-assistant/triggers/air_quality.voc_crossed_threshold/)
  - 条件：[挥发性有机化合物数值](/home-assistant/conditions/air_quality.is_voc_value/)
- **挥发性有机化合物比例**（`volatile_organic_compounds_parts`）：挥发性有机化合物的比例，单位为 `ppm` 或 `ppb`。
  - 触发器：[挥发性有机化合物比例变化](/home-assistant/triggers/air_quality.voc_ratio_changed/)、[挥发性有机化合物比例越过阈值](/home-assistant/triggers/air_quality.voc_ratio_crossed_threshold/)
  - 条件：[挥发性有机化合物比例数值](/home-assistant/conditions/air_quality.is_voc_ratio_value/)
- **电压**（`voltage`）：电压，单位为 `V`、`mV`、`μV`、`kV` 或 `MV`。
- **体积**（`volume`）：体积，单位为 `L`、`mL`、`gal`、`fl. oz.`、`m³`、`ft³`、`CCF` 或 `MCF`。
- **体积流量**（`volume_flow_rate`）：体积流量，单位为 `m³/h`、`m³/min`、`m³/s`、`ft³/min`、`L/h`、`L/min`、`L/s`、`gal/d`、`gal/h`、`gal/min` 或 `mL/s`。
- **储存体积**（`volume_storage`）：储存的体积，例如水箱中的体积，单位为 `L`、`mL`、`gal`、`fl. oz.`、`m³`、`ft³`、`CCF` 或 `MCF`。
- **水**（`water`）：用水量，单位为 `L`、`gal`、`m³`、`ft³`、`CCF` 或 `MCF`。
- **重量**（`weight`）：重量，单位为 `kg`、`g`、`mg`、`μg`、`oz`、`lb` 或 `st`。
- **风向**（`wind_direction`）：风向，单位为 `°`。
- **风速**（`wind_speed`）：风速，单位为 `Beaufort`、`ft/s`、`in/s`、`km/h`、`kn`、`m/min`、`m/s`、`mm/s` 或 `mph`。
