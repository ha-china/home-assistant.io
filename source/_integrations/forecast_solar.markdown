---
description: 有关如何在 Home Assistant 中集成 Forecast.Solar 的说明。
ha_release: 2021.7
ha_domain: forecast_solar
---

**Forecast.Solar** {% term integration %} 集成使用 [Forecast.Solar](https://forecast.solar/) 服务来估算您的太阳能电池板将产生多少能量。该预测结合了电池板的位置、朝向和大小，以及历史平均值和天气数据，因此您可以提前规划，并尽可能高效地利用自己的太阳能。

例如，您可以使用预测来判断未来一小时内产生的太阳能是否足够运行洗衣机，或者明天是否用太阳能而不是夜间从电网为电动汽车充电。

## 前提条件

Forecast.Solar 使用来自 [EU Photovoltaic Geographical Information System](https://re.jrc.ec.europa.eu/pvg_tools/en/tools.html) 的数据，该系统几乎覆盖全世界。您的电池板必须位于此工具覆盖的位置。

要创建预测，该集成需要有关您太阳能装置的一些详细信息：

- **位置**：电池板的纬度和经度。您可以输入固定坐标，或跟随您的 Home Assistant 家庭位置。跟随家庭位置可以在您的家移动时保持预测最新，例如，安装在露营车、房车或船上的电池板。
- **倾角（Declination）**：电池板的倾斜角度（度）。值为 `0` 表示电池板平放，正朝上方；`90` 表示完全竖立。您可以输入固定倾角，或选择一个报告该值的传感器。
- **方位角（Azimuth）**：电池板朝向的罗盘方向，采用 360 度刻度。`0` 为北，`90` 为东，`180` 为南，`270` 为西。您可以输入固定方向，或选择一个报告该值的传感器，例如罗盘。
- **总峰值功率（Watt peak）**：所有电池板的最大功率总和，单位为瓦峰值（Watt peak）。将组内每块电池板的峰值功率相加即可得到此值。

{% include integrations/config_flow.md %}

设置分为两个步骤。在第一步中，您选择位置和电池板角度的来源：

{% configuration_basic %}
Location:
  description: "位置的来源。选择 **Enter fixed coordinates** 以输入电池板的纬度和经度。即使您的 Home Assistant 家庭位置发生变化，预测仍会继续使用这些坐标。选择 **Follow the Home Assistant location, for homes that move such as campers or boats** 以使用您的家庭位置并在其变化时跟随变化。您无需输入任何坐标。"
Declination:
  description: "倾角的来源。选择 **Enter a fixed tilt** 或 **Read the tilt from a sensor**。"
Azimuth:
  description: "方向的来源。选择 **Enter a fixed direction** 或 **Read the direction from a sensor, such as a compass**。"
{% endconfiguration_basic %}

第二步只询问您在第一步中选择的内容。对于每个角度，您要么输入固定值，要么选择传感器，绝不能两者兼有。

{% configuration_basic %}
Location:
  description: "太阳能电池板的位置。仅当您选择了 **Enter fixed coordinates** 时才会询问。已预填您的 Home Assistant 家庭位置。"
Declination (0 = Horizontal, 90 = Vertical):
  description: "电池板的倾角（度），从 0（平放）到 90（竖立）。仅当您选择了 **Enter a fixed tilt** 时才会询问。"
Declination sensor:
  description: "报告电池板倾角的传感器。仅当您选择了 **Read the tilt from a sensor** 时才会询问。传感器必须报告 0 到 90 之间的值。该值按度数读取。不会检查传感器的单位。"
Azimuth (360 degrees, 0 = North, 90 = East, 180 = South, 270 = West):
  description: "电池板在 360 度刻度上的朝向。仅当您选择了 **Enter a fixed direction** 时才会询问。"
Azimuth sensor:
  description: "报告电池板朝向的传感器。仅当您选择了 **Read the direction from a sensor, such as a compass** 时才会询问。传感器可以报告 0 到 360 或 -180 到 180 之间的值，两者均可接受。该值按度数读取。不会检查传感器的单位。"
Total Watt peak power of your solar modules:
  description: "此组中所有电池板的最大功率总和，单位为瓦峰值（Watt peak）。"
{% endconfiguration_basic %}

当您选择传感器时，表单会检查其当前状态：

- 如果传感器不存在，则不会被接受，表单会显示 **The selected sensor doesn't exist.**
- 如果状态不是数字或超出范围，则不会被接受。
- 处于 `unavailable` 或 `unknown` 状态的传感器会被接受。
- 尚无状态的传感器只有在 Home Assistant 已知晓它时才会被接受，例如，当其集成尚未加载完成时。

当您重新配置一个平面（plane）时，不会再次检查它已使用的传感器。短暂不可用的传感器不会阻止您更改其他设置。

如果您重命名传感器的实体 ID，该平面会自动继续使用它。

### 更改位置

重新配置集成只会更改位置。要更改位置：

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **Forecast.Solar**。
2. 选择 **Reconfigure**。您当前的选择已被选中。
3. 选择以下选项之一，然后选择 **Submit**：
   - **Follow the Home Assistant location, for homes that move such as campers or boats**：立即生效。
   - **Enter fixed coordinates**：显示纬度和经度，已预填当前坐标或您的 Home Assistant 家庭位置，以便您进行更改。

要更改平面的角度或功率，请改为重新配置该平面。请参阅[重新配置平面](#reconfiguring-a-plane)。

## 配置选项

设置完成后，您可以微调预测。转到 {% my integrations title="**Settings** > **Devices & services**" %}，选择 **Forecast.Solar** 集成，然后选择齿轮图标 {% icon "mdi:cog-outline" %}（**Configure**）。

{% configuration_basic %}
API key:
  description: "您的 Forecast.Solar 账户的 API 密钥。只有需要更频繁的更新或多个平面时才需要账户。请参阅[使用 Forecast.Solar 账户](#using-a-forecastsolar-account)。"
Damping factor (morning):
  description: "使用 `0` 到 `1` 之间的值降低早晨的预测。请参阅[调整估算值](#tweaking-the-estimations)。"
Damping factor (evening):
  description: "使用 `0` 到 `1` 之间的值降低傍晚的预测。请参阅[调整估算值](#tweaking-the-estimations)。"
Inverter size (Watt):
  description: "逆变器的最大功率。请参阅[调整估算值](#tweaking-the-estimations)。"
{% endconfiguration_basic %}

## 添加多个平面

平面（plane）是一组共享相同朝向的电池板。如果您的装置中有朝向不同方向的电池板，例如东西向屋顶，您可以在同一集成中将每个朝向添加为单独的平面。

添加多个平面需要付费的 Forecast.Solar 账户。请参阅[使用 Forecast.Solar 账户](#using-a-forecastsolar-account)。您最多可以配置四个平面，集成会将它们的数据合并为一组传感器，如果您设置了逆变器大小，还会将其考虑在内。

添加平面使用与设置相同的两个步骤，但没有 **Location** 选择。当平面使用传感器时，其标题会显示传感器的实体 ID，例如 `30° / sensor.roof_azimuth / 5100W`。如果您重命名传感器的实体 ID，标题会随之更新。如果您为平面指定了自己的标题，则会保留该标题。

要添加平面：

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **Forecast.Solar**。
2. 选择 **Add plane**。

### 重新配置平面

重新配置平面同样使用相同的两个步骤，但没有 **Location** 选择。它会以该平面当前的选择和当前填入的值开始。这也是您在固定值和传感器之间切换角度的方式。

要重新配置平面：

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %} 并选择 **Forecast.Solar**。
2. 在平面旁边，选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Reconfigure**。

## 使用 Forecast.Solar 账户

您可以免费使用公开的 [Forecast.Solar](https://forecast.solar/) 服务，但数据分辨率较低，预测更新频率较低，并且只能配置一个平面。

如果您希望更频繁的更新或想添加多个平面，可以[注册他们的付费方案之一](https://doc.forecast.solar/doku.php?id=account_models#compare_plans)。Personal Plus 及以上级别允许您配置最多四个平面。

要使用您的账户，请在集成的配置选项中添加 API 密钥，如[配置选项](#configuration-options)中所述。

## 调整估算值

预测永远不会与电池板的实际产出完全一致，因为它基于天气和历史数据，而不是您实际产生的电力。尽管如此，您可以通过以下几种方式使其更符合您的实际情况：

- 如果电池板的实际朝向与您最初输入的略有不同，请微调 **Azimuth** 和 **Declination**，或者为其中任一项选择传感器，以便跟随移动或可调节的支架。要更改这些设置，请[重新配置平面](#reconfiguring-a-plane)。
- 如果您的电池板在一天中的早晚时段会受到一些遮挡，请为早晨和傍晚设置 `0` 到 `1` 之间的阻尼系数。值为 `0` 表示不应用阻尼；值越高，预测降低越多。例如，如果树木在早晨遮挡您的电池板而在傍晚不会，请将早晨阻尼系数设置为大于 `0`，并将傍晚阻尼系数保持为 `0`。通过将预测与实际产出进行比较，随时间调整该值。
- 如果您的逆变器可提供的功率低于电池板的总产出，请设置逆变器大小，这样预测就不会超出逆变器所能处理的范围。

您可以随时在[配置选项](#configuration-options)下更改阻尼系数和逆变器大小。有关阻尼的更多背景信息，请参阅 [Forecast.Solar 阻尼文档](https://doc.forecast.solar/damping)。

## 支持的功能

该集成提供传感器，您可以在仪表盘上显示它们或在自动化中使用它们。

以下传感器默认启用：

- **Estimated energy production - today**：今天的预计总产量，单位为 kWh。
- **Estimated energy production - remaining today**：今天剩余的预计产量，单位为 kWh。
- **Estimated energy production - tomorrow**：明天的预计总产量，单位为 kWh。
- **Estimated energy production - this hour**：当前小时的预计产量，单位为 kWh。
- **Estimated energy production - next hour**：下一小时的预计产量，单位为 kWh。
- **Estimated power production - now**：当前正在产生的预计功率，单位为瓦特。
- **Highest power peak time - today**：今天预计最高功率峰值的时间。
- **Highest power peak time - tomorrow**：明天预计最高功率峰值的时间。

以下传感器[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。如果您想使用它们，请在用户界面中启用：

- **Estimated power production - in 1 hour**：一小时后的预计功率产量，单位为瓦特。
- **Estimated power production - in 12 hours**：十二小时后的预计功率产量，单位为瓦特。
- **Estimated power production - in 24 hours**：二十四小时后的预计功率产量，单位为瓦特。

## 在能源仪表盘中使用预测

如果您在[能源仪表盘](/home-assistant/docs/energy/solar-panels/)中跟踪您的太阳能电池板，可以将它们与 Forecast.Solar 配对。太阳能产量图表随后会显示预测产量以及电池板的实际发电量，让您一目了然地看到当天的实际表现是否符合预测。

要添加预测：

1. 转到 {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}。
2. 在 **Solar panels** 下，选择您的太阳能产量条目。如果您尚未设置，请先参阅[集成您的太阳能电池板](/home-assistant/docs/energy/solar-panels/)。
3. 在 **Solar production forecast** 下，选择 **Forecast.Solar**。
4. 选择 **Save**。

能源仪表盘现在会将预期产量叠加在您的太阳能图表上。

{% include integrations/actions.md %}

## 示例

### 自动化：对明天的高太阳能预测采取行动

此示例在明天的预计能量产量超过 10 kWh 时发送通知。

```yaml
alias: "High solar forecast tomorrow"
triggers:
  - trigger: numeric_state
    entity_id: sensor.energy_production_tomorrow
    above: 10
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "More than 10 kWh of solar production is forecast for tomorrow."
```

### 自动化：在太阳能产量峰值时采取行动

此示例在今天预测的最高功率峰值时间发送通知。

```yaml
alias: "Forecast.Solar production peak"
triggers:
  - trigger: time
    at: sensor.power_highest_peak_time_today
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "The forecast solar production peak has started."
```

## 数据更新

预测的 {% term polling updates %} 频率取决于您的 Forecast.Solar 账户：

- 免费账户每小时更新一次。
- 带有 API 密钥的账户每 30 分钟更新一次。

由于 Forecast.Solar 限制了请求预测的频率，集成会在每次计划更新时读取您的倾角和方位角传感器，而不是在它们变化的那一刻。

当集成跟随您的 Home Assistant 家庭位置时，该位置的更改会立即刷新预测。为了不超出 Forecast.Solar 的速率限制，不断变化的位置（例如移动中的露营车上的位置）最多在每个更新间隔刷新一次预测。

预测始终是基于天气和历史数据的估算，而不是对电池板实际产生功率的测量。

## 已知限制

- 免费服务提供较低的数据分辨率，更新频率较低，并且仅支持单个平面。更频繁的更新和多个平面需要付费的 Forecast.Solar 账户。
- 您的电池板位置必须被 EU Photovoltaic Geographical Information System 覆盖。
- 倾角和方位角传感器在每次计划预测更新时读取，而不是在它们变化的那一刻。请参阅[数据更新](#data-updates)。
- 所选传感器永远不会被固定值替换。如果设置后无法读取传感器，预测将继续使用其最后一次读数并记录一次警告。当传感器可以再次读取时，下一次预测更新将使用其新值。最后一次读数不会在重启或重新加载集成后保留。如果此时仍无法读取传感器，设置将重试。请参阅[故障排除](#troubleshooting)下的 **Setup keeps retrying because of a sensor**。

## 故障排除

{% details "Setup keeps retrying because of a sensor" %}

### 症状：设置重试并报出提及某个传感器的错误

集成显示它正在重试设置，并且错误中提到了倾角或方位角传感器。

#### 描述

在设置期间，包括重启或重新加载集成之后，每个所选传感器都必须可读取。如果传感器不存在、处于 `unavailable` 或 `unknown` 状态、报告的不是数字，或报告的值超出范围，则无法读取该传感器。集成会持续重试，直到可以读取该传感器。如果 Home Assistant 仍在启动中，它会在启动完成后立即重试。

#### 解决方法

1. 检查错误中提到的传感器是否存在，并报告可接受范围内的数字。请参阅[配置](#configuration)下的传感器描述。
2. 如果您删除了该传感器，请重新配置平面并选择另一个传感器或固定值。请参阅[重新配置平面](#reconfiguring-a-plane)。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
