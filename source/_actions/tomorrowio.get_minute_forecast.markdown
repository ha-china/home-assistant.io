---
title: "获取分钟级预报"
action: tomorrowio.get_minute_forecast
domain: tomorrowio
response: required
description: "获取某个位置的分钟级预报（临近预报），间隔为该位置配置的时长。数据来自最近一次计划更新，因此此动作不会使用任何 API 请求。降水量是每个间隔内的预期降水量，使用天气实体的降水量单位。"
related_actions:
  - weather.get_forecasts
---

使用此动作获取您的某个 Tomorrow.io 天气{% term entities %}的短期预报，也称为临近预报（nowcast）。它将近期未来划分为短时间间隔，因此您可以判断雨是否即将开始以及预计何时停止。

这比 `weather.get_forecasts` 动作的小时级预报更详细。当时间点很重要时可以使用它，例如在雨到达您家前几分钟给自己发送提醒。

每个间隔的长度是该位置的**Minutes between NowCast forecasts**（NowCast 预报间隔分钟数）设置：1、5、15、30 或 60 分钟。此动作最多返回 30 个间隔，因此 1 分钟设置覆盖接下来的半小时，60 分钟设置覆盖接下来的 30 小时。Tomorrow.io 提供的短于 60 分钟间隔的预报最多覆盖未来 6 小时，因此 15 分钟和 30 分钟设置返回的间隔较少。要更改此设置，请[重新配置该位置](/home-assistant/integrations/tomorrowio/#changing-a-location)。

此动作返回集成最近一次计划更新的数据，因此不会使用您的任何 Tomorrow.io API 请求，您可以随意频繁调用。数据的新鲜度取决于该次更新，已经结束的间隔会被排除。

{% include actions/ui_header.md %}

要从自动化或脚本中获取分钟级预报：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要读取的数据。在 **By target** 下（参见[目标](#targets)），选择您想要获取预报的 Tomorrow.io 天气实体。您也可以选择一个区域、设备或标签。
6. 从该目标显示的动作中，选择 **Tomorrow.io: Get minute forecast**。
7. 在 **Response variable** 字段中，输入一个名称来存储数据，例如 `nowcast`。
8. 选择 **Save**。

### 界面中的选项

此动作除了目标之外没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `tomorrowio.get_minute_forecast`。由于它返回数据，请将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: tomorrowio.get_minute_forecast
  target:
    entity_id: weather.home_daily
  response_variable: nowcast
{% endexample %}

这会将 `weather.home_daily` 的临近预报存储在 `nowcast` 中。

### YAML 中的选项

此动作除了目标之外没有任何选项。

{% include actions/targets.md domain="weather" entity_type="Tomorrow.io weather entity" example="weather.home_daily" %}

## 响应数据

{% include actions/response.md %}

响应的结构与 `weather.get_forecasts` 的响应相同。它以每个目标天气实体的实体 ID 为键，并且对于每个实体，它包含一个 `forecast` 列表，按时间顺序每个间隔对应一个条目。每个条目可以包含以下字段：

- `datetime`：间隔开始的时间。
- `condition`：预期的天气状况，例如 `sunny` 或 `rainy`。
- `precipitation`：该间隔内的预期降水量。
- `precipitation_probability`：降水的可能性，从 0 到 100。
- `temperature`：预期温度。
- `dew_point`：预期露点。
- `humidity`：预期相对湿度，以百分比表示。
- `wind_bearing`：预期风向，以度为单位。
- `wind_speed`：预期风速。

数值使用天气实体的单位，与 `weather.get_forecasts` 相同。`precipitation` 值不会四舍五入，因为短间隔内的降水量可能非常小。当 Tomorrow.io 未提供某个字段的值时，该字段会被省略；当尚无临近预报数据时，列表为空。

一个简化的响应示例如下：

```yaml
weather.home_daily:
  forecast:
    - datetime: "2026-11-12T17:55:00+00:00"
      condition: rainy
      precipitation: 0.1
      precipitation_probability: 75
      temperature: 8.2
      wind_bearing: 315
      wind_speed: 14.4
    - datetime: "2026-11-12T18:00:00+00:00"
      condition: cloudy
      precipitation: 0
      precipitation_probability: 10
      temperature: 8.1
      wind_bearing: 312
      wind_speed: 13.7
```

## 温馨提示

- 每个条目覆盖一个所配置长度的间隔，从其 `datetime` 开始。
- 降水量是每个间隔的量，而不是每小时。要获取某个时间段的总降水量，请将该时间段内各间隔的降水量相加。
- 更改间隔长度会重新加载集成，从而获取新数据。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在下雨前获得提醒

每 5 分钟检查一次临近预报，当预计未来半小时内会下雨时发送通知。如果已经在下雨，则保持安静，因此您只会在雨开始前收到提醒。由于此动作不使用任何 API 请求，频繁检查不会产生任何费用。

- **触发器**：时间模式，每 5 分钟
- **动作**：Tomorrow.io: Get minute forecast
  - **目标**：Home Daily（`weather.home_daily`）
  - **响应变量**：`nowcast`
- **条件**：模板，当前没有下雨且预计 30 分钟内会下雨
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a heads-up before rain starts" %}

{% example %}
automation: |
  alias: "Warn me before rain starts"
  triggers:
    - trigger: time_pattern
      minutes: /5
  actions:
    - action: tomorrowio.get_minute_forecast
      target:
        entity_id: weather.home_daily
      response_variable: nowcast
    - variables:
        intervals: "{{ nowcast['weather.home_daily']['forecast'] }}"
        next_rain: >
          {{ intervals | selectattr('precipitation', 'defined')
             | selectattr('precipitation', '>', 0) | first | default(none) }}
    - condition: template
      value_template: >
        {{ next_rain is not none
           and 0 < as_timestamp(next_rain['datetime'])
                   - now().timestamp() < 1800 }}
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          Rain expected in about
          {{ ((as_timestamp(next_rain['datetime'])
               - now().timestamp()) / 60) | round | int }} minutes.
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
