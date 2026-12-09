---
description: 关于如何在 Home Assistant 中集成 buienradar.nl 天气的说明。
ha_release: 0.47
ha_domain: buienradar
---

**Buienradar** {% term integration %} 使用 [buienradar.nl](https://buienradar.nl/) 作为您所在位置当前气象数据的来源。天气预报由 Buienradar 提供，它为荷兰的用户提供了一个提供详细天气信息的网络服务。

系统会根据 Home Assistant 配置中（或 Buienradar 天气/传感器集成中）指定的位置，自动选择相关的气象站。所有可用气象站的地图可以在[这里](https://www.google.com/maps/d/embed?mid=1NivHkTGQUOs0dwQTnTMZi8Uatj0)找到。

除了天气平台之外，目前还支持以下附加设备类型：

- [摄像头](#camera)：雷达地图
- [传感器](#sensor)：扩展天气数据

{% include integrations/config_flow.md %}

## 摄像头

`buienradar` 摄像头平台使用 [buienradar.nl](https://buienradar.nl/) 作为最新降雨雷达地图的来源。整个荷兰的概览图像会被加载并作为摄像头显示在 Home Assistant 中。荷兰是默认国家，可以更改为比利时（参见[选项](#options)）。

在内部，此集成使用 buienradar.nl 上[记录](https://www.buienradar.nl/overbuienradar/gratis-weerdata)的雷达地图图像。
下载的图像会被缓存，以防止 Home Assistant 在检查摄像头新图像时每分钟多次向 buienradar.nl 发起新请求。

摄像头{% term entity %}默认处于禁用状态，应先[启用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)它才能读取摄像头图像。

## 传感器

**Buienradar** {% term integration %} 将设置包含更详细天气数据的独立传感器{% term entities %}。所选气象站将提供所有天气数据，但预报降水除外。预报降水数据将使用您的实际 GPS 位置（而不是最近气象站的位置）从 Buienradar 获取。传感器实体默认处于禁用状态，应先启用它们才会更新数据。

将创建以下{% term entities %}：

- **Station name**：所选气象站的名称
- **Barometer forecast**：数值形式的气压预报（1 到 7）
- **Barometer forecast name**：气压预报的文字表示，例如雷暴或稳定
- **Condition code**：标识当前天气状况的符号和唯一代码 
  - `a`：晴朗/无云
  - `b`：晴朗与中云或低云混合
  - `j`：晴朗与高云混合
  - `o/r`：局部多云（字符递增表示状况加剧）
  - `c`：浓云密布
  - `p`：多云
  - `d`：多云与局部雾交替
  - `n`：晴朗且有局部薄雾或雾
  - `f`：多云与小雨交替
  - `h/k/l`：有雨（字符递增表示状况加剧）
  - `q`：浓云密布且有雨
  - `w`：浓云密布且有雨和冬季降水
  - `m`：浓云密布且有小雨
  - `u`：多云且有小雪
  - `i/v`：浓云密布且有小雪（字符递增表示状况加剧）
  - `t`：（大雪）
  - `g`：（晴朗且（可能）有强闪电）
  - `s`：（多云且（可能）有强（雷暴）阵雨）
- **Condition**：符号和当前天气状况（`clear`、`cloudy`、`fog`、`rainy`、`snowy` 或 `lightning`）
- **Condition detailed**：符号和详细的当前天气状况（`clear`、`partlycloudy`、`cloudy`、`partlycloudy-fog`、`partlycloudy-light-rain`、`partlycloudy-rain`、`light-rain`、`rainy`、`snowy-rainy`、`partlycloudy-light-snow`、`partlycloudy-snow`、`light-snow`、`snowy`、`partlycloudy-lightning` 或 `lightning`）
- **Condition exact**：符号和完整的当前天气状况（英文）
- **Symbol**：当前天气的符号及完整的当前状况（荷兰语）
- **Feel temperature**：当前风寒指数（单位为[°C](https://en.wikipedia.org/wiki/Celsius)）
- **Humidity**：相对湿度（单位为 %）
- **Temperature**：当前温度（单位为[°C](https://en.wikipedia.org/wiki/Celsius)）
- **Ground temperature**：当前地面温度（单位为[°C](https://en.wikipedia.org/wiki/Celsius)）
- **Wind speed**：风速（单位为[km/h](https://en.wikipedia.org/wiki/Kilometres_per_hour)）
- **Wind force**：风速/风力（单位为[Bft](https://en.wikipedia.org/wiki/Beaufort_scale)）
- **Wind direction**：风的来向，例如 N（北）、Z（南）或 NO（东北）
- **Wind azimuth**：以度数表示的风的来向，正北为 0°，顺时针递增
- **Pressure**：海平面气压（单位为[hPa](https://en.wikipedia.org/wiki/Hectopascal)）
- **Visibility**：能见度（单位为[m](https://en.wikipedia.org/wiki/Metre)）
- **Wind gust**：阵风风速（[km/h](https://en.wikipedia.org/wiki/Kilometres_per_hour)）
- **Precipitation**：降水量/降雨量（单位为 mm/h）
- **Precipitation forecast average**：给定时间段内的平均预期降水量/降雨量（单位为 mm/h）
- **Precipitation forecast total**：给定时间段内的预期总降水量/降雨量（单位为 mm）。配置时间段内的预期总降雨量等于 _precipitation_forecast_total_/_timeframe_ mm/min。因此，如果时间段配置为 30 分钟且值为 5，则预期降雨量为 30 分钟内 5 mm，相当于 10 mm/h。如果时间段设置为 90 分钟且值为 5，则预期降雨量为 90 分钟内 5 mm，相当于 3.3 mm/h。
- **Irradiance**：太阳辐射强度，单位为瓦特每平方米（[W/m2](https://en.wikipedia.org/wiki/W/m2)）
- **Rain last 24h**：过去 24 小时的降雨量（单位为[mm](https://en.wikipedia.org/wiki/Millimeter)）
- **Rain last hour**：过去一小时的降雨量（单位为[mm](https://en.wikipedia.org/wiki/Millimeter)）
- **Temperature n days ahead**：n 天后的预报温度（单位为[°C](https://en.wikipedia.org/wiki/Celsius)）
- **Minimum temperature n days ahead**：n 天后的预报最低温度（单位为[°C](https://en.wikipedia.org/wiki/Celsius)）
- **Rain chance n days ahead**：n 天后的预报降雨概率（单位为 %）
- **Sun chance n days ahead**：n 天后的预报日照概率（单位为 %）
- **Rain n days ahead**：n 天后的预报降雨量（单位为[mm](https://en.wikipedia.org/wiki/Millimeter)）；为 `Minimum rain n days ahead` 和 `Maximum rain n days ahead` 的平均值
- **Minimum rain n days ahead**：n 天后的预报最小降雨量（单位为[mm](https://en.wikipedia.org/wiki/Millimeter)）
- **Maximum rain n days ahead**：n 天后的预报最大降雨量（单位为[mm](https://en.wikipedia.org/wiki/Millimeter)）
- **Wind azimuth n days ahead**：n 天后以度数表示的风的来向，正北为 0°，顺时针递增（由 `Wind direction n days ahead` 推导得出）
- **Wind direction n days ahead**：n 天后风的来向。例如，N（北）、Z（南）或 NO（东北）。
- **Wind force n days ahead**：n 天后的预期风力（单位为[Bft](https://en.wikipedia.org/wiki/Beaufort_scale)）
- **Wind speed n days ahead**：n 天后的预期风速（单位为[m/s](https://en.wikipedia.org/wiki/M/s)）（由 `Wind force n days ahead` 推导得出）
- **Condition code n days ahead**：n 天后预期状况的符号和状况代码
- **Condition n days ahead**：n 天后预期状况的符号和状况
- **Detailed condition n days ahead**：n 天后预期状况的符号和详细状况
- **Full condition n days ahead**：n 天后预期状况的符号和完整状况

{% include integrations/option_flow.md %}

{% configuration_basic %}
country_code:
  description: 您可以指定要在摄像头上显示的国家/地区代码（NL 或 BE）。
delta:
  description: 摄像头图像更新之间的时间间隔（秒）
timeframe:
  description: 降水预报传感器向前查看的分钟数（最小 5，最大 120）。
{% endconfiguration_basic %}

{% note %}

**使用声明**
Buienradar 为个人和企业（网站/内网）免费提供天气数据。天气数据仅允许用于**非商业目的**。请参阅[完整使用声明](https://www.buienradar.nl/overbuienradar/gratis-weerdata)以确认您的用途或申请许可。

{% endnote %}
