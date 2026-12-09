---
title: "日落"
trigger: sun.sunset
domain: sun
description: "在太阳落下时触发。"
related_triggers:
  - sun.sunrise
  - sun.dusk
  - sun.elevation_crossed_threshold
---

**日落**（Sunset）触发器在太阳于您所在位置落下地平线的那一刻触发。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)计算出一年中每一天的准确时间，因此随着季节变化导致日落时间改变时，该触发器依然保持准确。

您可以用它在一天结束时打开灯光、关闭百叶窗，或启动晚间例程。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Sunset**。
5. 可选：设置偏移量，以便在日落之前或之后触发：
   - 在 **Offset** 下，选择 **Before** 或 **After**。
   - 在 **Duration** 下，输入距离日落多长时间触发，例如 30 分钟。
6. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Offset:
  description: |
    是在日落之前还是之后触发：

    - **No offset**：恰好在日落时触发。这是默认值。
    - **Before**：在日落前您输入的时长触发。
    - **After**：在日落后您输入的时长触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `sun.sunset`。一个基本示例如下：

{% example %}
trigger: |
  trigger: sun.sunset
{% endexample %}

这会在每天太阳落下地平线的那一刻触发。要在日落前或日落后固定的时间触发，请添加 `offset` 选项。负值在日落前触发，正值在日落后触发：

{% example %}
trigger: |
  trigger: sun.sunset
  options:
    offset:
      minutes: -30
{% endexample %}

这会在每天日落前 30 分钟触发。

### YAML 中的选项

{% options_yaml %}
offset:
  description: >
    距离日落多长时间触发。接受以 `hours`、`minutes`、`seconds` 和 `days` 表示的时间段映射。也接受 `HH:MM:SS` 格式的时长字符串。负值（例如 `minutes: -30` 或 `"-00:30:00"`）在日落前触发，正值在日落后触发。
  required: false
  type: time
  default: "00:00:00"
{% endoptions_yaml %}

## 了解更多

- 此触发器不使用目标。它应用于您配置的家庭位置处的太阳。
- 要在日落前或日落后固定的时间触发，请设置 **Offset** 选项。若需要随季节变化、基于光照的定时，请改用 [Sun elevation crossed threshold](/home-assistant/triggers/sun.elevation_crossed_threshold/)。
- 要在日落后天色渐暗时做出反应，请使用 [Dusk](/home-assistant/triggers/sun.dusk/)。要在太阳升起时做出反应，请使用 [Sunrise](/home-assistant/triggers/sun.sunrise/)。
- **太阳**实体可能会在此触发器触发几分钟后才变为 **Below horizon**。要检查太阳是否已落下，请改用 [Sun is set](/home-assistant/conditions/sun.is_set/) 条件。如果不设置偏移量，它会在与此触发器相同的时刻变化。

{% include triggers/try_it.md %}

此触发器没有可更改的目标实体。要测试它，请等待下一次日落，或者在构建自动化的其余部分时，暂时切换到您可以控制的触发器。

{% include triggers/more_examples.md %}

### 自动化：日落时打开门廊灯

当太阳落下时，打开门廊灯，使入口在整个晚上保持照明。

- **触发器**：日落
- **动作**：打开灯
  - **目标**：门廊灯

{% details "YAML example for turning on a light at sunset" %}

{% example %}
automation: |
  alias: "Turn on porch light at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
