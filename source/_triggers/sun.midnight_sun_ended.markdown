---
title: "极昼结束"
trigger: sun.midnight_sun_ended
domain: sun
description: "在极昼期结束、太阳再次落下时触发。"
related_triggers:
  - sun.midnight_sun_started
  - sun.polar_night_ended
  - sun.sunset
---

**极昼结束**（Midnight sun ended）触发器在极昼期结束、太阳在午夜前后再次沉入地平线以下时触发。极昼是高纬度地区一年中太阳连续 24 小时位于地平线以上的时段。Home Assistant 会根据您的[家庭位置](/home-assistant/docs/configuration/basic/)进行计算。

您可以用它切换回正常的昼夜设置。例如，重新启用依赖日落的自动化，或者给自己发送一个提醒，告知黑暗的夜晚即将回归。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Midnight sun ended**。
5. 可选：设置偏移量，以便在极昼结束之前或之后触发：
   - 在 **Offset** 下，选择 **Before** 或 **After**。
   - 在 **Duration** 下，输入距离极昼结束多长时间触发，例如 1 天。
6. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Offset:
  description: |
    是在极昼结束之前还是之后触发：

    - **No offset**：在极昼结束时准确触发。这是默认值。
    - **Before**：在极昼结束前您输入的时长触发。
    - **After**：在极昼结束后您输入的时长触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `sun.midnight_sun_ended`。一个基本示例如下：

{% example %}
trigger: |
  trigger: sun.midnight_sun_ended
{% endexample %}

这会在极昼期结束时触发。若要在其结束前或结束后的固定时间触发，请添加 `offset` 选项。负值在结束前触发，正值在结束后触发：

{% example %}
trigger: |
  trigger: sun.midnight_sun_ended
  options:
    offset:
      days: 1
{% endexample %}

这会在极昼结束一天后触发。

### YAML 中的选项

{% options_yaml %}
offset:
  description: >
    距离极昼结束多长时间时触发。接受以 `hours`、`minutes`、`seconds` 和 `days` 表示的时间段映射。也接受 `HH:MM:SS` 格式的时长字符串。负值（例如 `minutes: -30` 或 `"-00:30:00"`）在极昼结束前触发，正值在结束后触发。
  required: false
  type: time
  default: "00:00:00"
{% endoptions_yaml %}

## 了解更多

- 此触发器不使用目标。它应用于您所配置家庭位置的太阳。
- 极昼只发生在高纬度地区，大致在极圈以上。在其他地方，此触发器永远不会触发。
- 当太阳在太阳午夜（solar midnight）的每日最低点首次再次降至地平线以下时，极昼即告结束。从那时起，[日出](/home-assistant/triggers/sun.sunrise/)和[日落](/home-assistant/triggers/sun.sunset/)将恢复。
- 若要在极昼期开始时做出反应，请使用[极昼开始](/home-assistant/triggers/sun.midnight_sun_started/)。

{% include triggers/try_it.md %}

对于此触发器，没有可更改的目标实体。由于极昼一年最多发生一次，请在构建自动化的其余部分时，暂时切换到一个您可以控制的触发器来进行测试。

{% include triggers/more_examples.md %}

### 自动化：播报极昼的结束

当极昼期结束、太阳重新开始落下时，发送一条通知，让您知道黑暗的夜晚即将回归。

- **触发器**：Midnight sun ended
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a midnight sun ended notification" %}

{% example %}
automation: |
  alias: "Notify when the midnight sun ends"
  triggers:
    - trigger: sun.midnight_sun_ended
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The midnight sun is over. Nights are returning.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
