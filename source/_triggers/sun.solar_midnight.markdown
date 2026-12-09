---
title: "太阳午夜"
trigger: sun.solar_midnight
domain: sun
description: "当太阳到达其最低点时触发。"
related_triggers:
  - sun.solar_noon
  - sun.sunset
  - sun.elevation_changed
---

**太阳午夜**（Solar midnight）触发器在太阳到达当天地平线以下最低点时触发。这是日落与日出之间的天文中点，很少恰好落在时钟的 00:00。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)计算出确切时间。

可以将其作为可靠的"深夜"标记：运行每夜维护任务、重置每日计数器，或确保在夜晚最黑暗的时刻所有设备都已关闭。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Solar midnight**。
5. 可选：设置偏移量，以便在太阳午夜之前或之后触发：
   - 在 **Offset** 下，选择 **Before** 或 **After**。
   - 在 **Duration** 下，输入距离太阳午夜多长时间触发，例如 30 分钟。
6. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Offset:
  description: |
    是在太阳午夜之前还是之后触发：

    - **No offset**：恰好在太阳午夜时触发。这是默认值。
    - **Before**：在太阳午夜之前您输入的时长时触发。
    - **After**：在太阳午夜之后您输入的时长时触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `sun.solar_midnight`。基本示例如下：

{% example %}
trigger: |
  trigger: sun.solar_midnight
{% endexample %}

这会在每天太阳到达最低点的那一刻触发。要在太阳午夜之前或之后的固定时间触发，请添加 `offset` 选项。负偏移量在之前触发，正偏移量在之后触发：

{% example %}
trigger: |
  trigger: sun.solar_midnight
  options:
    offset:
      minutes: 30
{% endexample %}

这会在每天太阳午夜 30 分钟后触发。

### YAML 中的选项

{% options_yaml %}
offset:
  description: >
    距离太阳午夜多长时间时触发。接受以 `hours`、`minutes`、`seconds` 和 `days` 表示的时间段映射。也接受 `HH:MM:SS` 格式的时长字符串。负值（例如 `minutes: -30` 或 `"-00:30:00"`）在太阳午夜之前触发，正值在之后触发。
  required: false
  type: time
  default: "00:00:00"
{% endoptions_yaml %}

## 了解更多

- 此触发器不使用目标。它应用于您配置的家庭位置处的太阳。
- 太阳午夜是太阳位于子午线对面的时刻，而不是时钟上的 00:00。时钟时间在一年中会有漂移，并取决于您在所在时区内的经度。
- 要在相反的时刻（太阳最高时）执行操作，请使用[太阳正午](/home-assistant/triggers/sun.solar_noon/)。

{% include triggers/try_it.md %}

对于此触发器，没有可以更改的目标实体。要测试它，请等待下一次太阳午夜，或者在构建自动化其余部分时，暂时切换到您可以控制的触发器。

{% include triggers/more_examples.md %}

### 自动化：在太阳午夜重置每日计数器

在夜晚最黑暗的时刻重置计数器，使其在新的一天重新开始。

- **触发器**：太阳午夜
- **动作**：重置计数器
  - **目标**：每日计数器

{% details "YAML example for resetting a counter at solar midnight" %}

{% example %}
automation: |
  alias: "Reset daily counter at solar midnight"
  triggers:
    - trigger: sun.solar_midnight
  actions:
    - action: counter.reset
      target:
        entity_id: counter.daily_runs
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
