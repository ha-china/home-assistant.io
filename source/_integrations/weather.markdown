---
description: 关于如何在 Home Assistant 中设置天气（Weather）平台的说明。
ha_release: 0.32
ha_domain: weather
---

**天气（Weather）**{% term integration %}从网络服务收集气象信息，并显示给定位置的天气状况及其他详细信息。

{% include integrations/building_block_integration.md %}

要查看天气集成列表，请在集成页面上选择[天气类别](/home-assistant/integrations/#weather)。

请阅读您所用天气提供商的{% term integration %}文档，了解如何进行设置。

Home Assistant 目前支持免费的天气服务，其中部分服务需要注册。

## 状态与状态属性

天气{% term entity %}的状态用于指示当前的整体天气状况，例如“多云”或“晴天”。

### 天气状况映射

`weather`{% term entity %}可以提供下面列出的状况作为其状态：

- **晴朗，夜间**：夜间天空晴朗。`clear-night`。
- **多云**：天空中有许多云。`cloudy`。
- **雾**：有浓雾或雾气，能见度降低。`fog`。
- **冰雹**：正在下冰雹。`hail`。
- **雷电**：正在发生闪电/雷暴。`lightning`。
- **雷电，雨天**：正在发生闪电/雷暴并伴有降雨。`lightning-rainy`。
- **局部多云**：天空部分被云覆盖。`partlycloudy`。
- **大雨**：正在下大雨。`pouring`。
- **雨天**：正在下雨。`rainy`。
- **雪天**：正在下雪。`snowy`。
- **雪天，雨天**：同时下雪和下雨。`snowy-rainy`。
- **晴天**：天空晴朗，阳光明媚。`sunny`。
- **大风**：正在刮风。`windy`。
- **大风，多云**：刮风且多云。`windy-variant`。
- **异常**：正在发生异常天气状况。`exceptional`。

### 状态属性

详细的天气状况以及这些状况所使用的计量单位由状态属性表示。天气{% term entity %}可能不支持所有状态属性。

```yaml
apparent_temperature: 12.0
cloud_coverage: 0
dew_point: 5.0
humidity: 76
precipitation_unit: mm
pressure: 1019
pressure_unit: hPa
temperature: 14.2
temperature_unit: °C
uv_index: 2
visibility: 10
visibility_unit: km
wind_bearing: 260
wind_gust_speed: 51.56
wind_speed: 35.17
wind_speed_unit: km/h
```

{% include integrations/actions.md %}

## 示例

{% details "使用 get_forecasts 的模板传感器示例" %}

包含每小时天气预报的[模板传感器](/home-assistant/integrations/template#yaml-configuration)示例

```yaml
template:
  - triggers:
      - trigger: time_pattern
        hours: /1
    actions:
      - action: weather.get_forecasts
        data:
          type: hourly
        target:
          entity_id: weather.home
        response_variable: hourly
    sensor:
      - name: Temperature forecast next hour
        unique_id: temperature_forecast_next_hour
        state: >
          {{
            hourly['weather.home'].forecast[0].temperature
          }}
        unit_of_measurement: "°C"
```

{% enddetails %}

{% details "动作响应示例" %}

```yaml
weather.tomorrow_io_home_nowcast:
  forecast:
    - datetime: "2023-12-07T13:00:00+00:00"
      condition: cloudy
      precipitation_probability: 0
      wind_bearing: 241.19
      temperature: 0.1
      dew_point: -1.9
      wind_speed: 16.88
      precipitation: 0
      humidity: 86
    - datetime: "2023-12-07T14:00:00+00:00"
      condition: cloudy
      precipitation_probability: 0
      wind_bearing: 232.41
      temperature: 0.8
      dew_point: -2.8
      wind_speed: 17.82
      precipitation: 0
      humidity: 77
    - datetime: "2023-12-07T15:00:00+00:00"
      condition: cloudy
      precipitation_probability: 0
      wind_bearing: 236.09
      temperature: 1.1
      dew_point: -2.6
      wind_speed: 17.89
      precipitation: 0
      humidity: 77
weather.toronto_forecast:
  forecast:
    - datetime: "2023-12-07T14:00:00+00:00"
      condition: snowy
      precipitation_probability: 40
      temperature: 0
    - datetime: "2023-12-07T15:00:00+00:00"
      condition: snowy
      precipitation_probability: 40
      temperature: 0
    - datetime: "2023-12-07T16:00:00+00:00"
      condition: snowy
      precipitation_probability: 40
      temperature: 0
```

{% enddetails %}
