---
title: "黄金时刻开始"
trigger: sun.golden_hour_started
domain: sun
description: "在黄金时刻开始时触发，可以是早晨、傍晚，或两者任一。"
related_triggers:
  - sun.golden_hour_ended
  - sun.blue_hour_started
  - sun.sunset
---

**黄金时刻开始**（Golden hour started）触发器在黄金时刻开始时触发。黄金时刻是日出和日落前后太阳位置较低、光线温暖柔和的时段。黄金时刻是太阳高度角位于地平线下 4° 到地平线上 6° 之间的时段。您可以对早晨的黄金时刻、傍晚的黄金时刻或两者都做出反应。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)计算每天的具体时间。

您可以用它在光线变得金黄时启动温暖场景，调暗室内灯光以配合低垂的太阳，或放下百叶窗以遮挡眩光。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Golden hour started**。
5. 在 **Period** 下，选择 **Any**、**Morning** 或 **Evening**。
6. 可选：设置偏移量，以便在黄金时刻开始之前或之后触发：
   - 在 **Offset** 下，选择 **Before** 或 **After**。
   - 在 **Duration** 下，输入距离黄金时刻开始多长时间触发，例如 15 分钟。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Period:
  description: |
    触发器对哪个黄金时刻做出反应：

    - **Any**：早晨和傍晚的黄金时刻都触发。这是默认值。
    - **Morning**：仅日出前后、太阳正在升起时的黄金时刻。
    - **Evening**：仅日落前后、太阳正在下落时的黄金时刻。
Offset:
  description: |
    在黄金时刻开始之前还是之后触发：

    - **No offset**：恰好在黄金时刻开始时触发。这是默认值。
    - **Before**：在黄金时刻开始前您输入的时长时触发。
    - **After**：在黄金时刻开始后您输入的时长时触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `sun.golden_hour_started`。一个基本示例如下：

{% example %}
trigger: |
  trigger: sun.golden_hour_started
{% endexample %}

这会在早晨或傍晚黄金时刻开始时触发。若只对早晨或傍晚做出反应，请添加 `period` 选项：

{% example %}
trigger: |
  trigger: sun.golden_hour_started
  options:
    period: evening
{% endexample %}

要在黄金时刻开始前或开始后固定的时间触发，请添加 `offset` 选项。负偏移在之前触发，正偏移在之后触发：

{% example %}
trigger: |
  trigger: sun.golden_hour_started
  options:
    period: evening
    offset:
      minutes: -15
{% endexample %}

这会在傍晚黄金时刻开始前 15 分钟触发。

### YAML 中的选项

{% options_yaml %}
period:
  description: >
    触发器对哪个黄金时刻做出反应。接受 `any`（早晨和傍晚的黄金时刻都触发）、`morning`（日出前后、太阳正在升起时的黄金时刻）或 `evening`（日落前后、太阳正在下落时的黄金时刻）。
  required: false
  type: string
  default: any
offset:
  description: >
    距离黄金时刻开始多长时间触发。接受以 `hours`、`minutes`、`seconds` 和 `days` 表示的时间段映射。也接受 `HH:MM:SS` 格式的时长字符串。负值（如 `minutes: -30` 或 `"-00:30:00"`）在黄金时刻开始前触发。正值在其后触发。
  required: false
  type: time
  default: "00:00:00"
{% endoptions_yaml %}

## 了解更多

- 此触发器不使用目标。它应用于您配置的家庭位置处的太阳。
- 黄金时刻是太阳高度角位于 -4° 到 6° 之间的时段。早晨，太阳升到 -4° 时开始；傍晚，太阳降到 6° 时开始。
- 要对黄金时刻结束的时刻做出反应，请使用 [Golden hour ended](/home-assistant/triggers/sun.golden_hour_ended/)。对于黄金时刻之外更深的暮光，请使用 [Blue hour started](/home-assistant/triggers/sun.blue_hour_started/)。
- 黄金时刻的长度随年份和您的纬度而变化。在极地附近，它可能持续更长时间，或在某些日子不会出现。当它不出现时，触发器当天不会触发。

{% include triggers/try_it.md %}

此触发器没有可更改的目标实体。要测试它，请等待下一个黄金时刻，或者在构建自动化的其余部分时，暂时切换到您可以控制的触发器。

{% include triggers/more_examples.md %}

### 自动化：傍晚黄金时刻开始时设置温暖场景

当傍晚黄金时刻开始时，以暖色打开客厅灯具，让房间沐浴在低垂太阳的光辉中。

- **触发器**：Golden hour started
  - **Period**：Evening
- **动作**：打开灯
  - **目标**：客厅灯具

{% details "YAML example for a warm scene at golden hour" %}

{% example %}
automation: |
  alias: "Warm scene at evening golden hour"
  triggers:
    - trigger: sun.golden_hour_started
      options:
        period: evening
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room_lamps
      data:
        color_temp_kelvin: 2700
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
