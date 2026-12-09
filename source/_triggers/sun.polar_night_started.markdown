---
title: "极夜开始"
trigger: sun.polar_night_started
domain: sun
description: "在极夜期开始、太阳不再升起时触发。"
related_triggers:
  - sun.polar_night_ended
  - sun.midnight_sun_started
  - sun.sunrise
---

**极夜开始**触发器在极夜期开始时触发。极夜是高纬度地区一年中太阳连续 24 小时低于地平线、不再升起的那段时间。Home Assistant 会根据你的[家庭位置](/home-assistant/docs/configuration/basic/)进行计算。

可以用它为接下来的这段时间切换到深冬季节的设置。例如，在白天开启日光灯例程，或者给自己发送一条提醒，告知太阳将有一段时间不会升起。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个已有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**极夜开始**。
5. 可选：设置偏移量，以便在极夜开始之前或之后触发：
   - 在**偏移量**下，选择**之前**或**之后**。
   - 在**时长**下，输入距离极夜开始多久触发，例如 1 天。
6. 选择**保存**。

### 界面中的选项

{% options_ui %}
Offset:
  description: |
    是在极夜开始之前还是之后触发：

    - **无偏移量**：在极夜开始时准确触发。这是默认值。
    - **之前**：在极夜开始前你输入的时长时触发。
    - **之后**：在极夜开始后你输入的时长时触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `sun.polar_night_started`。一个基本示例如下：

{% example %}
trigger: |
  trigger: sun.polar_night_started
{% endexample %}

这会在极夜期开始时触发。若要在开始前或开始后固定的时间触发，请添加 `offset` 选项。负值在之前触发，正值在之后触发：

{% example %}
trigger: |
  trigger: sun.polar_night_started
  options:
    offset:
      days: -1
{% endexample %}

这会在极夜开始前一天触发。

### YAML 中的选项

{% options_yaml %}
offset:
  description: >
    距离极夜开始多长时间触发。接受以 `hours`、`minutes`、`seconds` 和 `days` 表示的时间段映射。也接受 `HH:MM:SS` 格式的时长字符串。负值（例如 `minutes: -30` 或 `"-00:30:00"`）在极夜开始之前触发，正值在之后触发。
  required: false
  type: time
  default: "00:00:00"
{% endoptions_yaml %}

## 了解更多

- 此触发器不使用目标。它适用于你配置的家庭位置处的太阳。
- 极夜只发生在高纬度地区，大致在极圈以上。在其他地方，此触发器永远不会触发。
- 极夜从太阳在正午的每日最高点首次持续低于地平线时开始。从那时起直到极夜结束，[日出](/home-assistant/triggers/sun.sunrise/)和[日落](/home-assistant/triggers/sun.sunset/)都不会触发，不过正午前后仍可能有一些曙暮光。
- 要在极夜期结束、太阳重新升起时做出反应，请使用[极夜结束](/home-assistant/triggers/sun.polar_night_ended/)。

{% include triggers/try_it.md %}

此触发器没有可更改的目标实体。由于极夜一年最多发生一次，在构建自动化的其余部分时，可以先临时切换到一个你能控制的触发器来进行测试。

{% include triggers/more_examples.md %}

### 自动化：提醒你为黑暗的日子做准备

当极夜期开始时，发送一条通知，以便你为没有日出的这段时间做好准备。

- **触发器**：极夜开始
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a polar night reminder" %}

{% example %}
automation: |
  alias: "Notify when the polar night starts"
  triggers:
    - trigger: sun.polar_night_started
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The polar night has started. The sun will not rise for a while.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
