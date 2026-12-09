---
title: "黎明"
trigger: sun.dawn
domain: sun
description: "在黎明时触发，即民用、航海或天文晨光始开始之时。"
related_triggers:
  - sun.dusk
  - sun.sunrise
  - sun.elevation_crossed_threshold
---

**黎明**（Dawn）触发器在黎明时触发，即清晨晨光始开始、天空在日出前开始变亮的那一刻。您可以通过晨光类型选择"黎明"有多暗：民用、航海或天文。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)为每一天计算确切时间。

您可以用它来启动温和的唤醒流程、在太阳升起前升起百叶窗，或关闭整夜亮着的灯——一切都以第一缕晨光而非固定的时钟时间为准。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Dawn**。
5. 在 **Twilight type** 下，选择 **Civil**、**Nautical** 或 **Astronomical**，以选择黎明开始时的暗度。
6. 可选：设置偏移量，以便在黎明之前或之后触发：
   - 在 **Offset** 下，选择 **Before** 或 **After**。
   - 在 **Duration** 下，输入距离黎明多长时间触发，例如 30 分钟。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Twilight type:
  description: |
    标志黎明开始的晨光阶段：

    - **Civil**（民用）：太阳位于地平线下 6°。最亮的晨光，光线足以进行大多数户外活动。这是默认值。
    - **Nautical**（航海）：太阳位于地平线下 12°。在海上地平线仍隐约可见。
    - **Astronomical**（天文）：太阳位于地平线下 18°。对大多数用途而言，天空已完全黑暗。
Offset:
  description: |
    是在黎明之前还是之后触发：

    - **No offset**（无偏移）：恰好在黎明时触发。这是默认值。
    - **Before**（之前）：在您输入的时长之前触发。
    - **After**（之后）：在您输入的时长之后触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `sun.dawn`。一个基本示例如下：

{% example %}
trigger: |
  trigger: sun.dawn
{% endexample %}

这会在每天的民用黎明时触发。要选择不同的晨光阶段，请添加 `type` 选项：

{% example %}
trigger: |
  trigger: sun.dawn
  options:
    type: astronomical
{% endexample %}

要在黎明之前或之后的固定时间触发，请添加 `offset` 选项。负偏移在黎明之前触发，正偏移在黎明之后触发：

{% example %}
trigger: |
  trigger: sun.dawn
  options:
    offset:
      minutes: 30
{% endexample %}

这会在每天的民用黎明之后 30 分钟触发。

### YAML 中的选项

{% options_yaml %}
type:
  description: >
    标志黎明开始的晨光阶段。接受 `civil`（太阳位于地平线下 6°）、`nautical`（地平线下 12°）或 `astronomical`（地平线下 18°）。
  required: false
  type: string
  default: civil
offset:
  description: >
    触发器在距离黎明多长时间时触发。接受以 `hours`、`minutes`、`seconds` 和 `days` 表示的时间段映射。也接受 `HH:MM:SS` 格式的时长字符串。负值（例如 `minutes: -30` 或 `"-00:30:00"`）在黎明之前触发，正值在黎明之后触发。
  required: false
  type: time
  default: "00:00:00"
{% endoptions_yaml %}

## 了解更多

- 此触发器不使用目标。它应用于您所配置家庭位置的太阳。
- 黎明总是发生在日出之前。天文黎明最早，其次是航海黎明，然后是民用黎明，最后是[日出](/home-assistant/triggers/sun.sunrise/)。
- 晨光的长度随年份和纬度而变化。在极地附近，某些晨光阶段可能在某些天不会出现。发生这种情况时，该触发器当天不会触发。
- 如需傍晚对应的时刻，请使用[黄昏](/home-assistant/triggers/sun.dusk/)。

{% include triggers/try_it.md %}

此触发器没有可更改的目标实体。要测试它，请等待下一次黎明，或者在构建自动化的其余部分时，暂时切换到您可以控制的触发器。

{% include triggers/more_examples.md %}

### 自动化：黎明时升起卧室百叶窗

当民用黎明来临时，升起卧室百叶窗，让房间随晨光苏醒。

- **触发器**：Dawn
  - **Twilight type**：Civil
- **动作**：Open cover
  - **Target**：Bedroom blinds

{% details "YAML example for raising blinds at dawn" %}

{% example %}
automation: |
  alias: "Raise bedroom blinds at dawn"
  triggers:
    - trigger: sun.dawn
  actions:
    - action: cover.open_cover
      target:
        entity_id: cover.bedroom_blinds
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
