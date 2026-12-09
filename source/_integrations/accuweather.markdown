---
description: 关于如何在 Home Assistant 中集成 AccuWeather 的说明。
ha_release: 0.114
ha_domain: accuweather
---

**AccuWeather** {% term integration "integration 集成" %} 使用 [AccuWeather](https://accuweather.com/) 网络服务作为您所在位置的天气数据来源。使用此集成需要付费订阅。

## 使用场景

- 在您的仪表盘上显示您所在位置的当前天气以及每日和每小时的天气预报。
- 当预报的紫外线指数较高时收到通知，以便您在外出前记得涂抹防晒霜。
- 下雨时暂停花园浇水。
- 当预报的雷暴概率或阵风较高时收到警告，以便您固定户外家具或收起遮阳篷。
- 使用 RealFeel 体感温度和预报的日照时数来规划您的一天。

请参阅 [AccuWeather 自动化示例](#accuweather-automation-examples)，获取可作为起点的示例。

## 前提条件

要使用此集成，您需要一个 AccuWeather API 密钥。

1. 前往 [AccuWeather APIs](https://developer.accuweather.com/) 页面并注册一个账户。
2. 订阅一个可用方案。如果您想为超过两个位置配置集成，您需要高于 **Starter** 的方案。
3. 在 **Subscriptions & Keys** 部分，创建一个应用程序以生成 API 密钥。

您可以在 [AccuWeather location search](https://developer.accuweather.com/core-weather/location-key-locations#location-search-by-location-key) 页面上测试您新创建的 API 密钥。

{% include integrations/config_flow.md %}

{% configuration_basic %}
API key:
  description: "在 AccuWeather APIs 门户中生成的 API 密钥。您可以在创建应用程序后，在 **Subscriptions & Keys** 部分找到它。"
Location:
  description: "您想要获取天气数据的位置。在地图上选择它。默认情况下，地图显示您的 Home Assistant 家庭位置。"
{% endconfiguration_basic %}

## 支持的功能

**AccuWeather** 集成为每个已配置的位置提供以下实体（entity）。部分传感器[默认处于禁用状态](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。您可以在设置集成后启用它们。

### 天气

- **天气（Weather）**
  - **描述**：该位置的当前天气和天气预报。可在仪表盘上与天气预报卡片一起使用，或在自动化和脚本中与 [`weather.get_forecasts`](/home-assistant/actions/weather.get_forecasts/) 动作一起使用。
  - **当前值**：天气状况、温度、体感温度、露点、湿度、气压、风速、阵风速度、风向、能见度、云量和紫外线指数。
  - **预报**：每日和每小时。
  - **备注**：该实体以位置命名。

### 当前状况传感器

- **体感温度（Apparent temperature）**
  - **描述**：考虑风和湿度后人体感知的室外温度。
  - **备注**：默认禁用。
- **云底高度（Cloud ceiling）**
  - **描述**：云底的高度。
  - **单位**：m
- **云量（Cloud cover）**
  - **描述**：天空被云覆盖的百分比。
  - **单位**：%
  - **备注**：默认禁用。
- **露点（Dew point）**
  - **描述**：空气被水蒸气饱和时的温度。
  - **备注**：默认禁用。
- **湿度（Humidity）**
  - **描述**：相对湿度。
  - **单位**：%
  - **备注**：默认禁用。
- **降水量（Precipitation）**
  - **描述**：过去一小时的降水量。
  - **单位**：mm/h
  - **属性**：
    - **类型**：降水的类型：`rain`、`snow`、`ice` 或 `mixed`。无降水时该值为空。
- **气压（Pressure）**
  - **描述**：大气压力。
  - **单位**：hPa
  - **备注**：默认禁用。
- **气压趋势（Pressure tendency）**
  - **描述**：大气压力变化的方向。
  - **选项**：下降、上升、稳定
- **RealFeel 温度（RealFeel temperature）**
  - **描述**：AccuWeather RealFeel 温度，用于描述天气给人的感觉。
- **RealFeel 阴凉处温度（RealFeel temperature shade）**
  - **描述**：AccuWeather 在阴凉处的 RealFeel 温度。
  - **备注**：默认禁用。
- **温度（Temperature）**
  - **描述**：当前的室外温度。
  - **备注**：默认禁用。
- **紫外线指数（UV index）**
  - **描述**：当前的紫外线指数。
  - **单位**：UV index
  - **属性**：
    - **等级**：紫外线等级：`low`、`moderate`、`high`、`very high` 或 `extreme`。
  - **备注**：默认禁用。
- **湿球温度（Wet bulb temperature）**
  - **描述**：通过向空气中蒸发水分所能达到的最低温度。
  - **备注**：默认禁用。
- **风寒温度（Wind chill temperature）**
  - **描述**：由气温和风共同作用产生的人体感知温度。
  - **备注**：默认禁用。
- **阵风速度（Wind gust speed）**
  - **描述**：阵风的速度。
  - **单位**：km/h
  - **备注**：默认禁用。
- **风速（Wind speed）**
  - **描述**：风速。
  - **单位**：km/h
  - **备注**：默认禁用。

### 每日预报传感器

该集成会为今天以及接下来的 4 天各创建一组预报传感器。每个传感器的名称以天数编号结尾。第 0 天是今天，第 1 天是明天，依此类推。例如，**Hours of sun day 1**。

只有当 AccuWeather 为您所在的位置提供某天的数据时，才会创建该天的预报传感器。尤其是空气质量和花粉数据，并非在所有地方都可用。

- **空气质量 第 N 天（Air quality day N）**
  - **描述**：预报的空气质量类别。
  - **选项**：Good、Moderate、Unhealthy、Very unhealthy、Hazardous
- **云量 第 N 天（Cloud cover day N）** 和 **云量 第 N 夜（Cloud cover night N）**
  - **描述**：白天和夜间预报的云量。
  - **单位**：%
  - **备注**：默认禁用。
- **天气状况 第 N 天（Condition day N）** 和 **天气状况 第 N 夜（Condition night N）**
  - **描述**：白天和夜间预报天气状况的文字描述。
- **草花粉 第 N 天（Grass pollen day N）**、**霉菌花粉 第 N 天（Mold pollen day N）**、**豚草花粉 第 N 天（Ragweed pollen day N）** 和 **树木花粉 第 N 天（Tree pollen day N）**
  - **描述**：每种花粉类型预报的花粉浓度。
  - **单位**：p/m³
  - **属性**：
    - **等级**：花粉等级：Low、Moderate、High、Very high 或 Extreme。
  - **备注**：默认禁用。
- **日照时数 第 N 天（Hours of sun day N）**
  - **描述**：预报的日照小时数。
  - **单位**：h
- **RealFeel 温度最高值 第 N 天（RealFeel temperature max day N）** 和 **RealFeel 温度最低值 第 N 天（RealFeel temperature min day N）**
  - **描述**：预报的最高和最低 RealFeel 温度。
- **RealFeel 阴凉处温度最高值 第 N 天（RealFeel temperature shade max day N）** 和 **RealFeel 阴凉处温度最低值 第 N 天（RealFeel temperature shade min day N）**
  - **描述**：预报的阴凉处最高和最低 RealFeel 温度。
  - **备注**：默认禁用。
- **太阳辐照度 第 N 天（Solar irradiance day N）** 和 **太阳辐照度 第 N 夜（Solar irradiance night N）**
  - **描述**：白天和夜间预报的太阳辐照度。
  - **单位**：W/m²
  - **备注**：默认禁用。
- **雷暴概率 第 N 天（Thunderstorm probability day N）** 和 **雷暴概率 第 N 夜（Thunderstorm probability night N）**
  - **描述**：白天和夜间预报的雷暴概率。
  - **单位**：%
- **紫外线指数 第 N 天（UV index day N）**
  - **描述**：预报的紫外线指数。
  - **单位**：UV index
  - **属性**：
    - **等级**：紫外线等级：Low、Moderate、High、Very high 或 Extreme。
- **阵风速度 第 N 天（Wind gust speed day N）** 和 **阵风速度 第 N 夜（Wind gust speed night N）**
  - **描述**：白天和夜间预报的阵风速度。
  - **单位**：km/h
  - **属性**：
    - **方向**：风向，例如 `n`、`nw` 或 `wsw`。
  - **备注**：默认禁用。
- **风速 第 N 天（Wind speed day N）** 和 **风速 第 N 夜（Wind speed night N）**
  - **描述**：白天和夜间预报的风速。
  - **单位**：km/h
  - **属性**：
    - **方向**：风向，例如 `n`、`nw` 或 `wsw`。

## AccuWeather 自动化示例

以下示例展示了如何在 Home Assistant 自动化中使用 AccuWeather 数据。它们只是起点，您可以对其进行调整以创建自己的自动化。

{% include docs/paste_yaml_tip.md %}

### 自动化：预报的紫外线指数较高时发送通知

当今天预报的紫外线指数超过 5 时，此自动化会向您的移动设备发送通知。**UV index day 0** 传感器显示今天的紫外线指数预报，并且默认处于启用状态。请将示例中的实体 ID 替换为您自己的 AccuWeather 传感器和移动设备的实体 ID。

- **触发器**：数值状态越过阈值
  - **实体**：Home UV index day 0（`sensor.home_uv_index_day_0`）
  - **高于**：`5`
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **标题**：`High UV index today`
  - **消息**：包含预报紫外线指数的消息

{% details "预报的紫外线指数较高时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the forecasted UV index is high"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.home_uv_index_day_0
      above: 5
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "High UV index today"
        message: >
          The forecasted UV index for today is
          {{ states('sensor.home_uv_index_day_0') }}.
{% endexample %}

{% enddetails %}

### 自动化：开始下雨时关闭花园洒水器

当 AccuWeather 报告您所在位置有降水时，此自动化会关闭您的花园洒水器。**Precipitation** 传感器显示过去一小时的降水量。请将示例中的实体 ID 替换为您自己的 AccuWeather 传感器和洒水器开关的实体 ID。

- **触发器**：数值状态越过阈值
  - **实体**：Home Precipitation（`sensor.home_precipitation`）
  - **高于**：`0`
- **动作**：关闭开关
  - **目标**：Garden sprinkler（`switch.garden_sprinkler`）

{% details "开始下雨时关闭花园洒水器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the garden sprinkler when it starts raining"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.home_precipitation
      above: 0
  actions:
    - action: switch.turn_off
      target:
        entity_id: switch.garden_sprinkler
{% endexample %}

{% enddetails %}

## 数据更新

默认情况下，该集成每 10 分钟{% term polling "polling 轮询" %}一次来自 AccuWeather API 的当前天气状况数据，每 6 小时轮询一次每日预报数据，每 30 分钟轮询一次每小时预报数据。

## 已知限制

- AccuWeather 会将您在地图上选择的坐标匹配到它的某个位置。每个 AccuWeather 位置只能添加一次，因此您无法添加两个匹配同一 AccuWeather 位置的地图点。
- 您的 AccuWeather 方案限制了 API 请求的数量。每个已配置的位置都会发出自己的请求，频率如[数据更新](#data-updates)中所述。达到限制后，实体将变为不可用。在 AccuWeather 重置限制后的下一次数据更新时，它们会重新变为可用。

## 故障排除

{% details "设置期间出现连接失败、API 密钥无效或请求超限" %}

### 症状：设置时显示“Failed to connect”、“Invalid API key”或请求超限消息

当您尝试设置集成时，表单会显示以下消息之一：

- "Failed to connect"
- "Invalid API key"
- "The allowed number of requests to the AccuWeather API has been exceeded. You have to wait or change the API key."

#### 描述

在创建条目之前，集成会向 AccuWeather 验证您的 API 密钥。该消息会告诉您出了什么问题：

- "Failed to connect"：Home Assistant 无法访问 AccuWeather 服务，或者该服务返回了错误。
- "Invalid API key"：AccuWeather 不接受您输入的密钥。
- "The allowed number of requests to the AccuWeather API has been exceeded..."：您的 AccuWeather 方案的请求限制目前已达到上限。

#### 解决方法

- 如果表单显示 "Failed to connect"，请检查 Home Assistant 是否可以访问互联网，然后重试。
- 如果表单显示 "Invalid API key"，请在 [AccuWeather APIs](https://developer.accuweather.com/) 页面的 **Subscriptions & Keys** 部分检查该密钥。重新复制密钥，并确保其中没有多余的空格。
- 如果表单显示请求超限消息，请稍等后再重试。您也可以输入来自其他 AccuWeather 账户或应用程序的 API 密钥。如果这种情况经常发生，请检查同一个 API 密钥是否也被其他应用程序或另一个 Home Assistant 安装使用。

{% enddetails %}

{% details "天气实体不可用" %}

### 症状：AccuWeather 实体变为不可用

AccuWeather 实体显示为不可用。如果这种情况发生在 Home Assistant 启动期间，{% my integrations title="**Settings** > **Devices & services**" %} 页面上的 AccuWeather 条目会显示 **Retrying setup**。{% my logs title="**Settings** > **System** > **Logs**" %} 中会包含类似 "An error occurred while retrieving weather current conditions data from the AccuWeather API: ..."、"An error occurred while retrieving weather forecast data from the AccuWeather API: ..." 或 "Timeout fetching ... data" 的消息。

#### 描述

当集成无法从 AccuWeather 获取数据时，它会将其实体标记为不可用。日志消息会告诉您原因：

- 冒号后的文本以 `RequestsExceededError` 开头：您的 AccuWeather 方案的请求限制已达到上限。您添加的每个位置都会发出自己的请求，因此添加位置会更快地耗尽限额。
- 冒号后的文本以 `ApiError` 开头：AccuWeather 返回了错误。这通常是暂时的。
- 冒号后的文本以 `ClientConnectorError` 开头：Home Assistant 无法访问 AccuWeather 服务。
- "Timeout fetching ... data"：AccuWeather 未及时响应。

#### 解决方法

1. 检查 Home Assistant 是否可以访问互联网。集成会自动重试，一旦 AccuWeather 响应，实体就会重新变为可用。
2. 要查看剩余的请求数量，请前往 {% my repairs title="**Settings** > **System** > **Repairs**" %}，选择三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **System information**。在 AccuWeather 部分查找 **Remaining allowed requests**。如果您添加了多个位置，该值来自其中一个位置。只有当它们使用相同的 API 密钥时，才适用于所有位置。
3. 如果请求已用尽，请等待 AccuWeather 再次允许请求。为避免这种情况，请删除不需要的位置，或在 [AccuWeather APIs](https://developer.accuweather.com/) 页面上订阅限额更高的方案。在下一次成功更新后，实体将重新变为可用。

{% enddetails %}

{% details "身份验证失败，请更新您的 API 密钥" %}

### 症状：Home Assistant 要求您重新验证 AccuWeather 集成

Home Assistant 要求您重新验证 AccuWeather 集成，或者日志中显示类似 "Authentication failed for Home, please update your API key" 的消息。消息中的名称是您的位置名称。

#### 描述

您的 API 密钥不再被 AccuWeather 接受。例如，当该密钥被删除，或它所属的应用程序在 [AccuWeather APIs](https://developer.accuweather.com/) 页面上被移除时，就会发生这种情况。

#### 解决方法

1. 检查 [AccuWeather APIs](https://developer.accuweather.com/) 页面上的 **Subscriptions & Keys** 部分。如果密钥缺失或不再有效，请在该处创建一个新密钥。
2. 如果 Home Assistant 显示重新验证提示，请选择它并输入新的 API 密钥。

{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
