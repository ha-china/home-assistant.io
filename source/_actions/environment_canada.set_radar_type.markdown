---
title: "设置雷达类型"
action: environment_canada.set_radar_type
domain: environment_canada
description: "设置 Environment Canada 雷达摄像头显示的雷达图像类型。"
related_actions:
  - environment_canada.get_alerts
  - environment_canada.get_forecasts
  - environment_canada.get_precipitation_forecast
---

使用此动作设置 Environment Canada 雷达摄像头获取的雷达图像类型。默认情况下，摄像头在 4 月 1 日至 11 月 30 日显示降雨雷达，在 12 月 1 日至 3 月 31 日显示降雪雷达。通过此动作，你可以自行切换图层，例如在提前到来的寒潮期间显示降雪雷达。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）设置雷达类型：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你要创建新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择你要更改的雷达摄像头。
6. 在该目标显示的动作中，在 **Environment Canada** 下，选择 **Set radar type**。
7. 选择你希望摄像头显示的 **Radar type**。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Radar type:
  description: 要显示的雷达图层。可选 Auto、Rain、Snow 或 Precipitation 类型。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `environment_canada.set_radar_type`。一个基本示例如下：

{% example %}
action: |
  action: environment_canada.set_radar_type
  target:
    entity_id: camera.home_radar
  data:
    radar_type: Rain
{% endexample %}

这会将 `camera.home_radar` 设置为显示降雨雷达图层。

### YAML 中的选项

{% options_yaml %}
radar_type:
  description: >
    要显示的雷达图层。可选 Auto、Rain、Snow 或 Precipitation 类型。
    设置为 Auto 时，摄像头会根据一年中的时间自动选择降雨或降雪。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="camera" %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：天气变冷时切换到降雪雷达

当室外温度降至冰点以下时，将雷达摄像头切换为显示降雪图层。

- **触发器**：数值状态越过阈值
  - **实体（entity）**：Home temperature
  - **低于**：`0`
- **动作**：Environment Canada: Set radar type
  - **目标**：Home radar
  - **Radar type**：Snow

{% details "切换到降雪雷达的 YAML 示例" %}

{% example %}
automation: |
  alias: "Snow radar when it freezes"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.home_temperature
      below: 0
  actions:
    - action: environment_canada.set_radar_type
      target:
        entity_id: camera.home_radar
      data:
        radar_type: Snow
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
