---
title: "太阳正午"
trigger: sun.solar_noon
domain: sun
description: "当太阳到达最高点时触发。"
related_triggers:
  - sun.solar_midnight
  - sun.sunrise
  - sun.elevation_changed
---

**太阳正午**（Solar noon）触发器在太阳到达当天天空中的最高点时触发。这是日出与日落之间的天文中点，很少恰好落在时钟上的 12:00。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)计算出确切时间。

当太阳最强时，可以用它来执行操作：在正午强光下关闭百叶窗，在太阳能发电峰值时运行高负载设备，或查看朝南的房间。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Solar noon**。
5. 可选：设置偏移量，以便在太阳正午之前或之后触发：
   - 在 **Offset** 下，选择 **Before** 或 **After**。
   - 在 **Duration** 下，输入距离太阳正午多长时间触发，例如 30 分钟。
6. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Offset:
  description: |
    是在太阳正午之前还是之后触发：

    - **No offset**：恰好在太阳正午时触发。这是默认值。
    - **Before**：在太阳正午之前您输入的时长触发。
    - **After**：在太阳正午之后您输入的时长触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `sun.solar_noon`。一个基本示例如下：

{% example %}
trigger: |
  trigger: sun.solar_noon
{% endexample %}

这会在每天太阳到达最高点的那一刻触发。要在太阳正午之前或之后的固定时间触发，请添加 `offset` 选项。负偏移量在之前触发，正偏移量在之后触发：

{% example %}
trigger: |
  trigger: sun.solar_noon
  options:
    offset:
      minutes: 30
{% endexample %}

这会在每天太阳正午 30 分钟后触发。

### YAML 中的选项

{% options_yaml %}
offset:
  description: >
    距离太阳正午多长时间触发。接受以 `hours`、`minutes`、`seconds` 和 `days` 表示的时间段映射。也接受 `HH:MM:SS` 格式的时长字符串。负值（例如 `minutes: -30` 或 `"-00:30:00"`）在太阳正午之前触发。正值在之后触发。
  required: false
  type: time
  default: "00:00:00"
{% endoptions_yaml %}

## 了解更多

- 此触发器不使用目标。它适用于您所配置家庭位置的太阳。
- 太阳正午是太阳穿过子午线的时刻，而不是时钟上的 12:00。时钟时间在一年中会有漂移，并取决于您在所在时区内的经度。
- 要在相反的时刻（太阳最低时）执行操作，请使用 [Solar midnight](/home-assistant/triggers/sun.solar_midnight/)。

{% include triggers/try_it.md %}

此触发器没有可更改的目标实体。要测试它，请等待下一个太阳正午，或者在构建自动化的其余部分时，暂时切换到您可以控制的触发器。

{% include triggers/more_examples.md %}

### 自动化：在正午阳光下关闭百叶窗

当太阳到达最高点时，关闭朝南的百叶窗以保持房间凉爽。

- **触发器**：太阳正午
- **动作**：关闭遮罩（cover）
  - **目标**：客厅百叶窗

{% details "YAML example for closing blinds at solar noon" %}

{% example %}
automation: |
  alias: "Close blinds at solar noon"
  triggers:
    - trigger: sun.solar_noon
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_blinds
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
