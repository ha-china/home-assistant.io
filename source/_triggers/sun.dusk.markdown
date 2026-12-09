---
title: "黄昏"
trigger: sun.dusk
domain: sun
description: "在黄昏时触发，即民用、航海或天文暮色结束的时刻。"
related_triggers:
  - sun.dawn
  - sun.sunset
  - sun.elevation_crossed_threshold
---

**黄昏**（Dusk）触发器在黄昏时触发，即太阳落山后，傍晚暮色结束、最后一点日光消逝的那一刻。您可以通过暮色类型来选择"黄昏"有多暗：民用、航海或天文。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)为每一天计算确切时间。

可以用它在夜间关闭百叶窗、切换到傍晚照明，或在天色真正变暗时启动某个例程，而不是按固定的时钟时间。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Dusk**。
5. 在 **Twilight type** 下，选择 **Civil**、**Nautical** 或 **Astronomical**，以选择黄昏结束时的暗度。
6. 可选：设置偏移量，在黄昏之前或之后触发：
   - 在 **Offset** 下，选择 **Before** 或 **After**。
   - 在 **Duration** 下，输入距离黄昏多长时间触发，例如 30 分钟。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Twilight type:
  description: |
    标记黄昏结束的暮色阶段：

    - **Civil**：太阳位于地平线以下 6°。最亮的暮色，光线足以进行大多数户外活动。这是默认值。
    - **Nautical**：太阳位于地平线以下 12°。在海上仍能隐约看到地平线。
    - **Astronomical**：太阳位于地平线以下 18°。就大多数用途而言，天空已完全变暗。
Offset:
  description: |
    是在黄昏之前还是之后触发：

    - **No offset**：恰好在黄昏时触发。这是默认值。
    - **Before**：在您输入的时长之前触发。
    - **After**：在您输入的时长之后触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `sun.dusk`。一个基本示例如下：

{% example %}
trigger: |
  trigger: sun.dusk
{% endexample %}

这会在每天的民用黄昏时触发。要选择不同的暮色阶段，请添加 `type` 选项：

{% example %}
trigger: |
  trigger: sun.dusk
  options:
    type: astronomical
{% endexample %}

要在黄昏之前或之后的固定时间触发，请添加 `offset` 选项。负值在黄昏之前触发，正值在之后触发：

{% example %}
trigger: |
  trigger: sun.dusk
  options:
    offset:
      minutes: -30
{% endexample %}

这会在每天民用黄昏前 30 分钟触发。

### YAML 中的选项

{% options_yaml %}
type:
  description: >
    标记黄昏结束的暮色阶段。接受 `civil`（太阳位于地平线以下 6°）、`nautical`（地平线以下 12°）或 `astronomical`（地平线以下 18°）。
  required: false
  type: string
  default: civil
offset:
  description: >
    触发器触发时距离黄昏的时长。接受以 `hours`、`minutes`、`seconds` 和 `days` 表示的时间段映射。也接受 `HH:MM:SS` 格式的时长字符串。负值（例如 `minutes: -30` 或 `"-00:30:00"`）在黄昏之前触发，正值在之后触发。
  required: false
  type: time
  default: "00:00:00"
{% endoptions_yaml %}

## 了解更多

- 此触发器不使用目标。它应用于您所配置家庭位置的太阳。
- 黄昏总是发生在日落之后。[日落](/home-assistant/triggers/sun.sunset/)先发生，然后是民用黄昏，接着是航海黄昏，最后是天文黄昏。
- 暮色的时长随季节和纬度变化。在极地附近，某些日子可能不会出现某个暮色阶段。发生这种情况时，该触发器当天不会触发。
- 要在早晨对应的时刻触发，请使用[黎明](/home-assistant/triggers/sun.dawn/)。

{% include triggers/try_it.md %}

此触发器没有可更改的目标实体。要测试它，请等待下一次黄昏，或者在构建自动化的其余部分时，暂时切换到您可以控制的触发器。

{% include triggers/more_examples.md %}

### 自动化：黄昏时关闭百叶窗

当民用黄昏来临时，关闭全屋的百叶窗以迎接夜晚。

- **触发器**：Dusk
  - **Twilight type**：Civil
- **动作**：Close cover
  - **目标**：所有百叶窗（标签）

{% details "YAML example for closing blinds at dusk" %}

{% example %}
automation: |
  alias: "Close blinds at dusk"
  triggers:
    - trigger: sun.dusk
  actions:
    - action: cover.close_cover
      target:
        label_id: blinds
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
