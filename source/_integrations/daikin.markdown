---
description: 有关如何将 Daikin 空调设备与 Home Assistant 集成的说明。
ha_release: 0.59
ha_domain: daikin
---

**Daikin** {% term integration %} 将 Daikin 空调系统集成到 Home Assistant 中。

目前支持 Home Assistant 中的以下设备类型：

- [气候](#climate)
- [传感器](#sensor)
- [开关](#switch)

## 支持的硬件

- 欧洲版本的 Wifi 控制器单元 BRP069Axx，由 ONECTA 应用控制（[Google Play](https://play.google.com/store/apps/details?id=com.daikineurope.online.controller)，[App Store](https://apps.apple.com/fr/app/onecta/id1474811586?l=en-GB)，以前称为 [Daikin Online Controller](https://play.google.com/store/apps/details?id=eu.daikin.remoapp)）。新版 Wifi 控制器单元 BRP069Bxx 也确认可正常工作。已测试可正常工作的设备包括 BRP069B41 和 BRP069B45。
- 澳大利亚 Daikin Wifi 控制器：
  - BRP072A42，由 [Daikin Mobile Controller (iOS)](https://apps.apple.com/au/app/id917168708)（[Android](https://play.google.com/store/apps/details?id=ao.daikin.remoapp)）应用操作。已确认可正常工作的型号包括：
    - Daikin Cora 系列反向循环分体式空调系统 2.5kW 制冷 FTXM25QVMA，支持运行模式、温度和风扇摆动（3d、水平、垂直）。
    - Daikin Alira X 系列（FTXM20YVMA 和 FTXM60WVMA）。
  - 基于 BRP072Cxx 的设备（包括 Zena 设备）*。
- 美国版本的 Wifi 控制器单元（BRP072A43），由 [Daikin Comfort Control](https://play.google.com/store/apps/details?id=us.daikin.comfortcontrols) 应用控制。已确认可在 Daikin 壁挂式设备 FTXS09LVJU、FTXS15LVJU、FTXS18LVJU 和落地式设备 FVXS15NVJU 上正常工作，支持运行模式、温度、风扇摆动（3d、水平、垂直）。
- 使用固件 2.8.0 的 BRP084Cxx 设备已在 Home Assistant 2025.9 中添加。
- 澳大利亚版本的 Daikin Wifi 控制器，用于 **AirBase** 设备（BRP15B61），由 [Daikin Airbase](https://play.google.com/store/apps/details?id=au.com.daikin.airbase) 应用操作。
- 基于 **SKYFi** 的设备，由 SKYFi 应用操作*。

如果您的设备不在上述列表中，还有其他选择：购买并安装 [ESP32-Faikout](https://codeberg.org/RevK/ESP32-Faikout)。

{% include integrations/config_flow.md %}

如果您的设备设置了密码，请使用密码。如果设备有 API 密钥，请使用 API 密钥。在其他所有情况下，请将字段留空。

{% note %}
  
如果您的 Daikin 设备与 Home Assistant 实例不在同一网络中（也就是说，您的网络是分段网络），请注意在发现期间会建立几个 UDP 连接：

- 从 Home Assistant 到 Daikin 控制器：`UDP:30000` => `30050`
- 从 Daikin 控制器到 Home Assistant：`UDP:<random port>` => `30000`

如果符合这种情况，您可能需要相应地调整防火墙。

{% endnote %}

## 气候

`daikin` 气候平台将 Daikin 空调系统集成到 Home Assistant 中，可控制以下参数的设置：

- [**set_hvac_mode**](/home-assistant/integrations/climate/#action-set-hvac-mode)（`off`、`heat`、`cool`、`heat_cool` 或 `fan_only`）
- [**目标温度**](/home-assistant/integrations/climate/#action-set-temperature)
- [**打开/关闭**](/home-assistant/integrations/climate/#action-turn-on)
- [**风扇模式**](/home-assistant/integrations/climate/#action-set-fan-mode)（速度）
- [**摆动模式**](/home-assistant/integrations/climate/#action-set-swing-mode)
- [**set_preset_mode**](/home-assistant/integrations/climate/#action-set-preset-mode)（away、none）

显示当前室内温度。

当您的控制器支持区域温度控制（AirBase/SKYFi）时，集成还会为每个区域提供一个气候实体。

### 区域气候实体

- 每个区域气候实体可在系统设定点 ±2 °C 的范围内设置温度。
- 可以从区域气候实体或区域开关实体打开或关闭区域。两个实体保持同步，且任一实体都不会更改主 Daikin 气候实体的电源状态。
- 即使区域已关闭，您也可以调整其目标温度；一旦重新启用该区域，Daikin 就会应用已存储的设定点。
- 只有支持 Linear Zone Control 并公开区域温度表的控制器（例如 AirHub Touch Zone Controller、带 Linear Zone Control 的 AirBase/SKYFi 型号）才会创建这些额外的气候实体。

主 Daikin 气候实体仍会提供 `zone_temps` 属性，以便快速概览所有区域目标温度。

{% note %}
  
某些型号不支持设置 **风扇速度** 或 **摆动模式**。
  
{% endnote %}

{% note %}

预设模式 **away** 对应 Daikin 的“Holiday Mode”：<br/>
<br>
_当您长时间离家时，如果想关闭设备，可使用“Holiday mode”。_<br/>
<br>
_启用“Holiday mode”后，将执行以下操作：_

- _所有已连接的设备都会关闭。_
- _所有日程定时器都会被禁用。_

{% endnote %}

## 传感器

`daikin` 传感器平台将 Daikin 空调系统集成到 Home Assistant 中，可按设备显示以下参数：

- 室内温度
- 室内湿度
- 制冷模式下的每小时能耗
- 制热模式下的每小时能耗
- 今日总能耗（每小时更新，00:00 重置）

该集成会显示室外压缩机的以下参数：

- 室外温度
- 室外压缩机估算功耗（所有设备之和）
- 室外压缩机能耗（所有设备之和，00:00 重置）
- 室外压缩机频率

{% note %}

- 某些型号仅在开启时才报告室外温度。
- 某些型号没有湿度传感器。
- 某些型号不报告功率/能耗。
- 某些型号不报告压缩机频率。

{% endnote %}

{% note %}

- “室外压缩机能耗”和“室外压缩机估算功耗”传感器会在所有不同运行模式合计消耗 100 Wh 时更新。
- “室外压缩机估算功耗”传感器根据上述能耗推算得出，并非由空调直接提供。
- “制冷/制热”能耗传感器每小时更新一次，使用特定模式和特定空调上一小时的能耗。
- “制冷”模式还包括“风扇”和“除湿”模式的功耗。
- 如果您有多个室内设备，“室外压缩机”传感器会被创建多次，但都会报告相同的值。您可以禁用除一个之外的所有传感器。

{% endnote %}

## 开关

AirBase 和 SKYFi 设备提供可单独打开/关闭的区域（通常是房间）。

{% note %}

名称为 `-` 的区域将被忽略，这与 AirBase 应用的行为一致。

{% endnote %}

会为每个设备创建一个开关，用于切换设备的开启/关闭状态。这会将设备开启到之前的状态，或将其关闭。此开关与气候实体配合工作。

此外，在支持的设备上，可以使用开关切换 Daikin Streamer（空气净化器）功能。请注意，目前无法可靠检测特定设备是否支持 Streamer，因此即使实际不支持该功能，开关也可能出现在 UI 中。

## 更改区域

欧洲和美国的控制器（很可能澳大利亚控制器也是如此）有一个 HTTP API 端点，允许您更改控制器区域，以便可以使用其他区域的应用。（有时这些控制器会被出口到无法下载控制器所在区域应用的地区。）

`http://Daikin-IP-Address/common/set_regioncode?reg=XX` 将 XX 替换为您选择的区域代码。

当前已知的区域代码：

- AU
- EU
- JP
- US
- TH

如果您在使用某些应用（例如 Daikin ONECTA）时遇到问题，请尝试设置小写区域代码（例如 `eu`）。

{% include integrations/actions.md %}
