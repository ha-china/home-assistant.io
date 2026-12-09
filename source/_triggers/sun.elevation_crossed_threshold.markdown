---
title: "太阳高度角越过阈值"
trigger: sun.elevation_crossed_threshold
domain: sun
description: "当太阳高度角越过你设定的阈值时触发。"
related_triggers:
  - sun.elevation_changed
  - sun.sunrise
  - sun.sunset
---

**太阳高度角越过阈值**（Sun elevation crossed threshold）触发器在太阳高度角越过你定义的角度时触发。高度角是太阳与地平线之间的角度：0° 正好在地平线上，正值在地平线之上，负值在地平线之下。太阳在正午达到最高高度角，在子夜达到地平线以下的最低点。

由于高度角跟踪的是太阳的真实位置，它能随季节自适应，这是固定的日落偏移量无法做到的。可以用它在太阳变低时开灯、在冬季低角度阳光照射时关闭百叶窗，或运行能响应太阳实际高度的太阳能感知自动化。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当…时** 部分，选择 **添加触发器**。
4. 在搜索框中搜索并选择 **太阳高度角越过阈值**。
5. 在 **阈值类型** 下，配置哪种越限会触发触发器：
   - 选择 **高于** 或 **低于** 并输入以度为单位的角度，当高度角越过该角度时触发。
   - 选择 **在范围内** 并输入下限和上限角度，当高度角进入该范围时触发。
   - 选择 **在范围外** 并输入下限和上限角度，当高度角离开该范围时触发。
   - 对于每个选项，你可以输入固定的角度值（以度为单位），或引用一个传感器实体（sensor entity）或保存该角度的[数字辅助元素](/home-assistant/integrations/input_number/)实体。
6. 可选地，在 **至少持续** 下，输入高度角必须保持越过阈值多长时间后触发器才触发。
7. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Threshold type:
  description: |
    控制哪种越限会触发触发器。角度以度为单位，0° 为地平线，正值在上方，负值在下方。

    - **高于**（不含边界）：当高度角越过并严格高于该角度时触发。
    - **低于**（不含边界）：当高度角越过并严格低于该角度时触发。
    - **在范围内**（含边界）：当高度角进入该范围时触发。
    - **在范围外**（不含边界）：当高度角离开该范围时触发。

    对于每种模式，你可以输入固定的角度值（以度为单位），或引用一个传感器实体或[数字辅助元素](/home-assistant/integrations/input_number/)实体。
For at least:
  description: 高度角必须保持越过阈值多长时间后触发器才触发。有助于避免因短暂波动而触发。例如，设置为 `0:05:00` 表示只有当高度角保持越过阈值 5 分钟后才触发。默认为 `0`（立即触发）。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `sun.elevation_crossed_threshold`。一个基本示例如下：

{% example %}
trigger: |
  trigger: sun.elevation_crossed_threshold
  options:
    threshold:
      type: below
      value:
        number: 4
{% endexample %}

这会在太阳高度角降到 4° 以下时触发，这是"天快黑了"的常用替代方式。若要在太阳升到某个角度之上时触发，请使用 `type: above`。

### YAML 中的选项

{% options_yaml %}
threshold:
  description: |
    一个映射，定义触发触发器的高度角越限方式。角度以度为单位。

    - `type: above`（不含边界）：当高度角越过并严格高于 `value` 时触发。`value` 需提供 `number` 键（固定的角度值，以度为单位）或 `entity` 键（一个 `input_number`、`number` 或 `sensor` 实体）。
    - `type: below`（不含边界）：当高度角越过并严格低于 `value` 时触发。`value` 需提供 `number` 键（固定的角度值，以度为单位）或 `entity` 键（一个 `input_number`、`number` 或 `sensor` 实体）。
    - `type: between`（含边界）：当高度角进入该范围时触发。需提供 `value_min` 和 `value_max`，各自使用 `number` 键（固定的角度值，以度为单位）或 `entity` 键。
    - `type: outside`（不含边界）：当高度角离开该范围时触发。需提供 `value_min` 和 `value_max`，各自使用 `number` 键（固定的角度值，以度为单位）或 `entity` 键。
  required: true
  type: map
for:
  description: >
    高度角必须保持越过阈值多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串。例如，`00:05:00` 表示只有当高度角保持越过阈值 5 分钟后才触发。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

## 良好须知

- 此触发器不使用目标。它始终监视你配置的家庭所在位置的太阳。
- 触发器只在越限的那一刻触发。一旦高度角高于你的阈值，它不会再次触发，直到高度角回落到阈值以下并再次向上越过。
- 0° 附近的阈值大致对应日出和日落。像 -6° 这样的负角度对应民用晨昏蒙影。如果你更愿意使用命名的晨昏阶段而不是原始角度，可以使用 [黎明](/home-assistant/triggers/sun.dawn/) 和 [黄昏](/home-assistant/triggers/sun.dusk/)。
- 太阳能达到的最大高度角取决于你的纬度和一年中的时间，因此请选择太阳在你的位置实际能达到的阈值角度。
- 阈值可以是小数，例如 `-4.5`。在编辑器中，该字段只接受整数，因此请在 YAML 中设置小数阈值。
- Home Assistant 按一定间隔更新太阳高度角，并将其四舍五入到 2 位小数。触发器在高度角越过阈值后的第一次更新时作出反应。使用更多小数位的阈值不会让触发器在更精确的时间作出反应。
  - 当太阳接近地平线时，从民用晨昏蒙影到高度角 10°，每 2 分钟一次
  - 一天中的其余时间和航海晨昏蒙影期间，每 4 分钟一次
  - 天文晨昏蒙影期间，每 8 分钟一次
  - 夜间，每 20 分钟一次
- 若要对每次高度角变化而不是单次越限作出反应，请使用 [太阳高度角变化](/home-assistant/triggers/sun.elevation_changed/)。

{% include triggers/try_it.md %}

对于此触发器，没有可更改的目标实体。要测试它，可以等待太阳越过你的阈值，或临时将阈值设置为太阳即将经过的角度。

{% include triggers/more_examples.md %}

### 自动化：太阳变低时开灯

当太阳高度角降到 4° 以下时，打开客厅的灯。这跟踪的是太阳的真实位置，因此在每个季节都保持合理。

- **触发器**：太阳高度角越过阈值
  - **阈值类型**：低于（4°）
- **动作**：打开灯
  - **目标**：客厅的灯

{% details "太阳较低时开灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lights on when the sun is low"
  triggers:
    - trigger: sun.elevation_crossed_threshold
      options:
        threshold:
          type: below
          value:
            number: 4
  actions:
    - action: light.turn_on
      target:
        entity_id: light.living_room
{% endexample %}

{% enddetails %}

### 自动化：冬季低角度阳光时关闭百叶窗

当太阳在天空中的位置较低时，即高度角在 0° 到 15° 之间，关闭朝西的百叶窗以阻挡低角度的眩光。**至少持续**延迟可避免对短暂读数作出反应。

- **触发器**：太阳高度角越过阈值
  - **阈值类型**：在范围内（0-15°）
  - **至少持续**：2 分钟
- **动作**：关闭窗帘
  - **目标**：朝西的百叶窗

{% details "低角度阳光时关闭百叶窗的 YAML 示例" %}

{% example %}
automation: |
  alias: "Close blinds against low sun"
  triggers:
    - trigger: sun.elevation_crossed_threshold
      options:
        threshold:
          type: between
          value_min:
            number: 0
          value_max:
            number: 15
        for: "00:02:00"
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.west_blinds
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
