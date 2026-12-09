---
title: "日出"
trigger: sun.sunrise
domain: sun
description: "在太阳升起时触发。"
related_triggers:
  - sun.sunset
  - sun.dawn
  - sun.elevation_crossed_threshold
---

**日出**（Sunrise）触发器在太阳于您所在位置升出地平线的那一刻触发。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)计算一年中每一天的精确时间，因此即使日出时间随季节变化，触发器也能保持准确。

您可以用它在一天开始的那一刻打开百叶窗、关闭室外或夜间照明，或启动您的晨间例程。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Sunrise**。
5. 可选：设置偏移量，以便在日出之前或之后触发：
   - 在 **Offset** 下，选择 **Before** 或 **After**。
   - 在 **Duration** 下，输入距离日出多长时间触发，例如 30 分钟。
6. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Offset:
  description: |
    是在日出之前还是之后触发：

    - **No offset**：恰好在日出时触发。这是默认值。
    - **Before**：在日出前您输入的时长触发。
    - **After**：在日出后您输入的时长触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `sun.sunrise`。一个基本示例如下：

{% example %}
trigger: |
  trigger: sun.sunrise
{% endexample %}

这会在每天太阳升出地平线的那一刻触发。要在日出前或日出后固定的时间触发，请添加 `offset` 选项。负值在日出前触发，正值在日出后触发：

{% example %}
trigger: |
  trigger: sun.sunrise
  options:
    offset:
      minutes: 30
{% endexample %}

这会在每天日出后 30 分钟触发。

### YAML 中的选项

{% options_yaml %}
offset:
  description: >
    距离日出多长时间触发。接受以 `hours`、`minutes`、`seconds` 和 `days` 表示的时间段映射。也接受 `HH:MM:SS` 格式的时长字符串。负值（例如 `minutes: -30` 或 `"-00:30:00"`）在日出前触发，正值在日出后触发。
  required: false
  type: time
  default: "00:00:00"
{% endoptions_yaml %}

## 了解更多

- 此触发器不使用目标。它应用于您所配置家庭位置的太阳。
- 要在日出前或日出后固定的时间触发，请设置 **Offset** 选项。若需要随季节变化、基于光照的定时，请改用 [Sun elevation crossed threshold](/home-assistant/triggers/sun.elevation_crossed_threshold/)。
- 要在日出前的第一缕晨光时作出反应，请使用 [Dawn](/home-assistant/triggers/sun.dawn/)。要在太阳落下时作出反应，请使用 [Sunset](/home-assistant/triggers/sun.sunset/)。
- **太阳**实体可能会在此触发器触发几分钟后才变为 **Above horizon**。要检查太阳是否已升起，请改用 [Sun is up](/home-assistant/conditions/sun.is_up/) 条件。如果不设置偏移量，它会在与此触发器相同的时刻变化。

{% include triggers/try_it.md %}

此触发器没有可更改的目标实体。要测试它，请等待下一次日出，或者在构建自动化其余部分时，暂时切换到您可以控制的触发器。

{% include triggers/more_examples.md %}

### 自动化：日出时打开客厅百叶窗

太阳升起时，打开客厅百叶窗，让房间充满日光。

- **触发器**：日出
- **动作**：打开窗帘（cover）
  - **目标**：客厅百叶窗

{% details "YAML example for opening blinds at sunrise" %}

{% example %}
automation: |
  alias: "Open living room blinds at sunrise"
  triggers:
    - trigger: sun.sunrise
  actions:
    - action: cover.open_cover
      target:
        entity_id: cover.living_room_blinds
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
