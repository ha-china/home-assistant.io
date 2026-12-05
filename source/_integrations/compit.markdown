---
description: 在 Home Assistant 中集成 Compit 设备的说明。
ha_release: '2025.10'
ha_domain: compit
---

**Compit** {% term integration %} 集成可将空调、通风和供暖控制器集成到 Home Assistant 中。你需要一个 Compit iNext 账户，可在 [inext.compit.pl](https://inext.compit.pl) 注册。

## 前提条件

1. 在 [inext.compit.pl](https://inext.compit.pl) 上创建账户。
2. 在账户中配置你的 Compit 设备。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Username:
    description: "你的 Compit iNext 账户的用户名。"
Password:
    description: "你的 Compit iNext 账户的密码。"
{% endconfiguration_basic %}

## 支持的设备

此集成支持大多数 Compit 设备型号，涵盖温控器、控制器和传感器。

### 温控器

- [Nano Color](https://compit.pl/produkty/termostaty-pokojowe/8-termostat-pokojowy-nano-color.html?ic=1) – 室内温控器
- [Nano Color 2](https://compit.pl/produkty/termostaty-pokojowe/88-termostat-pokojowy-nano-color-2.html?ic=1) – 室内温控器
- [Nano One](https://compit.pl/produkty/termostaty-pokojowe/24-termostat-pokojowy-nano-one.html?ic=1) – 室内温控器

### 控制器

- [AF-1](https://compit.pl/produkty/osprzet/91-af-1.html?ic=1) – 防冻系统
- [BioMax742](https://compit.pl/dokumenty-do-pobrania/sterowniki-do-kot%C5%82%C3%B2w-dokumenty-do-pobrania/category/50-sterownik-kot%C5%82a-pelletowego-biomax-742.html?download=90:sterownik-kot%C5%82a-pelletowego-biomax-742-wersja-u7) – 颗粒燃料锅炉控制器
- [BioMax775](https://compit.pl/dokumenty-do-pobrania/sterowniki-do-kot%C5%82%C3%B3w-dokumenty-do-pobrania/category/126-sterownik-kotla-pelletowego-biomax-775.html?download=313:sterownik-kotla-pelletowego-biomax-775-wersja-7)、BioMax772 – 颗粒燃料锅炉控制器
- [BWC310](https://compit.pl/produkty/sterowniki-ogrzewania-podlogowego/40-sterownik-ogrzewania-podlogowego-l2.html?ic=1) – 混水阀控制器
- [COMBO](https://compit.pl/produkty/osprzet/92-combo.html?ic=1) – 组合模块
- [EL750](https://compit.pl/produkty/sterowniki-do-kotlow/73-sterownik-kotla-elektrycznego-el750-1.html?ic=1) – 电锅炉控制器
- [L2](https://compit.pl/produkty/sterowniki-ogrzewania-podlogowego/40-sterownik-ogrzewania-podlogowego-l2.html?ic=1) – 地暖控制器
- [R350.CWU](https://compit.pl/produkty/sterowniki-uniwerslane/78-sterownik-do-podgrzewania-wody-r350-cwu.html?ic=1) – 通用控制器
- [R350 T3](https://compit.pl/produkty/sterowniki-instalacji/42-dwustopniowy-sterownik-temperatury-regulator-pi-regulator-krokowy-sterowanie-3-punktowe-r350-07.html?ic=1) – 通用控制器
- [R350.M](https://compit.pl/produkty/sterowniki-uniwerslane/85-pogodowy-regulator-temperatury-obiegu-grzewczego-z-mieszaczem-r350m.html?ic=1) – 通用控制器
- [R377B](https://compit.pl/produkty/sterowniki-pomp-ciepla/86-sterownik-kaskady-pomp-ciepla-r377-wersja-2.html) – 热泵级联控制器
- [R470](https://compit.pl/produkty/sterowniki-pomp-ciepla/10-sterownik-pompy-ciepla-r470-one.html?ic=1)、R480 – 热泵控制器
- [R490](https://compit.pl/produkty/sterowniki-pomp-ciepla/12-sterownik-pompy-ciepla-R490-one.html?ic=1) – 热泵控制器
- [R770RS](https://compit.pl/produkty/sterowniki-do-kotlow/83-pogodowy-regulator-kotla-retortowego-i-instalacji-grzewczej-r771-2.html?ic=1)、[R771RS](https://compit.pl/produkty/sterowniki-do-kotlow/83-pogodowy-regulator-kotla-retortowego-i-instalacji-grzewczej-r771-2.html?ic=1) – 锅炉控制器
- [R810](https://compit.pl/produkty/sterowniki-instalacji/43-pogodowy-regulator-temperatury-obiegu-grzewczego-r810.html?ic=1) – 供暖回路控制器
- [R900](https://compit.pl/produkty/sterowniki-pomp-ciepla/89-r900.html?ic=1) – 热泵控制器
- [SolarComp951](https://compit.pl/produkty/regulatory-solarne/22-sterownik-ukladu-solarnego-solarcomp-951.html) – 太阳能系统控制器
- [SolarComp971](https://compit.pl/produkty/regulatory-solarne/23-sterownik-ukladu-solarnego-z-pwm-solarcomp-971.html) – 太阳能系统控制器
- [SolarComp971C](https://compit.pl/produkty/regulatory-solarne/70-sterownik-ukladu-solarnego-z-pwm-solarcomp-971c.html) – 太阳能系统控制器

### 传感器

- [SHC](https://compit.pl/produkty/osprzet/67-czujnik-stezenia-dwutlenku-wegla-wilgotnosci-i-temperatury-w-pomieszczeniach-shc.html?ic=1) – CO₂、湿度和温度传感器
- [SPM](https://compit.pl/produkty/osprzet/87-czujnik-jakosci-powietrza-spm.html?ic=1) – 空气质量传感器

{% note %}
当 SPM 传感器连接到 Nano Color 温控器时，在 Home Assistant 中显示为 `SPM - Nano Color`。当连接到 Nano Color 2 温控器时，显示为 `SPM - Nano Color 2`。
{% endnote %}

## 支持的功能

**Compit** 集成提供以下实体。

### 传感器

该集成根据设备型号提供多种传感器。以下是可用传感器的完整列表以及支持它们的设备。

{% note %}
当 SPM 传感器连接到 Nano Color 温控器时，在 Home Assistant 中显示为 `SPM - Nano Color`。当连接到 Nano Color 2 温控器时，显示为 `SPM - Nano Color 2`。
{% endnote %}

#### 温度传感器

- **室外温度**
  - **描述**：当前室外温度。
  - **适用设备**：
    - R810（供暖回路控制器）
    - R350 T3（通用控制器）
    - Nano Color（室内温控器）
    - CO2 SHC（CO₂、湿度和温度传感器）
    - R470（热泵控制器）
    - BioMax742（颗粒燃料锅炉控制器）
    - R350.CWU（通用控制器）
    - BioMax772（颗粒燃料锅炉控制器）
    - R770RS / R771RS（锅炉控制器）
    - BioMax775（颗粒燃料锅炉控制器）
    - R350.M（通用控制器）
    - Nano Color 2（室内温控器）
    - R900（热泵控制器）
    - SPM（空气质量传感器）
    - AF-1（防冻系统）

- **锅炉温度**
  - **描述**：锅炉当前温度。
  - **适用设备**：
    - BioMax742（颗粒燃料锅炉控制器）
    - BioMax772（颗粒燃料锅炉控制器）
    - R770RS / R771RS（锅炉控制器）
    - BioMax775（颗粒燃料锅炉控制器）
    - EL750（电锅炉控制器）

- **计算所得供暖温度**
  - **描述**：计算得出的目标供暖温度。
  - **适用设备**：R810（供暖回路控制器）、BWC310（混水阀控制器）

- **目标供暖温度**
  - **描述**：目标供暖温度设定值。
  - **适用设备**：R810（供暖回路控制器）、BWC310（混水阀控制器）

- **回水温度**
  - **描述**：回水回路的温度。
  - **适用设备**：R810（供暖回路控制器）、AF-1（防冻系统）

- **计算所得目标温度**
  - **描述**：为系统计算得出的目标温度。
  - **适用设备**：R350 T3（通用控制器）、R350.CWU（通用控制器）

- **回路目标温度**
  - **描述**：供暖回路的目标温度。
  - **适用设备**：R350 T3（通用控制器）

- **混水温度**
  - **描述**：混水阀处的温度。
  - **适用设备**：R350 T3（通用控制器）、R350.M（通用控制器）

- **混水温度区域 1**
  - **描述**：区域 1 的混水温度。
  - **适用设备**：R770RS / R771RS（锅炉控制器）

- **混水温度区域 2**
  - **描述**：区域 2 的混水温度。
  - **适用设备**：R770RS / R771RS（锅炉控制器）

- **集热器温度**
  - **描述**：太阳能集热器的温度。
  - **适用设备**：
    - SolarComp 951（太阳能系统控制器）
    - SolarComp971（太阳能系统控制器）
    - SolarComp971C（太阳能系统控制器）

- **水箱温度 T2（底部）**
  - **描述**：水箱底部的温度（传感器 T2）。
  - **适用设备**：
    - SolarComp 951（太阳能系统控制器）
    - SolarComp971（太阳能系统控制器）
    - SolarComp971C（太阳能系统控制器）

- **水箱温度 T3（顶部）**
  - **描述**：水箱顶部的温度（传感器 T3）。
  - **适用设备**：
    - SolarComp 951（太阳能系统控制器）
    - SolarComp971（太阳能系统控制器）
    - SolarComp971C（太阳能系统控制器）

- **水箱温度 T4**
  - **描述**：传感器 T4 所在位置的温度。
  - **适用设备**：SolarComp 951（太阳能系统控制器）

- **生活热水温度**
  - **描述**：生活热水温度。
  - **适用设备**：EL750（电锅炉控制器）

- **生活热水实测温度**
  - **描述**：实测的生活热水温度。
  - **适用设备**：R350.CWU（通用控制器）、R480（热泵控制器）

- **缓冲罐回水温度**
  - **描述**：缓冲罐回水的温度。
  - **适用设备**：EL750（电锅炉控制器）

- **低位热源温度**
  - **描述**：低位热源的温度。
  - **适用设备**：R490（热泵控制器）

- **高位热源温度**
  - **描述**：高位热源的温度。
  - **适用设备**：R490（热泵控制器）

- **缓冲罐实际温度**
  - **描述**：缓冲罐当前温度。
  - **适用设备**：R480（热泵控制器）、R900（热泵控制器）

- **生活热水实际温度**
  - **描述**：生活热水当前温度。
  - **适用设备**：R480（热泵控制器）、R900（热泵控制器）

- **保护温度**
  - **描述**：保护温度传感器的读数。
  - **适用设备**：R350.M（通用控制器）

- **缓冲罐设定温度**
  - **描述**：缓冲罐温度设定值。
  - **适用设备**：R377B（控制器）

- **供暖回路实际温度区域 1**
  - **描述**：供暖回路区域 1 的当前温度。
  - **适用设备**：R900（热泵控制器）

- **供暖回路实际温度区域 2**
  - **描述**：供暖回路区域 2 的当前温度。
  - **适用设备**：R900（热泵控制器）

- **供暖回路实际温度区域 3**
  - **描述**：供暖回路区域 3 的当前温度。
  - **适用设备**：R900（热泵控制器）

- **供暖回路实际温度区域 4**
  - **描述**：供暖回路区域 4 的当前温度。
  - **适用设备**：R900（热泵控制器）

- **高位热源实际温度**
  - **描述**：高位热源当前温度。
  - **适用设备**：R900（热泵控制器）

- **缓冲罐计算温度**
  - **描述**：计算得出的缓冲罐温度。
  - **适用设备**：R900（热泵控制器）

- **生活热水计算温度**
  - **描述**：计算得出的生活热水温度。
  - **适用设备**：R900（热泵控制器）

- **高位热源计算温度**
  - **描述**：计算得出的高位热源温度。
  - **适用设备**：R900（热泵控制器）

- **供暖目标温度区域 1**
  - **描述**：区域 1 的目标供暖温度。
  - **适用设备**：R900（热泵控制器）

- **供暖目标温度区域 2**
  - **描述**：区域 2 的目标供暖温度。
  - **适用设备**：R900（热泵控制器）

- **供暖目标温度区域 3**
  - **描述**：区域 3 的目标供暖温度。
  - **适用设备**：R900（热泵控制器）

- **供暖目标温度区域 4**
  - **描述**：区域 4 的目标供暖温度。
  - **适用设备**：R900（热泵控制器）

#### 空气质量传感器

- **PM2.5 等级**
  - **描述**：PM2.5 颗粒物状态等级（正常、警告、超标）。
  - **适用设备**：Nano Color（室内温控器）、Nano Color 2（室内温控器）

- **PM10 等级**
  - **描述**：PM10 颗粒物状态等级（正常、警告、超标）。
  - **适用设备**：Nano Color（室内温控器）、Nano Color 2（室内温控器）

- **PM2.5 测量值**
  - **描述**：PM2.5 颗粒物浓度，单位 µg/m³。
  - **适用设备**：SPM（空气质量传感器）

- **PM10 测量值**
  - **描述**：PM10 颗粒物浓度，单位 µg/m³。
  - **适用设备**：SPM（空气质量传感器）

- **PM1 等级测量值**
  - **描述**：PM1 颗粒物浓度，单位 µg/m³。
  - **适用设备**：SPM - Nano Color 2（连接到 Nano Color 2 的空气质量传感器）

- **PM4 等级测量值**
  - **描述**：PM4 颗粒物浓度，单位 µg/m³。
  - **适用设备**：SPM - Nano Color 2（连接到 Nano Color 2 的空气质量传感器）

- **CO₂ 等级**
  - **描述**：二氧化碳浓度，单位 ppm。
  - **适用设备**：SPM - Nano Color 2（连接到 Nano Color 2 的空气质量传感器）

- **CO₂ 百分比**
  - **描述**：二氧化碳水平所占百分比。
  - **适用设备**：SPM - Nano Color 2（连接到 Nano Color 2 的空气质量传感器）

#### 湿度传感器

- **湿度**
  - **描述**：相对湿度，以百分比表示。
  - **适用设备**：SHC（CO₂、湿度和温度传感器）、SPM（空气质量传感器）

#### 功率和电能传感器

- **集热器功率**
  - **描述**：太阳能集热器当前输出功率，单位 kW。
  - **适用设备**：
    - SolarComp 951（太阳能系统控制器）
    - SolarComp971（太阳能系统控制器）
    - SolarComp971C（太阳能系统控制器）

- **今日电能**
  - **描述**：今日收集的电能，单位 kWh。
  - **适用设备**：SolarComp971（太阳能系统控制器）、SolarComp971C（太阳能系统控制器）

- **电能消耗**
  - **描述**：当前电能消耗，单位 MW。
  - **适用设备**：SolarComp 971SD1（太阳能系统控制器）

- **电能总计**
  - **描述**：累计消耗的电能，单位 kWh。
  - **适用设备**：R350.CWU（通用控制器）

- **昨日电能**
  - **描述**：昨日消耗的电能，单位 kWh。
  - **适用设备**：R350.CWU（通用控制器）

- **昨日智能电网电能**
  - **描述**：昨日通过智能电网消耗的电能，单位 kWh。
  - **适用设备**：R350.CWU（通用控制器）

#### 燃料和电池传感器

- **燃料液位**
  - **描述**：当前燃料液位，以百分比表示。
  - **适用设备**：
    - BioMax742（颗粒燃料锅炉控制器）
    - BioMax772（颗粒燃料锅炉控制器）
    - BioMax775（颗粒燃料锅炉控制器）
    - R770RS（锅炉控制器）
    - R771RS（锅炉控制器）

- **电池电量**
  - **描述**：电池电量，以百分比表示。
  - **适用设备**：AF-1（防冻系统）

- **充电功率**
  - **描述**：电池充电电流，单位 mA。
  - **适用设备**：AF-1（防冻系统）

#### 诊断传感器

- **通风报警**
  - **描述**：通风系统报警状态。
  - **适用设备**：Nano Color（室内温控器）、Nano Color 2（室内温控器）

- **通风档位**
  - **描述**：当前通风档位设置。
  - **适用设备**：Nano Color（室内温控器）、Nano Color 2（室内温控器）

- **报警代码**
  - **描述**：系统报警代码。
  - **适用设备**：AF-1（防冻系统）

- **PK1 功能**
  - **描述**：PK1 功能模式状态。
  - **适用设备**：Combo（组合模块）

{% note %}
可用传感器取决于你具体的 Compit 设备配置。并非每台设备都支持所有传感器。
{% endnote %}

### 二元传感器
- **通风**
  - **描述**：指示是否有窗户打开以进行通风。
  - **适用于设备**：Nano Color（室温温控器）、Nano Color 2（室温温控器）

- **电池充电**
  - **描述**：指示电池当前是否正在充电。
  - **适用于设备**：AF-1（防冻系统）

- **CO₂ 警报**
  - **描述**：指示 CO₂ 水平是否已超过阈值。
  - **适用于设备**：SPM - Nano Color 2（连接到 Nano Color 2 的空气质量传感器）

- **CO₂ 水平**
  - **描述**：指示 CO₂ 水平是否有问题。
  - **适用于设备**：Nano Color（室温温控器）、Nano Color 2（室温温控器）、SPM（空气质量传感器）、SHC（CO₂、湿度和温度传感器）

- **灰尘警报**
  - **描述**：指示灰尘水平是否已超过阈值。
  - **适用于设备**：SPM - Nano Color 2（连接到 Nano Color 2 的空气质量传感器）

- **地热交换器已连接**
  - **描述**：指示是否已连接地热交换器。
  - **适用于设备**：Nano Color（室温温控器）、Nano Color 2（室温温控器）

- **配有电池**
  - **描述**：指示设备是否安装了电池。
  - **适用于设备**：AF-1（防冻系统）

- **有外部电源**
  - **描述**：指示设备是否连接到外部电源。
  - **适用于设备**：AF-1（防冻系统）

- **混水泵**
  - **描述**：指示混水泵当前是否正在运行。
  - **适用于设备**：R810（采暖回路控制器）

- **泵状态**
  - **描述**：指示泵当前是否正在运行。
  - **适用于设备**：AF-1（防冻系统）

- **温度警报**
  - **描述**：指示温度是否已超过阈值。
  - **适用于设备**：SPM - Nano Color 2（连接到 Nano Color 2 的空气质量传感器）

- **通风过滤器脏污**
  - **描述**：指示通风过滤器是否脏污并需要清洁或更换。当过滤器脏污时，传感器显示**问题**。否则显示**正常**。当温控器上设置的过滤器清洁周期已过时，控制器会报告过滤器脏污。使用 AERO 3 和 AERO 5 模块时，当压力开关报告过滤器脏污时，它会报告。
  - **适用于设备**：Nano Color（室温温控器）、Nano Color 2（室温温控器）

二元传感器（binary sensor）提供有关您的 Compit 设备的状态信息。

### 开关

开关实体可让您开启或关闭设备模式和功能。

- **设备开/关**
  - **描述**：开启或关闭设备。
  - **适用于设备**：EL750（电锅炉控制器）

- **强制生活热水**
  - **描述**：强制生产生活热水。
  - **适用于设备**：R900（热泵控制器）

### 温控

温控实体反映当前制热或制冷状态以及**当前生效的**目标温度。当您想要临时或为当前时段更改目标温度时（例如，晚上调高供暖温度），请使用温控实体。温控实体用于设置设备当前要达到的温度。

以下设备提供温控实体：

- **Nano Color**（室温温控器）
- **Nano Color 2**（室温温控器）
- **Nano One**（室温温控器）
- **R900**（热泵控制器）

可用功能取决于设备：

- **Nano Color**、**Nano Color 2** 和 **Nano One** 支持目标温度、预设模式、风扇模式和 HVAC 模式。
  - 预设：在家、节能、无、离家
  - 风扇模式：关闭、自动、低、中、高
  - HVAC 模式：制冷、制热、关闭
- **R900** 支持预设模式和 HVAC 模式。
  - 预设：在家、离家
  - HVAC 模式：制热、关闭

### 风扇

- **通风**
  - **描述**：控制通风风扇。您可以开启或关闭风扇并设置速度。
  - **适用于设备**：Nano Color（室温温控器）、Nano Color 2（室温温控器）。
  - **备注**：风扇有 5 个速度档位，在 Home Assistant 中以百分比显示。

### 数值

数值实体可用于设置**默认**温度设定值和其他配置值。这些是每种运行模式（例如舒适、节能或度假）使用的预设目标温度。它们不用于临时或一次性更改；如需此类更改，请改用温控实体。

- **舒适目标温度**
  - **描述**：舒适模式的目标室温。
  - **范围**：0–40 °C
  - **适用于设备**：Nano One（室温温控器）、Nano Color（室温温控器）、Nano Color 2（室温温控器）

- **节能目标温度**
  - **描述**：节能模式的目标室温。
  - **范围**：0–40 °C
  - **适用于设备**：Nano One（室温温控器）

- **度假目标温度**
  - **描述**：您度假期间的目标室温。
  - **范围**：0–40 °C
  - **适用于设备**：Nano One（室温温控器）

- **节能冬季目标温度**
  - **描述**：冬季节能模式的目标室温。
  - **范围**：0–40 °C
  - **适用于设备**：Nano Color（室温温控器）、Nano Color 2（室温温控器）

- **节能制冷目标温度**
  - **描述**：制冷期间节能模式的目标室温。
  - **范围**：0–40 °C
  - **适用于设备**：Nano Color（室温温控器）、Nano Color 2（室温温控器）

- **离家目标温度**
  - **描述**：无人在家时的目标室温。
  - **范围**：0–40 °C
  - **适用于设备**：Nano Color（室温温控器）、Nano Color 2（室温温控器）

- **恒定目标温度**
  - **描述**：采暖回路的恒定目标温度。
  - **范围**：0–95 °C
  - **适用于设备**：R810（采暖回路控制器）

- **制热恒定目标温度**
  - **描述**：热泵制热回路的恒定目标温度。
  - **范围**：0–95 °C
  - **适用于设备**：R470（热泵控制器）

- **混水目标温度**
  - **描述**：混水阀回路的目标温度。
  - **范围**：0–90 °C
  - **适用于设备**：R350.M（通用控制器）

- **1 区混水目标温度**
  - **描述**：1 区混水阀回路的目标温度。
  - **范围**：0–95 °C
  - **适用于设备**：R770RS（锅炉控制器）、R771RS（锅炉控制器）

- **2 区混水目标温度**
  - **描述**：2 区混水阀回路的目标温度。
  - **范围**：0–95 °C
  - **适用于设备**：R770RS（锅炉控制器）、R771RS（锅炉控制器）

- **锅炉目标温度**
  - **描述**：锅炉的目标温度。
  - **范围**：0–95 °C
  - **适用于设备**：BioMax742（颗粒锅炉控制器）、EL750（电锅炉控制器）

- **锅炉恒定目标温度**
  - **描述**：锅炉的恒定目标温度。
  - **范围**：0–90 °C
  - **适用于设备**：BioMax742（颗粒锅炉控制器）、BioMax772（颗粒锅炉控制器）、BioMax775（颗粒锅炉控制器）

### 选择实体

- **语言**
  - **描述**：设备界面的语言。
  - **选项**：波兰语、英语
  - **适用于设备**：Nano Color（室温温控器）、Nano Color 2（室温温控器）、Nano One（室温温控器）

- **Aero 旁通**
  - **描述**：通风系统的旁通模式。
  - **选项**：关闭、自动、开启
  - **适用于设备**：Nano Color（室温温控器）、Nano Color 2（室温温控器）

- **Nano 工作模式**
  - **描述**：温控器的工作模式。
  - **选项**：手动 3、手动 2、手动 1、手动 0、日程、圣诞、离家
  - **适用于设备**：Nano One（室温温控器）

- **运行模式**
  - **描述**：设备的主要运行模式。
  - **选项**：禁用、节能、混合（适用于 R900、R490、R480）；禁用、自动、节能（适用于 R470）
  - **适用于设备**：R900（热泵控制器）、R490（热泵控制器）、R470（热泵控制器）、R480（热泵控制器）

- **工作模式**
  - **描述**：季节性运行模式。
  - **选项**：冬季、夏季、制冷
  - **适用于设备**：R490（热泵控制器）

- **制热校正来源**
  - **描述**：制热温度校正的来源。
  - **选项**：无校正、日程、温控器、Nano 编号 1、Nano 编号 2、Nano 编号 3、Nano 编号 4、Nano 编号 5
  - **适用于设备**：R470（热泵控制器）、BioMax742（颗粒锅炉控制器）

- **SolarComp 运行模式**
  - **描述**：太阳能控制器的运行模式。
  - **选项**：自动、除冰、度假、禁用
  - **适用于设备**：SolarComp951（太阳能系统控制器）、SolarComp971（太阳能系统控制器）和 SolarComp971C（太阳能系统控制器）

- **1 区混水模式**
  - **描述**：1 区混水阀的运行模式。
  - **选项**：禁用、无温控器、日程、温控器、Nano 编号 1、Nano 编号 2、Nano 编号 3、Nano 编号 4、Nano 编号 5
  - **适用于设备**：BioMax775（颗粒锅炉控制器）、BioMax772（颗粒锅炉控制器）

- **2 区混水模式**
  - **描述**：2 区混水阀的运行模式。
  - **选项**：禁用、无温控器、日程、温控器、Nano 编号 1、Nano 编号 2、Nano 编号 3、Nano 编号 4、Nano 编号 5
  - **适用于设备**：BioMax775（颗粒锅炉控制器）、BioMax772（颗粒锅炉控制器）

- **混水模式**
  - **描述**：混水阀的运行模式。
  - **选项**：无校正、日程、温控器、Nano 编号 1、Nano 编号 2、Nano 编号 3、Nano 编号 4、Nano 编号 5
  - **适用于设备**：R350 T3（通用控制器）、BioMax742（颗粒锅炉控制器）

- **生活热水循环**
  - **描述**：生活热水循环模式。
  - **选项**：禁用、持续、日程
  - **适用于设备**：BioMax775（颗粒锅炉控制器）、BioMax742（颗粒锅炉控制器）、BioMax772（颗粒锅炉控制器）

- **缓冲模式**
  - **描述**：缓冲水箱的运行模式。
  - **选项**：日程、手动、禁用
  - **适用于设备**：R480（热泵控制器）

### 开关

开关实体可让您开启或关闭设备模式和功能。

- **设备开/关**
  - **描述**：开启或关闭设备。
  - **适用于设备**：EL750（电锅炉控制器）

- **强制生活热水**
  - **描述**：强制生产生活热水。
  - **适用于设备**：R900（热泵控制器）

### 热水器

- **热水器**
  - **描述**：控制生活热水参数。
  - **适用于设备**：BioMax742、BioMax772、BioMax775、EL750、R350.CWU、R377B、R470、R480、R490、R770RS、R771RS、R900、SolarComp951、SolarComp971、SolarComp971C
  - **备注**：
    - 太阳能控制器和 R350.CWU 仅支持设置目标温度。
    - 其他设备还支持开/关和运行模式。
      - 状态 `off` 在 Compit 中映射为 `off`
      - 状态 `performance` 在 Compit 中映射为 `on`
      - 状态 `eco` 在 Compit 中映射为 `schedule`
    - 太阳能控制器不支持当前温度属性。

## 数据更新

该集成每 30 秒对您的 Compit iNext 账户进行一次 {% term polling polls %}。

## 移除集成

此集成遵循标准集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
