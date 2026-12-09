---
title: "蓝调时刻结束"
trigger: sun.blue_hour_ended
domain: sun
description: "在蓝调时刻结束时触发，可以是早晨、傍晚，或两者中的任一时刻。"
related_triggers:
  - sun.blue_hour_started
  - sun.golden_hour_ended
  - sun.dusk
---

**蓝调时刻结束**触发器在蓝调时刻结束时触发。蓝调时刻是日出前和日落后那段深蓝色的暮光时段，此时太阳高度角位于地平线以下 6° 到 4° 之间，紧接在黄金时刻之后。您可以对早晨蓝调时刻的结束、傍晚蓝调时刻的结束，或两者都做出反应。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)计算每天的确切时间。

您可以用它在傍晚天空变暗后切换到完整的夜间模式，或在早晨蓝调时刻让位于日出前的金色光芒时，逐渐关闭夜间照明。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Blue hour ended**。
5. 在 **Period** 下，选择 **Any**、**Morning** 或 **Evening**。
6. 可选：设置偏移量，以便在蓝调时刻结束之前或之后触发：
   - 在 **Offset** 下，选择 **Before** 或 **After**。
   - 在 **Duration** 下，输入距离蓝调时刻结束多长时间触发，例如 10 分钟。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Period:
  description: |
    触发器对哪个蓝调时刻做出反应：

    - **Any**：早晨和傍晚的蓝调时刻都包括。这是默认值。
    - **Morning**：仅日出前的蓝调时刻，此时太阳正在升起。
    - **Evening**：仅日落后的蓝调时刻，此时太阳正在下落。
Offset:
  description: |
    是在蓝调时刻结束之前还是之后触发：

    - **No offset**：恰好在蓝调时刻结束时触发。这是默认值。
    - **Before**：在蓝调时刻结束前您输入的时长触发。
    - **After**：在蓝调时刻结束后您输入的时长触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `sun.blue_hour_ended`。一个基本示例如下：

{% example %}
trigger: |
  trigger: sun.blue_hour_ended
{% endexample %}

这会在早晨或傍晚蓝调时刻结束时触发。若只对早晨或傍晚做出反应，请添加 `period` 选项：

{% example %}
trigger: |
  trigger: sun.blue_hour_ended
  options:
    period: evening
{% endexample %}

若要在蓝调时刻结束前或结束后固定的时间触发，请添加 `offset` 选项。负偏移量在结束前触发，正偏移量在结束后触发：

{% example %}
trigger: |
  trigger: sun.blue_hour_ended
  options:
    period: evening
    offset:
      minutes: 10
{% endexample %}

这会在傍晚蓝调时刻结束 10 分钟后触发。

### YAML 中的选项

{% options_yaml %}
period:
  description: >
    触发器对哪个蓝调时刻做出反应。接受 `any`（早晨和傍晚的蓝调时刻都包括）、`morning`（日出前的蓝调时刻，此时太阳正在升起）或 `evening`（日落后的蓝调时刻，此时太阳正在下落）。
  required: false
  type: string
  default: any
offset:
  description: >
    距离蓝调时刻结束多长时间触发。接受以 `hours`、`minutes`、`seconds` 和 `days` 表示的时间段映射。也接受 `HH:MM:SS` 格式的时长字符串。负值（例如 `minutes: -30` 或 `"-00:30:00"`）在蓝调时刻结束前触发。正值在结束后触发。
  required: false
  type: time
  default: "00:00:00"
{% endoptions_yaml %}

## 了解更多

- 此触发器不使用目标。它适用于您所配置家庭位置的太阳。
- 蓝调时刻是太阳高度角位于 -6° 到 -4° 之间的时段。在早晨，当太阳升过 -4°（黄金时刻开始）时结束；在傍晚，当太阳下落超过 -6° 时结束。
- 若要对蓝调时刻开始的时刻做出反应，请使用 [Blue hour started](/home-assistant/triggers/sun.blue_hour_started/)。傍晚蓝调时刻结束后，天空会继续变暗，经历后续的暮光阶段才会完全变黑。要检测这些阶段，请使用 [It is evening twilight](/home-assistant/conditions/sun.is_evening_twilight/) 或 [It is night](/home-assistant/conditions/sun.is_night/) 作为条件。
- 蓝调时刻的长度随季节和您的纬度而变化。在极地附近，它可能持续更长时间，或在某些日子不会出现。当它不出现时，触发器当天不会触发。

{% include triggers/try_it.md %}

此触发器没有可更改的目标实体。要测试它，请等待下一个蓝调时刻，或者在构建自动化的其余部分时，暂时切换到您可以控制的触发器。

{% include triggers/more_examples.md %}

### 自动化：傍晚蓝调时刻结束时关闭窗帘

当傍晚蓝调时刻结束、天空变暗时，关闭客厅窗帘过夜。

- **触发器**：Blue hour ended
  - **Period**：Evening
- **动作**：Close cover
  - **目标**：客厅窗帘

{% details "YAML example for closing blinds after blue hour" %}

{% example %}
automation: |
  alias: "Close blinds after evening blue hour"
  triggers:
    - trigger: sun.blue_hour_ended
      options:
        period: evening
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_blinds
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
