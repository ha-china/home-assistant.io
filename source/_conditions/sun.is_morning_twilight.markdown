---
title: "处于晨曦时段"
condition: sun.is_morning_twilight
domain: sun
description: "测试当前是否处于晨曦时段，可选指定具体类型。"
related_conditions:
  - sun.is_evening_twilight
  - sun.is_up
  - sun.is_night
---

**处于晨曦时段**（It is morning twilight）条件在日出前天空逐渐变亮的时段内通过，此时太阳位于地平线以下，但天空已不再完全黑暗。您可以匹配任意晨曦时段，也可以将其限定为特定阶段：民用（civil）、航海（nautical）或天文（astronomical）。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)进行计算。

您可以用它在黎明前的时段运行自动化，例如启动温和的唤醒流程，或在天色开始变亮时升起窗帘。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 在搜索框中搜索并选择 **It is morning twilight**。
5. 在 **Twilight type** 下，选择 **Any**、**Civil**、**Nautical** 或 **Astronomical**。
6. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Twilight type:
  description: |
    哪个晨曦阶段可以通过该条件：

    - **Any**：任意晨曦时段，从夜晚结束到日出。这是默认值。
    - **Civil**：太阳位于地平线以下 6° 到日出之间。最亮的晨曦。
    - **Nautical**：太阳位于地平线以下 12° 到 6° 之间。
    - **Astronomical**：太阳位于地平线以下 18° 到 12° 之间。最暗的晨曦，最接近夜晚。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `sun.is_morning_twilight`。基本示例如下：

{% example %}
condition: |
  condition: sun.is_morning_twilight
{% endexample %}

这会在任意晨曦时段通过。要匹配特定阶段，请添加 `type` 选项：

{% example %}
condition: |
  condition: sun.is_morning_twilight
  options:
    type: civil
{% endexample %}

### YAML 中的选项

{% options_yaml %}
type:
  description: >
    哪个晨曦阶段可以通过该条件。接受 `any`（到日出前的任意晨曦时段）、`civil`（太阳位于地平线以下 6° 到日出之间）、`nautical`（地平线以下 12° 到 6° 之间）或 `astronomical`（地平线以下 18° 到 12° 之间）。
  required: false
  type: string
  default: any
{% endoptions_yaml %}

## 了解更多

- 此条件不使用目标。它检查您配置的家庭位置的太阳状态。
- 晨曦是白昼升起的一侧。日落后对应的时段是[处于暮光时段](/home-assistant/conditions/sun.is_evening_twilight/)。
- 各阶段是层层递进的：天文晨曦最暗且最先出现，然后是航海晨曦，然后是民用晨曦，日出时[太阳升起](/home-assistant/conditions/sun.is_up/)。**Any** 涵盖全部三个阶段。
- 晨曦的时长随年份和纬度变化。在极地附近，某些日子可能不会出现某个阶段，此时该条件不会通过。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：民用晨曦时的温和唤醒灯

当卧室检测到移动时，在民用晨曦时段让卧室灯渐亮，让您随天色变亮自然醒来。

- **触发器**：状态改变
  - **实体**：卧室移动传感器
  - **To**：Detected
- **条件**：处于晨曦时段（Civil）
- **动作**：打开灯（低亮度）
  - **目标**：卧室灯

{% details "YAML example for a pre-dawn wake-up light" %}

{% example %}
automation: |
  alias: "Wake-up light at civil dawn"
  triggers:
    - trigger: state
      entity_id: binary_sensor.bedroom_motion
      to: "on"
  conditions:
    - condition: sun.is_morning_twilight
      options:
        type: civil
  actions:
    - action: light.turn_on
      target:
        entity_id: light.bedroom
      data:
        brightness_pct: 20
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
