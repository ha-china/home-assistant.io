---
title: "风扇已开启"
trigger: fan.turned_on
domain: fan
description: "当一个或多个风扇开启时触发。"
related_triggers:
  - fan.turned_off
---

当你希望在风扇开始运行后立即执行其他操作时，**风扇已开启**触发器（trigger）非常有用。可以用它发送提醒、启动相关设备，或在风扇运行一段时间后开始一个定时流程。

{% include triggers/ui_header.md %}

要在自动化（automation）中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择要监控的风扇。你也可以选择区域（area）、楼层、设备（device）或标签。
5. 在该目标显示的触发器中，选择**风扇已开启**。
6. 在**触发条件**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**。
7. 在**至少持续**下，设置触发器触发前风扇必须保持开启的时长。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个风扇时，控制触发器是针对**每个**风扇触发、仅**第一个**风扇触发，还是在**全部**目标风扇都开启后触发。
  required: false
For at least:
  description: 触发器触发前风扇必须保持开启的时长。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `fan.turned_on`。一个基本示例如下：

{% example %}
trigger: |
  trigger: fan.turned_on
  target:
    entity_id: fan.bedroom
  options:
    behavior: each
    for: "00:05:00"
{% endexample %}

当 `fan.bedroom` 开启 5 分钟后触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个风扇时，控制触发器是针对 `each`、`first` 还是 `all` 触发。
  required: false
  type: string
  default: each
for:
  description: 触发器触发前风扇必须保持开启的时长。接受时长字符串，例如 `00:05:00` 表示五分钟。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 小贴士

- 处于 `unknown` 或 `unavailable` 状态的风扇不算作已开启。
- 如果风扇在**至少持续**时间结束前关闭，计时器会重置。
- 若想在风扇停止时做出反应，请使用[风扇已关闭](/home-assistant/triggers/fan.turned_off/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：浴室风扇被遗忘时发送通知

如果浴室风扇已经运行了一段时间，你可能希望在浴室没人后收到关闭它的提醒。

- **触发器**：风扇已开启
  - **目标**：浴室风扇
  - **触发条件**：每个
  - **至少持续**：00:20:00
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "浴室风扇提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Bathroom fan reminder"
  triggers:
    - trigger: fan.turned_on
      target:
        entity_id: fan.bathroom
      options:
        behavior: each
        for: "00:20:00"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The bathroom fan has been on for 20 minutes."
{% endexample %}

{% enddetails %}

### 自动化：卧室风扇启动时打开床头灯

晚上启动卧室风扇时，你也可以打开一盏昏暗的床头灯，营造更平静的睡前氛围。

- **触发器**：风扇已开启
- **目标**：卧室风扇
- **触发条件**：每个
- **至少持续**：00:00:00
- **动作**：打开灯

{% details "卧室睡前流程的 YAML 示例" %}

{% example %}
automation: |
  alias: "Bedroom fan bedtime routine"
  triggers:
    - trigger: fan.turned_on
      target:
        entity_id: fan.bedroom
      options:
        behavior: each
        for: "00:00:00"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.bedside
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
