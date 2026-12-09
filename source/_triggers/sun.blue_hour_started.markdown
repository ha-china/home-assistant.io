---
title: "蓝光时刻开始"
trigger: sun.blue_hour_started
domain: sun
description: "在早晨、傍晚或两者之一的蓝光时刻开始时触发。"
related_triggers:
  - sun.blue_hour_ended
  - sun.golden_hour_started
  - sun.dusk
---

**蓝光时刻开始**触发器在蓝光时刻开始时触发。蓝光时刻是黎明前和日落后天空呈现浓郁蓝色的较深暮光时段。蓝光时刻是太阳高度角位于地平线以下 6° 到 4° 之间的时段，紧接在黄金时刻（golden hour）之后。你可以对早晨的蓝光时刻、傍晚的蓝光时刻或两者都做出反应。Home Assistant 会根据你的[家庭位置](/home-assistant/docs/configuration/basic/)为每一天计算确切时间。

可以用它在天色变暗时打开花园或小径照明，在太阳完全落下后启动一个宁静的傍晚场景，或为这段短暂的蓝光时段营造氛围。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Blue hour started**。
5. 在 **Period** 下，选择 **Any**、**Morning** 或 **Evening**。
6. 可选：设置偏移量，以便在蓝光时刻开始之前或之后触发：
   - 在 **Offset** 下，选择 **Before** 或 **After**。
   - 在 **Duration** 下，输入距离蓝光时刻开始多长时间触发，例如 10 分钟。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Period:
  description: |
    触发器对哪个蓝光时刻做出反应：

    - **Any**：早晨和傍晚的蓝光时刻都包括。这是默认值。
    - **Morning**：仅日出前、太阳正在升起时的蓝光时刻。
    - **Evening**：仅日落后、太阳正在下落时的蓝光时刻。
Offset:
  description: |
    在蓝光时刻开始之前还是之后触发：

    - **No offset**：恰好在蓝光时刻开始时触发。这是默认值。
    - **Before**：在蓝光时刻开始前你输入的时长时触发。
    - **After**：在蓝光时刻开始后你输入的时长时触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `sun.blue_hour_started`。一个基本示例如下：

{% example %}
trigger: |
  trigger: sun.blue_hour_started
{% endexample %}

这会在早晨或傍晚蓝光时刻开始时触发。若只想对早晨或傍晚做出反应，请添加 `period` 选项：

{% example %}
trigger: |
  trigger: sun.blue_hour_started
  options:
    period: evening
{% endexample %}

要在蓝光时刻开始前或后固定的时间触发，请添加 `offset` 选项。负值在之前触发，正值在之后触发：

{% example %}
trigger: |
  trigger: sun.blue_hour_started
  options:
    period: evening
    offset:
      minutes: -10
{% endexample %}

这会在傍晚蓝光时刻开始前 10 分钟触发。

### YAML 中的选项

{% options_yaml %}
period:
  description: >
    触发器对哪个蓝光时刻做出反应。接受 `any`（早晨和傍晚的蓝光时刻都包括）、`morning`（日出前、太阳正在升起时的蓝光时刻）或 `evening`（日落后、太阳正在下落时的蓝光时刻）。
  required: false
  type: string
  default: any
offset:
  description: >
    从蓝光时刻开始到触发器触发的时长。接受以 `hours`、`minutes`、`seconds` 和 `days` 表示的时间段映射。也接受 `HH:MM:SS` 格式的时长字符串。负值（例如 `minutes: -30` 或 `"-00:30:00"`）在蓝光时刻开始之前触发。正值在之后触发。
  required: false
  type: time
  default: "00:00:00"
{% endoptions_yaml %}

## 了解更多

- 此触发器不使用目标。它应用于你配置的家庭位置处的太阳。
- 蓝光时刻是太阳高度角位于 -6° 到 -4° 之间的时段。早晨，太阳升到 -6° 时开始；傍晚，太阳降到 -4°（黄金时刻结束处）时开始。
- 要对蓝光时刻结束的时刻做出反应，请使用 [Blue hour ended](/home-assistant/triggers/sun.blue_hour_ended/)。对于蓝光时刻之外稍暖的光线，请使用 [Golden hour started](/home-assistant/triggers/sun.golden_hour_started/)。
- 蓝光时刻的长度随年份和纬度变化。在极地附近，它可能持续更长时间，或在某些日子不出现。当它不出现时，触发器当天不会触发。

{% include triggers/try_it.md %}

此触发器没有可更改的目标实体。要测试它，请等待下一次蓝光时刻，或在构建自动化其余部分时，暂时切换到你可控的触发器。

{% include triggers/more_examples.md %}

### 自动化：傍晚蓝光时刻开始时打开花园灯

当傍晚蓝光时刻开始、天空变蓝时，打开花园灯，让院子在天黑时保持照明。

- **触发器**：Blue hour started
  - **Period**：Evening
- **动作**：打开灯
  - **目标**：花园灯

{% details "YAML example for garden lights at blue hour" %}

{% example %}
automation: |
  alias: "Garden lights at evening blue hour"
  triggers:
    - trigger: sun.blue_hour_started
      options:
        period: evening
  actions:
    - action: light.turn_on
      target:
        entity_id: light.garden
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
