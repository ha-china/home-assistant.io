---
description: 来自加拿大环境部的天气数据。
ha_release: 0.95
ha_domain: environment_canada
---

**Environment Canada** {% term integration %} 集成为加拿大地区提供来自[加拿大环境与气候变化部](https://weather.gc.ca/index_e.html)的气象数据。

{% include integrations/config_flow.md %}

## 位置选择

使用以下任一方式选择您的天气位置：

- 站点选择器：从所有 Environment Canada 气象站的下拉列表中选择一个站点位置。
- 坐标：提供纬度和经度以自动查找最近的站点（默认为您的 Home Assistant 位置）。

## 实体

该集成将创建下面列出的实体。

### 天气

- 当前状况、每日预报和每小时预报

### 雷达地图（摄像头）

- 过去 3 小时的雷达图像循环。
- 此实体[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)，可以在条目的设置对话框中启用。
- 雷达显示设置可以通过集成选项进行自定义。请参阅下方的[雷达摄像头选项](#radar-camera-options)。

### 传感器

#### 状况和预报

- 当前状况
- 预报摘要
- 当前状况的[图标代码](https://dd.weather.gc.ca/today/citypage_weather/docs/Current_Conditions_Icons-Icones_conditions_actuelles.pdf)
- 气压
- 气压趋势
- 湿度
- 能见度
- 紫外线指数
- 空气质量健康指数（AQHI）

#### 温度

- 温度
- 预报最高温度
- 预报最低温度
- 露点
- 风寒指数（仅在温度低于 0ºC 时）
- 湿热指数（Humidex，仅在温度高于 19ºC 时）

#### 风

- 风速
- 阵风
- 风向
- 风的方位角

#### 降水

- 降水概率

#### 警报

- 警告（Warnings）
- 监视（Watches）
- 咨询（Advisories）
- 声明（Statements）
- 结束（Endings）

警报传感器使用当前警报的数量作为其状态，并带有一个包含每条警报标题的属性。

## 雷达摄像头选项

您可以自定义雷达显示设置，这些设置分为四个部分。

### 地图

- **地图半径**：雷达地图的半径（以公里为单位），范围为 10 到 2,000 公里（默认：200 公里）。

### 雷达

- **雷达类型**：要显示的雷达图层：**雨**、**雪**或**降水类型**（显示降水类型的复合图层）。默认为**降水类型**。
- **色标**：**雨**和**雪**雷达图像中的颜色数量，可以是 **8 色**或 **14 色**（默认：**14 色**）。此设置不适用于**降水类型**雷达类型，后者始终使用自己的色标。
- **雷达不透明度**：雷达叠加层的不透明度，范围为 0 到 100（默认：65）。
- **显示图例**：是否在雷达图像上显示颜色图例（默认：关闭）。

### 时间

- **过去分钟数**：雷达动画回溯的时间长度（以分钟为单位），范围为 0 到 180（默认：0，即使用 Environment Canada 提供的全部可用历史记录）。
- **未来分钟数**：使用 Environment Canada 的短期预报（临近预报）数据将雷达循环延伸到当前时间之后，以分钟为单位，范围为 0 到 72（默认：0，无外推帧）。此设置仅适用于**雨**和**雪**雷达类型；对**降水类型**无效。
- **显示时间戳**：是否在雷达图像上显示时间戳（默认：开启）。

### 图像

此部分默认折叠。

- **平滑雷达图像**：是否平滑雷达图像而不是保留其像素化效果。开启此选项会使用更多带宽（默认：关闭）。
- **循环帧率**：雷达动画的帧率，范围为每秒 1 到 30 帧（FPS）（默认：5 FPS）。

### 配置雷达摄像头显示

要配置雷达摄像头显示：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 **Environment Canada** 集成。
3. 选择 **Configure**（齿轮图标）。
4. 更改您想要的选项。
5. 选择 **Submit**。

更改这些设置会重新加载集成，因此新的雷达设置会立即生效。在重新加载期间，雷达摄像头实体会短暂不可用。

## 解决问题

Environment Canada 服务非常稳定，并提供高质量的数据。在提交问题报告或在论坛发帖之前，您可以采取以下一些步骤。

### 服务中断

虽然不常见，但 Environment Canada 服务曾出现过一些中断和不稳定的情况。如果您在日志中看到类似下面的错误消息，这极不可能是此集成的问题，而很可能是 Environment Canada 服务的问题。

```txt
2022-10-05 12:25:08.619 ERROR (MainThread) [homeassistant.components.environment_canada] Timeout fetching environment_canada weather data
```

首先应该检查该服务是否存在已知问题。在 [Environment Canada 邮件列表](https://comm.collab.science.gc.ca/mailman3/hyperkitty/list/dd_info@comm.collab.science.gc.ca/)上查找最近的消息（[示例消息](https://comm.collab.science.gc.ca/mailman3/hyperkitty/list/dd_info@comm.collab.science.gc.ca/thread/QJHBU7C5MWICGFHETGQ5752MUWR6OZ6G/)）。下一步是在论坛上发帖。答案通常已经有人知道了。

### 传感器 `unavailable` 或 `unknown`

并非所有气象站都提供完整的天气/传感器数据集。此集成获取的数据可以在[这里](https://dd.weather.gc.ca/today/citypage_weather/)找到。浏览您所在站点的 XML 数据将帮助您了解哪些数据（不）可用。

## 模板传感器

下面的配置片段添加了[模板传感器](/home-assistant/integrations/template/)。更多示例请参阅[天气集成](/home-assistant/integrations/weather/)。

将 `NAME` 替换为您配置中使用的天气实体。

### 体感温度

一个考虑了湿热指数或风寒指数的传感器，用于表示温度的体感。

```yaml
template:
  - sensor:
    - name: "Feels Like"
      device_class: temperature
      unit_of_measurement: "°C"
      state: >
        {% if not is_state('sensor.NAME_humidex', 'unknown') %}
          {{ states('sensor.NAME_humidex') }}
        {% elif not is_state('sensor.NAME_wind_chill', 'unknown') %}
          {{ states('sensor.NAME_wind_chill') }}
        {% else %}
          {{ states('sensor.NAME_temperature') | round(0) }}
        {% endif %}
```

### 附加预报数据

下面的配置片段添加了一个模板传感器，其中包含作为属性的当前预报信息以及当天的预报文本摘要。

```yaml
- trigger:
    - trigger: time_pattern
      hours: "/4"
    - trigger: homeassistant
      event: start
    - trigger: event
      event_type: event_template_reloaded
  actions:
    - action: environment_canada.get_forecasts
      target:
        entity_id: weather.NAME
      response_variable: forecasts
  sensor:
    - name: Weather Forecast Daily
      unique_id: weather_forecast_daily
      state: "{{ states('weather.NAME') }}"
      attributes:
        daily: "{{ forecasts['weather.NAME']['daily_forecast'] }}"
        hourly: "{{ forecasts['weather.NAME']['hourly_forecast'] }}"
        summary: "{{ forecasts['weather.NAME']['daily_forecast'][0]['text_summary'] }}"
        temperature_unit: "{{ state_attr('weather.NAME', 'temperature_unit') }}"
```

### 警报

要在一个包含所有警报数据的传感器中获取警报，请使用以下配置，并将 `CONFIG_ENTRY_ID` 替换为实际的 `config_entry_id`。注意，这会每分钟更新一次传感器，请根据您的需要进行调整。Environment Canada 集成每 5 分钟更新一次预报数据，其中包括警报。

```yaml
- trigger:
    - trigger: time_pattern
      minutes: "/1"
    - trigger: homeassistant
      event: start
    - trigger: event
      event_type: event_template_reloaded
  actions:
    - action: environment_canada.get_alerts
      data:
        config_entry_id: "CONFIG_ENTRY_ID"
      response_variable: alerts
  sensor:
    - name: "Medicine Hat Alert Data"
      unique_id: "CONFIG_ENTRY_ID"
      state: "{{ alerts.values() | map('length') | sum }}"
      attributes:
        alerts: "{{ alerts }}"
```

{% include integrations/actions.md %}
