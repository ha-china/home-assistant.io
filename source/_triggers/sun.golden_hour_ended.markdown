---
title: "黄金时刻结束"
trigger: sun.golden_hour_ended
domain: sun
description: "在早晨、傍晚或两者之一的黄金时刻结束时触发。"
related_triggers:
  - sun.golden_hour_started
  - sun.blue_hour_ended
  - sun.sunset
---

**黄金时刻结束**触发器在黄金时刻结束时触发。黄金时刻是日出和日落前后光线温暖、亮度较低的时间段，即太阳高度角位于地平线下 4° 到地平线上 6° 之间的时期。您可以对早晨黄金时刻的结束、傍晚黄金时刻的结束或两者都做出反应。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)为每一天计算确切时间。

您可以用它在光线渐暗时关闭温暖的傍晚场景，在日落后切换到正常的室内照明，或在清晨低垂的太阳升高后打开百叶窗。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**黄金时刻结束**。
5. 在**时段**下，选择**任意**、**早晨**或**傍晚**。
6. 可选：设置偏移量，以便在黄金时刻结束之前或之后触发：
   - 在**偏移**下，选择**之前**或**之后**。
   - 在**时长**下，输入距离黄金时刻结束多长时间触发，例如 15 分钟。
7. 选择**保存**。

### 界面中的选项

{% options_ui %}
Period:
  description: |
    触发器对哪个黄金时刻做出反应：

    - **任意**：早晨和傍晚的黄金时刻。这是默认值。
    - **早晨**：仅日出前后的黄金时刻，即太阳正在升起时。
    - **傍晚**：仅日落前后的黄金时刻，即太阳正在落下时。
Offset:
  description: |
    在黄金时刻结束之前还是之后触发：

    - **无偏移**：恰好在黄金时刻结束时触发。这是默认值。
    - **之前**：在黄金时刻结束前您输入的时长时触发。
    - **之后**：在黄金时刻结束后您输入的时长时触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `sun.golden_hour_ended`。一个基本示例如下：

{% example %}
trigger: |
  trigger: sun.golden_hour_ended
{% endexample %}

这会在早晨或傍晚黄金时刻结束时触发。若只对早晨或傍晚做出反应，请添加 `period` 选项：

{% example %}
trigger: |
  trigger: sun.golden_hour_ended
  options:
    period: evening
{% endexample %}

要在黄金时刻结束前或结束后固定的时间触发，请添加 `offset` 选项。负值在之前触发，正值在之后触发：

{% example %}
trigger: |
  trigger: sun.golden_hour_ended
  options:
    period: evening
    offset:
      minutes: 15
{% endexample %}

这会在傍晚黄金时刻结束 15 分钟后触发。

### YAML 中的选项

{% options_yaml %}
period:
  description: >
    触发器对哪个黄金时刻做出反应。接受 `any`（早晨和傍晚的黄金时刻）、`morning`（日出前后的黄金时刻，太阳正在升起时）或 `evening`（日落前后的黄金时刻，太阳正在落下时）。
  required: false
  type: string
  default: any
offset:
  description: >
    距离黄金时刻结束多长时间触发。接受以 `hours`、`minutes`、`seconds` 和 `days` 表示的时间段映射。也接受 `HH:MM:SS` 格式的时长字符串。负值（如 `minutes: -30` 或 `"-00:30:00"`）在黄金时刻结束之前触发。正值在之后触发。
  required: false
  type: time
  default: "00:00:00"
{% endoptions_yaml %}

## 了解更多

- 此触发器不使用目标。它适用于您所配置家庭位置的太阳。
- 黄金时刻是太阳高度角位于 -4° 到 6° 之间的时期。在早晨，当太阳升过 6° 时结束；在傍晚，当太阳降过 -4° 时结束，此时蓝调时刻开始。
- 要对黄金时刻开始的时刻做出反应，请使用[黄金时刻开始](/home-assistant/triggers/sun.golden_hour_started/)。对于傍晚黄金时刻之后更深的暮色，请使用[蓝调时刻开始](/home-assistant/triggers/sun.blue_hour_started/)。
- 黄金时刻的长度随年份和纬度变化。在极地附近，它可能持续更长时间，或在某些日子不出现。当它不出现时，触发器当天不会触发。

{% include triggers/try_it.md %}

此触发器没有可更改的目标实体。要测试它，请等待下一个黄金时刻，或者在构建自动化的其余部分时，暂时切换到您可以控制的触发器。

{% include triggers/more_examples.md %}

### 自动化：傍晚黄金时刻结束时打开室内灯光

当傍晚黄金时刻结束、温暖的光线渐暗时，打开室内灯光，让房间在入夜后保持舒适的照明。

- **触发器**：黄金时刻结束
  - **时段**：傍晚
- **动作**：打开灯
  - **目标**：客厅灯

{% details "YAML example for indoor lights after golden hour" %}

{% example %}
automation: |
  alias: "Indoor lights after evening golden hour"
  triggers:
    - trigger: sun.golden_hour_ended
      options:
        period: evening
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
