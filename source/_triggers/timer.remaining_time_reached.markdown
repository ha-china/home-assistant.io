---
title: "计时器剩余时间到达"
trigger: timer.remaining_time_reached
domain: timer
description: "当一个或多个计时器的剩余时间到达指定值时触发。"
related_triggers:
  - timer.finished
  - timer.started
---

**计时器剩余时间到达**（Timer remaining time reached）触发器会在运行中的计时器到达您设置的剩余时间时触发。可用于在计时器即将结束前进行提醒。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当**（When）部分，选择 **添加触发器**。
4. 选择要监控的对象。在 **按目标**（By target）下（参见[目标](#targets)），选择要监控的计时器。您也可以选择区域、楼层、设备或标签。
5. 在该目标显示的触发器中，选择 **计时器剩余时间到达**。
6. 在 **剩余时间** 下，输入应触发自动化的剩余时间。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Time remaining:
  description: 触发器触发时的剩余时间。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `timer.remaining_time_reached`。基本示例如下：

{% example %}
trigger: |
  trigger: timer.remaining_time_reached
  target:
    entity_id: timer.laundry
  options:
    remaining:
      minutes: 5
{% endexample %}

当 `timer.laundry` 剩余五分钟时触发。

### YAML 中的选项

{% options_yaml %}
remaining:
  description: "触发器响应时的剩余时间。以时长格式输入，可包含 `days`、`hours`、`minutes`、`seconds` 和 `milliseconds` 中的一项或多项，例如 `minutes: 5`。"
  required: true
  type: map
{% endoptions_yaml %}

{% include triggers/targets.md custom_trigger_variables="true" %}

### 触发器变量

当触发器响应时，`trigger` 变量包含以下数据：

- `trigger.entity_id`：计时器的实体 ID。
- `trigger.to_state`：触发器响应前最后一次状态更新时计时器的状态对象，例如计时器启动、恢复或时间被更改时。Home Assistant 不会在触发器响应的那一刻重新读取状态，因此诸如 `remaining` 之类的属性不会显示那一刻的剩余时间。
- `trigger.remaining`：您在触发器中设置的剩余时间的 Timedelta 对象。

此触发器不包含 `trigger.from_state` 或 `trigger.for`。

有关所有触发器都包含的数据，请参阅[模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#properties-of-all-triggers)。

## 了解更多

- 此触发器适用于在计时器即将结束前进行提醒。
- 如果您想在倒计时归零时做出响应，请改用[计时器已结束](/home-assistant/triggers/timer.finished/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：洗衣计时器剩余五分钟时发送提醒

在洗衣程序结束前收到提醒，以便您准备好取出衣物。

- **触发器**：计时器剩余时间到达
  - **目标**：洗衣计时器
  - **剩余时间**：00:05:00
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "洗衣计时器提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the laundry timer has five minutes left"
  triggers:
    - trigger: timer.remaining_time_reached
      target:
        entity_id: timer.laundry
      options:
        remaining:
          minutes: 5
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The laundry timer has five minutes left."
{% endexample %}

{% enddetails %}

### 自动化：入口计时器剩余一分钟时闪烁走廊灯

在定时走廊灯即将关闭前，给出简短的视觉提示。

- **触发器**：计时器剩余时间到达
  - **目标**：入口计时器
  - **剩余时间**：00:01:00
- **动作**：打开灯

{% details "走廊灯提示的 YAML 示例" %}

{% example %}
automation: |
  alias: "Flash the hallway light when the entry timer has one minute left"
  triggers:
    - trigger: timer.remaining_time_reached
      target:
        entity_id: timer.entry
      options:
        remaining:
          minutes: 1
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
      data:
        brightness_pct: 100
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
