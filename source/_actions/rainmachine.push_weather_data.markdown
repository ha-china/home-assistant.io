---
title: "推送天气数据"
action: rainmachine.push_weather_data
domain: rainmachine
description: "将 Home Assistant 的天气数据发送到 RainMachine 设备。"
related_actions:
  - rainmachine.push_flow_meter_data
---

**RainMachine: Push weather data**（推送天气数据）动作将 Home Assistant 中的天气测量数据发送到 RainMachine 控制器。RainMachine 使用这些数据来决定浇水量，因此为其提供准确的本地天气数据可以改善其浇水决策。

当您在 Home Assistant 中拥有个人气象站，并希望 RainMachine 使用其读数（替代或补充在线预报）时，此功能非常有用。

{% include actions/ui_header.md %}

要从自动化或脚本推送天气数据：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation**（创建自动化）> **Create new automation**（创建新自动化）。
3. 如果您正在设置新的自动化，请在 **When**（当）部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do**（然后执行）部分，选择 **Add action**（添加动作）。
5. 在搜索框中搜索并选择 **RainMachine: Push weather data**。
6. 选择 **Controller**（控制器）并设置您要发送的天气值。
7. 选择 **Save**（保存）。

### UI 中的选项

{% options_ui %}
Controller:
  description: 要推送天气数据的控制器。
  required: true
Timestamp:
  description: 天气数据的 UNIX 时间戳。如果省略，则使用调用时控制器的本地时间。
  required: false
Min temperature:
  description: 当前周期内的最低温度，单位为 °C。
  required: false
Max temperature:
  description: 当前周期内的最高温度，单位为 °C。
  required: false
Temperature:
  description: 当前温度，单位为 °C。
  required: false
Wind speed:
  description: 当前风速，单位为 m/s。
  required: false
Solar radiation:
  description: 每日太阳辐射，单位为 MJ/m²/d。
  required: false
Evapotranspiration:
  description: 蒸散量，单位为 mm。
  required: false
Quantitative Precipitation Forecast:
  description: 定量降水预报（QPF），单位为 mm。发送每小时或每天的实测或预报值，而不是累计值。
  required: false
Measured rainfall:
  description: 实测降雨量，单位为 mm。发送每小时或每天的实测或预报值，而不是累计值。
  required: false
Min relative humidity:
  description: 当前周期内的最低相对湿度，单位为 %RH。
  required: false
Max relative humidity:
  description: 当前周期内的最高相对湿度，单位为 %RH。
  required: false
Weather condition code:
  description: 当前天气状况代码（WNUM）。
  required: false
Barometric pressure:
  description: 当前气压，单位为 kPa。
  required: false
Dew point:
  description: 当前露点，单位为 °C。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `rainmachine.push_weather_data`。一个基本示例如下：

{% example %}
action: |
  action: rainmachine.push_weather_data
  data:
    device_id: 4de41b1e3d8f0b6e3c0e2a3b1f5a7c9d
    temperature: 21.5
    rain: 2.4
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要推送天气数据的控制器。
  required: true
  type: string
timestamp:
  description: >
    天气数据的 UNIX 时间戳。如果省略，则使用调用时控制器的
    本地时间。
  required: false
  type: integer
mintemp:
  description: >
    当前周期内的最低温度，单位为 °C。
  required: false
  type: float
maxtemp:
  description: >
    当前周期内的最高温度，单位为 °C。
  required: false
  type: float
temperature:
  description: >
    当前温度，单位为 °C。
  required: false
  type: float
wind:
  description: >
    当前风速，单位为 m/s。
  required: false
  type: float
solarrad:
  description: >
    每日太阳辐射，单位为 MJ/m²/d。
  required: false
  type: float
et:
  description: >
    蒸散量，单位为 mm。
  required: false
  type: float
qpf:
  description: >
    定量降水预报（QPF），单位为 mm。发送每小时或每天的实测
    或预报值，而不是累计值。
  required: false
  type: float
rain:
  description: >
    实测降雨量，单位为 mm。发送每小时或每天的实测或预报值，
    而不是累计值。
  required: false
  type: float
minrh:
  description: >
    当前周期内的最低相对湿度，单位为 %RH。
  required: false
  type: float
maxrh:
  description: >
    当前周期内的最高相对湿度，单位为 %RH。
  required: false
  type: float
condition:
  description: >
    当前天气状况代码（WNUM）。
  required: false
  type: integer
pressure:
  description: >
    当前气压，单位为 kPa。
  required: false
  type: float
dewpoint:
  description: >
    当前露点，单位为 °C。
  required: false
  type: float
{% endoptions_yaml %}

## 谨记

- 在 RainMachine 中的 **Settings**（设置）> **Weather**（天气）> **Developer**（开发者）下启用本地天气推送服务，以便控制器使用您发送的值。
- 所有值均以公制单位发送。该集成不会为您转换单位。
- 有关天气状况代码（WNUM）的选项，请参阅 [RainMachine 天气数据参考](https://github.com/sprinkler/rainmachine-developer-resources/blob/d47e1ad59dee59e34094ad41636ae289275eb973/sdk-parsers/RMDataFramework/rmWeatherData.py#L13)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
