---
title: "获取雷达预报"
action: irm_kmi.get_forecasts_radar
domain: irm_kmi
response: required
description: "获取 IRM KMI 天气实体的可用降雨雷达预报。"
related_actions:
  - weather.get_forecasts
---

使用此动作获取您的某个 IRM KMI 天气实体的降雨雷达预报。每个条目对应一帧雷达图像，包含预期的降雨强度，因此您可以了解是否即将下雨以及雨势有多大。

[`weather.get_forecasts`](/home-assistant/actions/weather.get_forecasts/) 提供的常规预报涵盖数小时和数天。此动作仅涵盖降水，每个雷达帧对应一个条目。适用于短期决策，例如在阵雨来临前暂停浇灌花园。

{% include actions/ui_header.md %}

要从自动化或脚本中获取雷达预报：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要获取预报的 IRM KMI 天气实体。
6. 在该目标显示的动作中，选择 **Royal Meteorological Institute of Belgium: Get radar forecasts**。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `radar`。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Include past forecasts:
  description: 是否同时返回当前帧之前的雷达帧。当前帧始终会返回。默认禁用。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `irm_kmi.get_forecasts_radar`。由于它会返回数据，请将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: irm_kmi.get_forecasts_radar
  target:
    entity_id: weather.brussels
  response_variable: radar
{% endexample %}

这会将 `weather.brussels` 的雷达预报存储在 `radar` 中。

### YAML 中的选项

{% options_yaml %}
include_past_forecasts:
  description: >
    是否同时返回当前帧之前的雷达帧。当前帧始终会返回。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/targets.md domain="weather" entity_type="IRM KMI weather entity" example="weather.brussels" %}

## 响应数据

{% include actions/response.md %}

响应以每个目标天气实体的实体 ID 为键。对于每个实体，响应包含一个 `forecast` 列表，每个雷达帧对应一个条目，按从旧到新排序。每个条目包含以下字段：

- `datetime`：雷达帧的开始时间。
- `precipitation`：预期的降雨强度，单位为 mm/h。当提供方未报告该帧的强度时为 `null`。
- `rain_forecast_min` 和 `rain_forecast_max`：预期降雨强度的下限和上限，单位为 mm/h。
- `might_rain`：该帧期间是否可能下雨。
- `unit`：降雨强度的单位，`mm/h`。

一个简化的响应示例如下：

```yaml
weather.brussels:
  forecast:
    - datetime: "2023-12-28T15:10:00+01:00"
      precipitation: 0.6
      rain_forecast_min: 0.3
      rain_forecast_max: 0.9
      might_rain: true
      unit: mm/h
    - datetime: "2023-12-28T15:20:00+01:00"
      precipitation: 0.3
      rain_forecast_min: 0.0
      rain_forecast_max: 0.6
      might_rain: true
      unit: mm/h
```

## 注意事项

- 不包含过去的预报时，第一个条目是覆盖当前时间的雷达帧。其 `datetime` 是该帧的开始时间，因此可能是几分钟之前。
- 在比利时和卢森堡，帧间隔为 10 分钟；在荷兰为 5 分钟。不要指望帧的数量是固定的。
- 此动作使用集成上次更新时的雷达数据，不会向提供方发送新的请求。
- 如果提供方没有该位置的雷达数据，动作将失败并报错 "The rain radar reported no forecast for this location"。请在下次更新后重试。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：雨要来了时跳过洒水器

在傍晚浇灌运行之前，检查雷达，只有在所有帧中都没有显示降雨时才打开洒水器。

- **触发器**：时间，20:00:00
- **动作**：获取雷达预报
  - **目标**：Brussels（`weather.brussels`）
  - **响应变量**：`radar`
- **条件**：模板，没有任何帧有雨
- **动作**：打开开关
  - **目标**：洒水器（`switch.sprinklers`）

{% details "雨要来了时跳过洒水器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Water the garden unless rain is coming"
  triggers:
    - trigger: time
      at: "20:00:00"
  actions:
    - action: irm_kmi.get_forecasts_radar
      target:
        entity_id: weather.brussels
      response_variable: radar
    - condition: template
      value_template: >
        {{ radar['weather.brussels'].forecast
           | map(attribute='precipitation')
           | reject('none')
           | select('gt', 0)
           | list
           | count == 0 }}
    - action: switch.turn_on
      target:
        entity_id: switch.sprinklers
{% endexample %}

{% enddetails %}

### 自动化：下雨前提前提醒

每 10 分钟检查一次雷达，当当前无雨但后续帧中显示有雨时发送通知。随着雨的临近，您可能会收到多次相同的提醒。

- **触发器**：时间模式，每 10 分钟
- **动作**：获取雷达预报
  - **目标**：Brussels（`weather.brussels`）
  - **响应变量**：`radar`
- **条件**：模板，当前帧无雨且后续帧有雨
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "下雨前提前提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Warn me before rain starts"
  triggers:
    - trigger: time_pattern
      minutes: /10
  actions:
    - action: irm_kmi.get_forecasts_radar
      target:
        entity_id: weather.brussels
      response_variable: radar
    - variables:
        rates: >
          {{ radar['weather.brussels'].forecast
             | map(attribute='precipitation')
             | list }}
    - condition: template
      value_template: >
        {{ rates[0] == 0
           and rates | reject('none') | select('gt', 0) | list | count > 0 }}
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Rain is on its way."
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
