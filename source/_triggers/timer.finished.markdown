---
title: "计时器结束"
trigger: timer.finished
domain: timer
description: "在一个或多个计时器结束时触发。"
related_triggers:
  - timer.remaining_time_reached
  - timer.cancelled
---

**计时器结束**（Timer finished）触发器在计时器归零，或通过**结束计时器**（Finish timer）动作提前结束时触发。当你想在倒计时结束时执行某些操作时可以使用它，例如关闭风扇、锁门或发送提醒。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**（When）部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**（By target）下（参见[目标](#targets)），选择要监控的计时器。你也可以选择区域、楼层、设备或标签。
5. 在该目标显示的触发器中，选择**计时器结束**。
6. 在**触发条件**（Trigger when）下（参见[行为](#behavior-with-multiple-targets)），选择**每个**（Each）、**首个**（First）或**全部**（All）。
7. 在**至少持续**（For at least）下，设置计时器必须在多久之前结束，触发器才会触发。保持默认值即可立即触发。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个计时器时，控制触发器何时触发。选择**每个**（Each）表示每当任意目标计时器结束时都触发，**首个**（First）表示仅在第一个结束的计时器上触发，**全部**（All）表示仅在所有目标计时器都结束后触发。
  required: false
For at least:
  description: 计时器必须在多久之前结束，触发器才会触发。默认为立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `timer.finished`。基本示例如下：

{% example %}
trigger: |
  trigger: timer.finished
  target:
    entity_id: timer.bathroom_fan
{% endexample %}

当 `timer.bathroom_fan` 结束时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个计时器时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: 计时器必须在多久之前结束，触发器才会触发。接受 `HH:MM:SS` 格式的时间字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 此触发器在倒计时完成时，或当你使用[结束计时器](/home-assistant/actions/timer.finish/)时触发。
- 如果你取消了计时器，请改用[计时器已取消](/home-assistant/triggers/timer.cancelled/)。
- **至少持续**选项会在计时器结束后增加额外延迟。如果你希望在倒计时结束时立即执行动作，通常不需要此选项。
- 如果计时器在**至少持续**延迟期间重新启动，触发器不会作出反应。当**触发条件**设置为**首个**（First）时，只要至少有一个目标计时器仍处于结束状态，触发器仍会作出反应。
- 如果计时器在 Home Assistant 未运行时结束，此触发器不会在启动后运行。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：计时器结束后关闭浴室风扇

使用计时器让风扇在淋浴后继续运行一段固定的时间。

- **触发器**：计时器结束
  - **目标**：浴室风扇计时器
  - **触发条件**：每个
- **动作**：关闭风扇

{% details "浴室风扇计时器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off bathroom fan when the timer finishes"
  triggers:
    - trigger: timer.finished
      target:
        entity_id: timer.bathroom_fan
  actions:
    - action: fan.turn_off
      target:
        entity_id: fan.bathroom
{% endexample %}

{% enddetails %}

### 自动化：入户计时器结束后锁上露台门

打开露台门时启动一个短计时器，如果不再需要保持打开，则自动锁门。

- **触发器**：计时器结束
  - **目标**：露台门计时器
  - **触发条件**：每个
- **动作**：上锁

{% details "计时器结束后锁上露台门的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lock the patio door after the timer finishes"
  triggers:
    - trigger: timer.finished
      target:
        entity_id: timer.patio_door
  actions:
    - action: lock.lock
      target:
        entity_id: lock.patio_door
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
