---
description: 关于如何使用 Home Assistant 管理 Number（数字）实体的说明。
ha_release: 2020.12
ha_domain: number
related:
  - docs: /docs/configuration/customizing-entities/
    title: 自定义设备
  - docs: /dashboards/
    title: 仪表盘
---

跟踪您环境中的 `number`（数字）实体及其状态，并允许您控制它们。此集成允许其他集成获取用户在某个范围内输入的值。

{% include integrations/building_block_integration.md %}

如果您正在寻找创建数字实体的方法，请查看 [Number 辅助元素](/home-assistant/integrations/input_number)。

## Number 状态

数字实体的状态是一个数字，存储时不带单位，例如 `21.5`。Home Assistant 界面会以您本地的数字格式显示该数字，如果它有单位，还会显示单位，例如 **21.5 °C**。

此外，该实体还可以具有以下状态。每一项显示界面标签，后跟存储的状态：

- **不可用**（`unavailable`）：该实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

## 设备类别

设备类别告诉 Home Assistant 一个数字代表什么，例如温度或时长。Home Assistant 使用设备类别来选择图标、默认名称、可供选择的单位，以及数值的显示方式。设备类别还决定您是否可以将该数字用作该测量的触发器和条件中的阈值。

提供该数字的集成会设置设备类别。当您使用[模板辅助元素](/home-assistant/integrations/template/)自行创建数字时，由您选择设备类别。

### 自动化和模板中的设备类别

- 自动化：针对特定测量（例如[温度越过阈值](/home-assistant/triggers/temperature.crossed_threshold/)）的触发器和条件，只接受具有匹配设备类别的数字作为阈值。
- 模板：设备类别是实体的 `device_class` 属性。使用存储的值，例如 `temperature`。例如，您可以[按设备类别查找实体](/home-assistant/docs/templating/patterns/#finding-entities-by-device-class)。

### 可用设备类别列表

没有设备类别的数字是一个通用数字。

每一项显示您在 Home Assistant 界面中看到的名称，后跟 Home Assistant 存储的设备类别。描述中列出了该设备类别支持的单位。

- **绝对湿度**（`absolute_humidity`）：空气中的水蒸气含量，单位为 `g/m³` 或 `mg/m³`。
- **视在功率**（`apparent_power`）：视在功率，单位为 `mVA`、`VA` 或 `kVA`。
- **空气质量指数**（`aqi`）：空气质量指数，无单位。
- **面积**（`area`）：面积，单位为 `m²`、`cm²`、`km²`、`mm²`、`in²`、`ft²`、`yd²`、`mi²`、`ac` 或 `ha`。
- **大气压**（`atmospheric_pressure`）：大气压力，单位为 `mPa`、`Pa`、`hPa`、`kPa`、`bar`、`cbar`、`mbar`、`mmHg`、`inHg`、`inH₂O`、`psi` 或 `atm`。
- **电池**（`battery`）：电池电量，单位为 `%`。
- **血糖浓度**（`blood_glucose_concentration`）：血糖浓度，单位为 `mg/dL` 或 `mmol/L`。
- **二氧化碳**（`carbon_dioxide`）：二氧化碳（CO₂）浓度，单位为 `ppm`。
- **一氧化碳**（`carbon_monoxide`）：一氧化碳（CO）浓度，单位为 `ppb`、`ppm`、`μg/m³` 或 `mg/m³`。
- **电导率**（`conductivity`）：电导率，单位为 `S/cm`、`mS/cm` 或 `μS/cm`。
- **电流**（`current`）：电流，单位为 `A`、`mA` 或 `μA`。
- **数据速率**（`data_rate`）：数据速率，单位为 `bit/s`、`kbit/s`、`Mbit/s`、`Gbit/s`、`B/s`、`kB/s`、`MB/s`、`GB/s`、`KiB/s`、`MiB/s` 或 `GiB/s`。
- **数据大小**（`data_size`）：数据大小，单位为 `bit`、`kbit`、`Mbit`、`Gbit`、`B`、`kB`、`MB`、`GB`、`TB`、`PB`、`EB`、`ZB`、`YB`、`KiB`、`MiB`、`GiB`、`TiB`、`PiB`、`EiB`、`ZiB` 或 `YiB`。
- **距离**（`distance`）：距离，单位为 `km`、`m`、`cm`、`mm`、`mi`、`nmi`、`yd`、`ft` 或 `in`。
- **时长**（`duration`）：持续时间，单位为 `d`、`h`、`min`、`s`、`ms` 或 `μs`。
- **能量**（`energy`）：能量，单位为 `J`、`kJ`、`MJ`、`GJ`、`mWh`、`Wh`、`kWh`、`MWh`、`GWh`、`TWh`、`cal`、`kcal`、`Mcal`、`Gcal` 或 `thm`。
- **单位距离能耗**（`energy_distance`）：每单位距离消耗的能量，单位为 `kWh/100km`、`Wh/km`、`mi/kWh` 或 `km/kWh`。
- **储能**（`energy_storage`）：储存的能量，例如电池中的能量，单位为 `J`、`kJ`、`MJ`、`GJ`、`mWh`、`Wh`、`kWh`、`MWh`、`GWh`、`TWh`、`cal`、`kcal`、`Mcal`、`Gcal` 或 `thm`。
- **频率**（`frequency`）：频率，单位为 `mHz`、`Hz`、`kHz`、`MHz` 或 `GHz`。
- **燃气**（`gas`）：燃气体积，单位为 `L`、`m³`、`ft³`、`CCF` 或 `MCF`。
- **湿度**（`humidity`）：空气的相对湿度，单位为 `%`。
- **照度**（`illuminance`）：光照强度，单位为 `lx`。
- **辐照度**（`irradiance`）：辐照度，例如阳光照射在表面上的功率，单位为 `W/m²` 或 `BTU/(h⋅ft²)`。
- **水分**（`moisture`）：物质（如土壤）的含水量，单位为 `%`。
- **货币余额**（`monetary`）：金额。单位是来自 [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217#Active_codes) 的三字母货币代码，例如 `EUR` 或 `USD`，而不是货币符号。
- **二氧化氮**（`nitrogen_dioxide`）：二氧化氮浓度，单位为 `ppb`、`ppm` 或 `μg/m³`。
- **一氧化氮**（`nitrogen_monoxide`）：一氧化氮浓度，单位为 `ppb` 或 `μg/m³`。
- **一氧化二氮**（`nitrous_oxide`）：一氧化二氮浓度，单位为 `μg/m³`。
- **臭氧**（`ozone`）：臭氧浓度，单位为 `ppb`、`ppm` 或 `μg/m³`。
- **pH**（`ph`）：水溶液的 pH 值，无单位。
- **PM1**（`pm1`）：直径小于 1 微米的颗粒物浓度，单位为 `μg/m³`。
- **PM2.5**（`pm25`）：直径小于 2.5 微米的颗粒物浓度，单位为 `μg/m³`。
- **PM4**（`pm4`）：直径小于 4 微米的颗粒物浓度，单位为 `μg/m³`。
- **PM10**（`pm10`）：直径小于 10 微米的颗粒物浓度，单位为 `μg/m³`。
- **功率因数**（`power_factor`）：功率因数，无单位或单位为 `%`。
- **功率**（`power`）：功率，单位为 `mW`、`W`、`kW`、`MW`、`GW` 或 `TW`。
- **降水量**（`precipitation`）：累积降水量，单位为 `cm`、`in` 或 `mm`。
- **降水强度**（`precipitation_intensity`）：降水强度，单位为 `in/d`、`in/h`、`mm/d` 或 `mm/h`。
- **压强**（`pressure`）：压力，单位为 `mPa`、`Pa`、`hPa`、`kPa`、`bar`、`cbar`、`mbar`、`mmHg`、`inHg`、`inH₂O`、`psi` 或 `atm`。
- **氡**（`radon`）：氡浓度，单位为 `Bq/m³` 或 `pCi/L`。
- **无功电能**（`reactive_energy`）：无功电能，单位为 `varh` 或 `kvarh`。
- **无功功率**（`reactive_power`）：无功功率，单位为 `mvar`、`var` 或 `kvar`。
- **信号强度**（`signal_strength`）：信号强度，单位为 `dB` 或 `dBm`。
- **声压**（`sound_pressure`）：声压，单位为 `dB` 或 `dBA`。
- **速度**（`speed`）：速度，单位为 `Beaufort`、`ft/s`、`in/d`、`in/h`、`in/s`、`km/h`、`kn`、`m/min`、`m/s`、`mph`、`mm/d`、`mm/h` 或 `mm/s`。
- **二氧化硫**（`sulphur_dioxide`）：二氧化硫浓度，单位为 `ppb` 或 `μg/m³`。
- **温度**（`temperature`）：温度，单位为 `°C`、`°F` 或 `K`。
- **温差**（`temperature_delta`）：两个温度之间的差值，单位为 `°C`、`°F` 或 `K`。
- **挥发性有机化合物**（`volatile_organic_compounds`）：挥发性有机化合物浓度，单位为 `μg/m³` 或 `mg/m³`。
- **挥发性有机化合物比例**（`volatile_organic_compounds_parts`）：挥发性有机化合物的比例，单位为 `ppm` 或 `ppb`。
- **电压**（`voltage`）：电压，单位为 `V`、`mV`、`μV`、`kV` 或 `MV`。
- **体积**（`volume`）：体积，单位为 `L`、`mL`、`gal`、`fl. oz.`、`m³`、`ft³`、`CCF` 或 `MCF`。
- **体积流量**（`volume_flow_rate`）：体积流量，单位为 `m³/h`、`m³/min`、`m³/s`、`ft³/min`、`L/h`、`L/min`、`L/s`、`gal/d`、`gal/h`、`gal/min` 或 `mL/s`。
- **储存体积**（`volume_storage`）：储存的体积，例如水箱中的体积，单位为 `L`、`mL`、`gal`、`fl. oz.`、`m³`、`ft³`、`CCF` 或 `MCF`。
- **水**（`water`）：用水量，单位为 `L`、`gal`、`m³`、`ft³`、`CCF` 或 `MCF`。
- **重量**（`weight`）：重量，单位为 `kg`、`g`、`mg`、`μg`、`oz`、`lb` 或 `st`。
- **风向**（`wind_direction`）：风向，单位为 `°`。
- **风速**（`wind_speed`）：风速，单位为 `Beaufort`、`ft/s`、`in/s`、`km/h`、`kn`、`m/min`、`m/s`、`mm/s` 或 `mph`。

{% include integrations/actions.md %}
