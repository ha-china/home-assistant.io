---
title: "太阳已落山"
condition: sun.is_set
domain: sun
description: "测试太阳是否已落山。"
related_conditions:
  - sun.is_up
  - sun.is_evening_twilight
  - sun.is_night
---

当太阳在你所在位置的地平线以下时，**太阳已落山**条件通过。Home Assistant 会根据你的[家庭位置](/home-assistant/docs/configuration/basic/)进行计算，因此随着季节变化导致日出日落时间改变时，它依然保持准确。

可以用它来限制自动化，使其只在天黑后运行，例如在夜间检测到移动时打开灯光，或在太阳落山后关闭百叶窗。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **And if** 部分，选择 **Add condition**。
4. 在搜索框中搜索并选择 **Sun is set**。
5. 选择 **Save**。

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `sun.is_set`。它没有任何选项：

{% example %}
condition: |
  condition: sun.is_set
{% endexample %}

只要太阳位于地平线以下，此条件即通过。

## Good to know

- 此条件不使用目标。它检查的是你配置的家庭位置处的太阳状态。
- "落山"使用与日出日落相同的地平线定义，因此条件恰好在那些时刻翻转。如需相反的检查，请使用 [Sun is up](/home-assistant/conditions/sun.is_up/)。
- 从日落到日出的整个期间，包括暮光和深夜，太阳都处于落山状态。如果你特别需要完全黑暗，请使用 [It is night](/home-assistant/conditions/sun.is_night/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：太阳落山后关闭百叶窗

当太阳落山后在客厅检测到移动时，关闭百叶窗过夜。

- **触发器**：状态改变
  - **实体**：客厅移动传感器
  - **到**：Detected
- **条件**：太阳已落山
- **动作**：关闭遮罩
  - **目标**：客厅百叶窗

{% details "YAML example for closing blinds after sunset" %}

{% example %}
automation: |
  alias: "Close blinds after sunset"
  triggers:
    - trigger: state
      entity_id: binary_sensor.living_room_motion
      to: "on"
  conditions:
    - condition: sun.is_set
  actions:
    - action: cover.close_cover
      target:
        entity_id: cover.living_room_blinds
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
