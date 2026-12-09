---
title: "极昼开始"
trigger: sun.midnight_sun_started
domain: sun
description: "在极昼期开始、太阳不再落下时触发。"
related_triggers:
  - sun.midnight_sun_ended
  - sun.polar_night_started
  - sun.sunset
---

**极昼开始**（Midnight sun started）触发器在极昼期开始时触发。极昼是高纬度地区一年中的一段时期，此时太阳会整整 24 小时保持在地平线以上，不再落下。Home Assistant 会根据你的[家庭位置](/home-assistant/docs/configuration/basic/)进行计算。

可以用它为接下来的这段时期切换到明亮季节的设置。例如，开启一个在夜间保持遮光帘关闭的例行程序，或者给自己发送一个提醒，告知太阳将有一段时间不会落下。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Midnight sun started**。
5. 可选：设置一个偏移量，以便在极昼开始之前或之后触发：
   - 在 **Offset** 下，选择 **Before** 或 **After**。
   - 在 **Duration** 下，输入距离极昼开始多长时间触发，例如 1 天。
6. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Offset:
  description: |
    是在极昼开始之前还是之后触发：

    - **No offset**：恰好在极昼开始时触发。这是默认值。
    - **Before**：在极昼开始前你输入的时长触发。
    - **After**：在极昼开始后你输入的时长触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `sun.midnight_sun_started`。一个基本示例如下：

{% example %}
trigger: |
  trigger: sun.midnight_sun_started
{% endexample %}

这会在极昼期开始时触发。若要在其开始前或开始后固定的时间触发，请添加 `offset` 选项。负偏移量在之前触发，正偏移量在之后触发：

{% example %}
trigger: |
  trigger: sun.midnight_sun_started
  options:
    offset:
      days: -1
{% endexample %}

这会在极昼开始前一天触发。

### YAML 中的选项

{% options_yaml %}
offset:
  description: >
    距离极昼开始多长时间触发。接受以 `hours`、`minutes`、`seconds` 和 `days` 表示的时间段映射。也接受 `HH:MM:SS` 格式的时长字符串。负值（例如 `minutes: -30` 或 `"-00:30:00"`）在极昼开始之前触发，正值在之后触发。
  required: false
  type: time
  default: "00:00:00"
{% endoptions_yaml %}

## 了解更多

- 此触发器不使用目标。它应用于你配置的家庭位置处的太阳。
- 极昼只发生在高纬度地区，大致在极圈以上。在其他地方，此触发器永远不会触发。
- 极昼开始于太阳每日最低点（在太阳午夜时）首次保持在地平线以上之时。从那时起直到极昼结束，[日出](/home-assistant/triggers/sun.sunrise/)和[日落](/home-assistant/triggers/sun.sunset/)都不会触发。
- 若要在极昼期结束、太阳重新落下时做出反应，请使用[极昼结束](/home-assistant/triggers/sun.midnight_sun_ended/)。

{% include triggers/try_it.md %}

此触发器没有可更改的目标实体。由于极昼一年最多发生一次，请在构建自动化的其余部分时，通过临时切换到你可控的触发器来进行测试。

{% include triggers/more_examples.md %}

### 自动化：提醒你为明亮夜晚做准备

当极昼期开始时，发送一条通知，以便你为没有日落的时期做好准备。

- **触发器**：Midnight sun started
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a midnight sun reminder" %}

{% example %}
automation: |
  alias: "Notify when the midnight sun starts"
  triggers:
    - trigger: sun.midnight_sun_started
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The midnight sun has started. The sun will not set for a while.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
