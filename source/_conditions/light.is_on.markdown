---
title: "灯已打开"
condition: light.is_on
domain: light
description: "测试一个或多个灯当前是否已打开。"
related_conditions:
  - light.is_off
  - light.is_brightness
---

当灯的{% term entity %}（实体）当前处于打开状态时，**灯已打开**条件通过。使用它可以限制自动化，使其仅在特定灯（或所有目标灯）已经点亮时才运行。

当您以多个灯为目标时，条件的**行为**选项控制检查结果如何组合。您可以要求任意一个目标灯已打开，或要求所有灯都已打开。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**灯已打开**。
5. 在**目标**下，选择灯实体、区域、楼层或标签。
6. 在**条件通过条件**下，选择**任意**或**全部**，以控制以多个灯为目标时检查的行为。
7. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当以多个灯为目标时，控制结果如何组合。选择**任意**表示只要至少一个目标灯已打开即通过，或选择**全部**表示只有所有目标灯都已打开才通过。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `light.is_on`。一个基本示例如下：

{% example %}
condition: |
  condition: light.is_on
  target:
    entity_id: light.living_room
{% endexample %}

当客厅灯当前已打开时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当以多个灯为目标时，控制结果如何组合。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
{% endoptions_yaml %}

{% include conditions/targets.md %}

## 了解更多

{% include conditions/unavailable_targets.md entities="lights" %}
- 若要改为在灯关闭时限制自动化，请使用[灯已关闭](/home-assistant/conditions/light.is_off/)。
- 如果还想检查灯的亮度是否达到某个阈值，请配合[灯亮度](/home-assistant/conditions/light.is_brightness/)使用。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在客厅已点亮时播报门铃

当门铃响起时，仅在客厅灯已打开的情况下通过客厅音箱播报。房间无人时保持家中安静。

- **触发器**：状态改变：门铃按钮被按下
- **条件**：灯已打开
- **目标**：客厅灯
- **条件通过条件**：任意
- **动作**：播放媒体

{% details "YAML example for a doorbell announcement gated on lights" %}

{% example %}
automation: |
  alias: "Doorbell announce when living room lit"
  triggers:
    - trigger: state
      entity_id: binary_sensor.doorbell
      to: "on"
  conditions:
    - condition: light.is_on
      target:
        entity_id: light.living_room
      options:
        behavior: any
  actions:
    - action: media_player.play_media
      target:
        entity_id: media_player.living_room
      data:
        media_content_id: "media-source://tts/cloud?message=Someone+is+at+the+door"
        media_content_type: music
        announce: true
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
