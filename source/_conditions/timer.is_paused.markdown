---
title: "计时器已暂停"
condition: timer.is_paused
domain: timer
description: "测试一个或多个计时器是否处于暂停状态。"
related_conditions:
  - timer.is_active
  - timer.is_idle
---

当计时器处于暂停状态且仍有剩余时间时，**计时器已暂停**条件通过。当自动化应仅在倒计时处于暂停期间继续执行时，可以使用它。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择要检查的计时器。你也可以选择一个区域、楼层、设备或标签。
5. 在为该目标显示的条件中，选择 **计时器已暂停**。
6. 在 **条件通过条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，设置计时器必须保持暂停多长时间条件才通过。保留默认值则仅检查当前状态。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个计时器时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标计时器处于暂停状态即通过，或选择 **全部** 表示仅当所有目标计时器都处于暂停状态时才通过。
For at least:
  description: 计时器必须保持暂停多长时间条件才通过。默认为 `00:00:00`。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `timer.is_paused`。一个基本示例如下：

{% example %}
condition: |
  condition: timer.is_paused
  target:
    entity_id: timer.movie_break
{% endexample %}

当 `timer.movie_break` 处于暂停状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个计时器时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: 计时器必须保持暂停多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

- 暂停的计时器会保留其剩余时间，直到它被重新启动或取消。
{% include conditions/unavailable_targets.md entities="timers" %}

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅在就寝计时器暂停时发送提醒

如果你在阅读时间暂停了就寝计时器，此提醒会在发送通知前检查该计时器是否仍处于暂停状态。

- **触发器**：时间：20:30
- **条件**：计时器已暂停
  - **目标**：就寝计时器
- **条件通过条件**：任意
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "检查就寝计时器是否暂停的 YAML 示例" %}

{% example %}
automation: |
  alias: "Send a reminder only if the bedtime timer is paused"
  triggers:
    - trigger: time
      at: "20:30:00"
  conditions:
    - condition: timer.is_paused
      target:
        entity_id: timer.bedtime
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The bedtime timer is still paused."
{% endexample %}

{% enddetails %}

### 自动化：仅在学习计时器暂停时打开阅读灯

如果学习计时器处于暂停状态，你可以利用该状态以舒适的亮度重新打开台灯。

- **触发器**：日落
- **条件**：计时器已暂停
  - **目标**：学习计时器
- **条件通过条件**：任意
- **动作**：打开灯

{% details "在打开灯之前检查学习计时器是否暂停的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the reading lamp only if the study timer is paused"
  triggers:
    - trigger: sun.sunset
  conditions:
    - condition: timer.is_paused
      target:
        entity_id: timer.study
  actions:
    - action: light.turn_on
      target:
        entity_id: light.reading_lamp
      data:
        brightness_pct: 50
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
