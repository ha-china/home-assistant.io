---
description: 如何在 Home Assistant 中集成 FYTA 传感器的说明。
ha_release: 2024.4
ha_domain: fyta
---

**FYTA** {% term integration %} 使用 [FYTA](https://www.fyta.de) 的开放 API 获取您的植物传感器数据，并将其集成到 Home Assistant 中。

## 支持的设备

该集成应适用于任何 [FYTA 传感器](https://fyta.de/en/pages/fyta-system)。

## 前提条件

要使该集成正常工作，您需要一个 [FYTA 传感器](https://fyta.de/en/pages/fyta-system) 和一个 FYTA 账户。

{% include integrations/config_flow.md %}

要设置该集成，您需要以下信息：

{% configuration_basic %}
Email:
  description: "用于访问 FYTA 账户的电子邮箱地址。"
Password:
  description: "用于访问 FYTA 账户的密码。"
{% endconfiguration_basic %}

## 配置

该集成没有其他配置选项。

## 支持的功能

### 二进制传感器

目前每株植物提供以下二进制传感器：

- 电池电量低
- 光照通知
- 养分通知
- 温度通知
- 水分通知
- 可食用植物
- 已换盆
- 传感器有可用更新

### 图像

会添加一个图像实体（entity），包含通用植物图片和用户图片。您可以在仪表盘中使用它们。

### 传感器

目前每株植物提供以下传感器：

| name                  | 单位   | 描述   |
|-----------------------|--------|:-------------------------------------------|
| scientific_name       |        | 植物的学名               |
| plant_status          |        | FYTA 状态（参见下方量表）              |
| temperature_status    |        | FYTA 状态（参见下方量表）              |
| light_status          |        | FYTA 状态（参见下方量表）              |
| moisture_status       |        | FYTA 状态（参见下方量表）              |
| nutrients_status      |        | FYTA 状态（参见下方量表）              |
| salinity_status       |        | FYTA 状态（参见下方量表）              |
| temperature           | °C     | 传感器测量的温度             |
| last_update           | 日期   | 传感器上次向 FYTA hub 发送更新的日期 |
| light                 | μmol/h | 传感器测量的光照（每小时光合有效辐射 PAR）|
| moisture              | %      | 传感器测量的湿度                |
| salinity              | mS/cm  | 传感器测量的盐度（以电导率测量）|
| fertilise_last        | 日期   | 植物上次施肥的日期   |
| fertilise_next        | 日期   | 植物下次应施肥的日期       |
| battery_level         | %      | 传感器的电池电量                |

植物状态可能是以下状态之一：

- 植物已删除
- 植物状态良好
- 植物状态不佳
- 植物无传感器

对于植物测量数据，采用以下状态量表：

- 无数据
- 过低
- 偏低
- 完美
- 偏高
- 过高

对于测量传感器（光照、湿度、盐度和温度），定义植物可接受范围和良好范围的最大值/最小值会作为传感器的额外属性保存。例如：低于 10 则太冷，这可能是最低可接受值。15 可能是良好范围的下限。15 到 30 之间为完美。30 是良好范围的上限，35 是最高可接受值。高于 35 则太热。这些值可用于自动化或在仪表盘上进行可视化。

## 数据更新

该集成每 4 分钟从设备获取一次数据。

## 动作

该集成不提供其他动作。

## 已知限制

该集成提供植物 API 公开的数据。目前尚无法以当前每日光照积分（DLI）的形式提供光照测量（目前仅提供 PAR 值）。

要通过 API 访问您的植物数据，您需要一个 [FYTA hub](https://fyta.de/collections/all/products/single-hub)，将 Beam 传感器的数据上传到 FYTA 服务器。或者，移动应用也可以作为网关，将 Beam 的数据上传到服务器。不支持与 FYTA Beam 的直接连接（因为 Beam 仅提供原始数据，需要在 FYTA 服务器上进行处理）。

## 移除集成

此集成适用移除集成的一般流程：

{% include integrations/remove_device_service.md %}
