---
title: "处于傍晚暮色"
condition: sun.is_evening_twilight
domain: sun
description: "测试当前是否处于傍晚暮色，可选指定暮色类型。"
related_conditions:
  - sun.is_morning_twilight
  - sun.is_set
  - sun.is_night
---

**处于傍晚暮色**（It is evening twilight）条件在日落后天色逐渐变暗的时段内通过，此时太阳已在地平线以下，但天空尚未完全变黑。你可以匹配任意傍晚暮色，也可以将其限定为特定阶段：民用（civil）、航海（nautical）或天文（astronomical）。Home Assistant 会根据你的[家庭位置](/home-assistant/docs/configuration/basic/)进行计算。

可以使用它在日落后的这段时间运行自动化，例如在天色渐暗时切换到夜间照明或关闭百叶窗。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 在搜索框中搜索并选择 **It is evening twilight**。
5. 在 **Twilight type** 下，选择 **Any**、**Civil**、**Nautical** 或 **Astronomical**。
6. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Twilight type:
  description: |
    傍晚暮色的哪个阶段会通过该条件：

    - **Any**：任意暮色，从日落到夜晚开始。这是默认值。
    - **Civil**：太阳位于日落到地平线以下 6° 之间。这是最亮的暮色。
    - **Nautical**：太阳位于地平线以下 6° 到 12° 之间。
    - **Astronomical**：太阳位于地平线以下 12° 到 18° 之间。这是最暗的暮色，最接近夜晚。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `sun.is_evening_twilight`。基本示例如下：

{% example %}
condition: |
  condition: sun.is_evening_twilight
{% endexample %}

这会在任意傍晚暮色期间通过。要匹配特定阶段，请添加 `type` 选项：

{% example %}
condition: |
  condition: sun.is_evening_twilight
  options:
    type: civil
{% endexample %}

### YAML 中的选项

{% options_yaml %}
type:
  description: >
    傍晚暮色的哪个阶段会通过该条件。接受 `any`（日落后的任意暮色）、`civil`（太阳位于日落到地平线以下 6° 之间）、`nautical`（地平线以下 6° 到 12° 之间）或 `astronomical`（地平线以下 12° 到 18° 之间）。
  required: false
  type: string
  default: any
{% endoptions_yaml %}

## 了解更多

- 此条件不使用目标。它会检查你配置的家庭位置处的太阳状态。
- 傍晚暮色是一天中下沉的一侧。日出前对应的时段是[处于清晨暮色](/home-assistant/conditions/sun.is_morning_twilight/)。
- 各阶段是依次进行的：日落后先是民用，然后是航海，接着是天文，最后是[处于夜晚](/home-assistant/conditions/sun.is_night/)。**Any** 涵盖全部三个阶段。
- 暮色的时长会随季节和纬度变化。在极地附近，某些日子可能不会出现某个阶段，此时该条件不会通过。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：黄昏时切换到夜间照明

当客厅在民用傍晚暮色期间有人活动时，将灯光切换到温暖的夜间场景。

- **触发器**：状态改变
  - **实体**：客厅占用传感器
  - **到**：Detected
- **条件**：It is evening twilight (Civil)
- **动作**：激活场景
  - **目标**：客厅夜间场景

{% details "YAML example for evening lighting at dusk" %}

{% example %}
automation: |
  alias: "Evening lighting at dusk"
  triggers:
    - trigger: state
      entity_id: binary_sensor.living_room_occupancy
      to: "on"
  conditions:
    - condition: sun.is_evening_twilight
      options:
        type: civil
  actions:
    - action: scene.turn_on
      target:
        entity_id: scene.living_room_evening
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
