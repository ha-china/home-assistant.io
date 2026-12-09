---
description: 关于如何在 Home Assistant 中集成 Kostal Plenticore 太阳能逆变器的说明。
ha_release: 2021.5
ha_domain: kostal_plenticore
---

**Kostal Plenticore** {% term integration %} 集成允许您从 [Kostal Plenticore](https://www.kostal-solar-electric.com/) 太阳能逆变器获取数据，并将其集成到您的 Home Assistant 安装中。它还允许您更改逆变器的一些设置值。

该集成使用 REST-API 接口，这也是内置 Web-UI 所使用的接口，因此使用相同的密码。

## 安装商访问

该集成支持使用主密钥（Master key）和服务代码（Service Code）进行安装商级别访问。这可以访问未来新增的、通常仅限认证安装商使用的设置。

{% warning %}

使用安装商凭据：

- 仅应在您完全理解其影响的情况下进行
- 可能会使您的保修失效
- 如果设置配置不当，可能会损坏您的设备
- 应格外谨慎地进行

{% endwarning %}

要启用安装商访问，请在添加集成时将您的主密钥设置为密码，并填写服务代码。

有关获取安装商凭据的信息，请查阅您的设备文档或联系认证安装商。

{% include integrations/config_flow.md %}

## 传感器

该集成默认禁用大多数传感器。您可以在*实体*页面中启用它们。传感器分为两组，一组用于过程数据，另一组用于设置值。

{% note %}
Plenticore 逆变器提供了更多的数据端点，其中一些还取决于固件版本。如果您缺少过程数据值，请提交包含必要信息的 issue 或发起 pull request。
{% endnote %}

### 过程数据传感器

库中提供以下传感器：

| 名称                    | 单位 | 描述   |
|-------------------------|------|:-------------------------------------------|
| Inverter State          |      | 逆变器的状态。 |
| Solar Power             | W    | 所有直流组串的总和（包括电池）。 |
| Grid Power              | W    | 从电网获取（+）/馈入电网（-）的功率。 |
| Home Power from Battery | W    | 用于家庭用电的电池功率。 |
| Home Power from Grid    | W    | 用于家庭用电的电网功率。 |
| Home Power from PV      | W    | 用于家庭用电的光伏功率。 |
| Home Power              | W    | 用于家庭用电的功率。 |
| AC Power                | W    | 逆变器的输出功率。 |
| DC1 Power               | W    | 组串 1 的功率。 |
| DC2 Power               | W    | 组串 2 的功率。 |
| DC3 Power               | W    | 组串 3 的功率。 |
| DC1 Voltage             | V    | 组串 1 的电压。 |
| DC2 Voltage             | V    | 组串 2 的电压。 |
| DC3 Voltage             | V    | 组串 3 的电压。 |
| DC1 Current             | A    | 组串 1 的电流。 |
| DC2 Current             | A    | 组串 2 的电流。 |
| DC3 Current             | A    | 组串 3 的电流。 |
| PV to Battery Power     | W    | 用于为电池充电的功率。 |
| Energy Manager State    |      | 能量管理器的状态。 |
| Battery Cycles          |      | 完整充/放电循环次数。 |
| Battery Power           | W    | 从电池获取（+）/馈入电池（-）的功率。 |
| Battery SoC             | %    | 电池的 SoC。 |
| Autarky Day             | %    | 当日的自给率。 |
| Autarky Month           | %    | 当月的自给率。 |
| Autarky Year            | %    | 当年的自给率。 |
| Autarky Total           | %    | 总自给率。 |
| Own Consumption Rate Day | %    | 当日的自用率。 |
| Own Consumption Rate Month | %    | 当月的自用率。 |
| Own Consumption Rate Year | %    | 当年的自用率。 |
| Own Consumption Rate Total | %    | 总自用率。 |
| Home Consumption Day    | kWh  | 当日的家庭用电量。 |
| Home Consumption Month  | kWh  | 当月的家庭用电量。 |
| Home Consumption Year   | kWh  | 当年的家庭用电量。 |
| Home Consumption Total  | kWh  | 家庭用电总量。 |
| Home Consumption from Battery Day    | kWh  | 当日来自电池的家庭用电量。 |
| Home Consumption from Battery Month  | kWh  | 当月来自电池的家庭用电量。 |
| Home Consumption from Battery Year   | kWh  | 当年来自电池的家庭用电量。 |
| Home Consumption from Battery Total  | kWh  | 来自电池的家庭用电总量。 |
| Home Consumption from Grid Day    | kWh  | 当日来自电网的家庭用电量。 |
| Home Consumption from Grid Month  | kWh  | 当月来自电网的家庭用电量。 |
| Home Consumption from Grid Year   | kWh  | 当年来自电网的家庭用电量。 |
| Home Consumption from Grid Total  | kWh  | 来自电网的家庭用电总量。 |
| Home Consumption from PV Day    | kWh  | 当日来自光伏的家庭用电量。 |
| Home Consumption from PV Month  | kWh  | 当月来自光伏的家庭用电量。 |
| Home Consumption from PV Year   | kWh  | 当年来自光伏的家庭用电量。 |
| Home Consumption from PV Total  | kWh  | 来自光伏的家庭用电总量。 |
| Energy PV1 Day          | kWh  | 当日光伏组串 1 的发电量。 |
| Energy PV1 Month        | kWh  | 当月光伏组串 1 的发电量。 |
| Energy PV1 Year         | kWh  | 当年光伏组串 1 的发电量。 |
| Energy PV1 Total        | kWh  | 光伏组串 1 的总发电量。 |
| Energy PV2 Day          | kWh  | 当日光伏组串 2 的发电量。 |
| Energy PV2 Month        | kWh  | 当月光伏组串 2 的发电量。 |
| Energy PV2 Year         | kWh  | 当年光伏组串 2 的发电量。 |
| Energy PV2 Total        | kWh  | 光伏组串 2 的总发电量。 |
| Energy PV3 Day          | kWh  | 当日光伏组串 3 的发电量。 |
| Energy PV3 Month        | kWh  | 当月光伏组串 3 的发电量。 |
| Energy PV3 Year         | kWh  | 当年光伏组串 3 的发电量。 |
| Energy PV3 Total        | kWh  | 光伏组串 3 的总发电量。 |
| Energy Yield Day       | kWh  | 当日的[发电量](##energy-yield)。 |
| Energy Yield Month      | kWh  | 当月的[发电量](##energy-yield)。 |
| Energy Yield Year       | kWh  | 当年的[发电量](##energy-yield)。 |
| Energy Yield Total      | kWh  | [发电量](##energy-yield)总量。 |
| Energy Discharge to Grid Day    | kWh  | 当日从电池放电至电网的电量。 |
| Energy Discharge to Grid Month  | kWh  | 当月从电池放电至电网的电量。 |
| Energy Discharge to Grid Year   | kWh  | 当年从电池放电至电网的电量。 |
| Energy Discharge to Grid Total  | kWh  | 从电池放电至电网的总电量。 |
| Battery Charge from Grid Day    | kWh  | 当日从电网为电池充电的电量。 |
| Battery Charge from Grid Month  | kWh  | 当月从电网为电池充电的电量。 |
| Battery Charge from Grid Year   | kWh  | 当年从电网为电池充电的电量。 |
| Battery Charge from Grid Total  | kWh  | 从电网为电池充电的总电量。 |
| Battery Charge from PV Day    | kWh  | 当日在直流侧由光伏为电池充电的电量。 |
| Battery Charge from PV Month  | kWh  | 当月在直流侧由光伏为电池充电的电量。 |
| Battery Charge from PV Year   | kWh  | 当年在直流侧由光伏为电池充电的电量。 |
| Battery Charge from PV Total  | kWh  | 在直流侧由光伏为电池充电的总电量。 |
| Battery Discharge Day | kWh | 当日在直流侧从电池放电的电量。 |
| Battery Discharge Month | kWh | 当月直流侧来自光伏用于为电池充电的电量。 |
| Battery Discharge Year | kWh | 当年直流侧来自光伏用于为电池充电的电量。 |
| Battery Discharge Total | kWh | 直流侧来自光伏用于为电池充电的总电量。 |
| Energy to Grid Day | kWh | 当日馈入电网的电量。 |
| Energy to Grid Month | kWh | 当月馈入电网的电量。 |
| Energy to Grid Year | kWh | 当年馈入电网的电量。 |
| Energy to Grid Total | kWh | 自系统安装以来馈入电网的总电量。 |
| Sum power of all PV DC inputs | W | 所有光伏直流输入共同提供的总功率。 |

{% note %}
逆变器不直接提供馈入电网电量的相关数据，但 `pykoplenti` 库通过虚拟过程数据提供了该数据。
{% endnote %}

#### 能源仪表盘的配置

以下传感器可用于[能源仪表盘](/home-assistant/docs/energy/)：

| 能源仪表盘 | 传感器 |
|------------------|:-------|
| 电网消耗 | Home Consumption from Grid Total |
| 太阳能产量 | Energy PV1 Total, Energy PV2 Total, Energy PV3 Total |
| 电池系统  | Battery Discharge Total, Battery Charge from PV Total |

{% note %}
部分能量在直流侧测量，部分在交流侧测量，因此由于直流和交流之间的损耗，数值可能略有差异。
{% endnote %}

### 配置实体

以下实体可用于设备配置：

| 名称                         | 单位 | 域 | 描述   |
|------------------------------|------|--------|:--------------|
| Battery min home consumption | W    | Number | 电池的最小家庭用电功率 |
| Battery min Soc              | %    | Number | 电池的最小 SoC |
| Battery dynamic SoC          |      | Select | 动态 SoC |
| Battery smart control        |      | Switch | 启用智能电池控制 |
| Battery strategy             |      | Switch | 电池策略 |
| Shadow management            |      | Switch | 光伏组串阴影管理 |

如果您使用安装商访问进行连接，您还可以使用以下传感器：

| 名称                    | 单位 | 域 | 描述   |
|-------------------------|------|--------|:--------------|
| Battery manual charge   |      | Switch | 强制电池从交流侧充电 |

{% note %}
设置值的变化频率较低，因此这些传感器每 5 分钟才轮询一次。
{% endnote %}

#### 电池策略

该传感器默认开启，对应 Kostal Plenticore Plus 文档中的“自动（Automatically）”模式。此模式推荐用于降雪较少的地区。

关闭该传感器对应“自动经济（Automatically economical）”模式。因此，逆变器会自动控制电池充电，但当光伏能量长期不足以给电池充电时，会关闭电池。此模式推荐用于降雪较多的地区。

#### 电池智能控制

电池智能控制传感器显示为一个标记为“电池充电/使用模式”的选择字段，有三个选项：

- **None**：当有多余的光伏能量时，电池立即充电。
- **Battery:SmartBatteryControl:Enable**：电池充电会优化电网馈电和电池充电。当电网馈电被限制为（例如）Plenticore Plus 峰值功率的 70% 时，推荐使用此设置。
- **Battery:TimeControl:Enable**：可以在不同时间（电价时段）灵活配置电池充电/放电。详细设置必须在 Kostal Plenticore Plus 逆变器的 Web 前端上进行。此选项会激活时间控制的电池使用模式。

#### 电池手动充电

电池手动充电传感器允许您强制将电池充电至 100%，无论光伏发电量或家庭用电情况如何。
此设置仅在使用安装商访问时可用，因此应像使用安装商访问一样谨慎使用。
更多信息请参阅[安装商访问](#installer-access)。

#### 阴影管理

阴影管理开关会根据所支持的直流组串自动创建。

## Number

以下 Number 实体可用。这些值也可以从 Home Assistant 中更改。

| 名称                    | 单位 | RW | 描述   |
|-------------------------|------|----|:--------------|
| Battery min home Ccnsumption | W    | RW | 电池的最小家庭用电功率。 |
| Battery min SoC         | %    | RW | 电池的最小 SoC。 |

## 诊断

以下诊断传感器可用。

| 名称                    | 数据类型 | 描述   |
|-------------------------|-----------|:-------------------------------------------|
| Active errors           | Integer   | 当前活动错误的数量。 |

## Kostal 术语

一些传感器名称使用了 Kostal 逆变器中的术语：

### 自给率（Autarky）

您自己的系统所覆盖的家庭用电比例，以百分比表示。Kostal 也将其称为自给自足程度。该值越高，您从电网购买的电能就越少。

### 发电量（Energy yield）

逆变器输送到您家庭和电网的电能，来自太阳能电池板（光伏）和电池。发电量与太阳能产量并不相同，因为它不包括用于为电池充电的光伏电能。要跟踪太阳能产量，请使用[能源仪表盘的配置](#configuration-of-the-energy-dashboard)下列出的传感器。

### 自用率（Own consumption rate）

您自己使用的太阳能发电量占所生产太阳能的比例，以百分比表示。Kostal 也将其称为自发自用率。
