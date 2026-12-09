---
title: "计时器已重新启动"
trigger: timer.restarted
domain: timer
description: "当一个或多个计时器被重新启动时触发。"
related_triggers:
  - timer.started
  - timer.paused
---

**计时器已重新启动**（Timer restarted）触发器在您启动一个已经处于活动状态或已暂停的计时器时触发。当您希望重新启动计时器时的响应与启动新计时器时不同，可以使用它。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当**（When）部分，选择 **添加触发器**。
4. 选择您要监控的对象。在 **按目标**（By target）下（参见[目标](#targets)），选择您要关注的计时器。您也可以选择一个区域、楼层、设备或标签。
5. 从该目标显示的触发器中，选择 **计时器已重新启动**。
6. 在 **触发条件**（Trigger when）下（参见[行为](#behavior-with-multiple-targets)），选择 **每个**（Each）、**第一个**（First）或 **全部**（All）。
7. 在 **至少持续**（For at least）下，设置计时器在触发器触发前必须保持重新启动状态的时长。保留默认值则立即触发。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个计时器时，控制触发器何时触发。选择 **每个**（Each）表示每次任何目标计时器重新启动时都触发，**第一个**（First）表示仅对第一个重新启动的计时器触发，或 **全部**（All）表示仅在所有目标计时器都重新启动后才触发。
  required: false
For at least:
  description: 计时器在触发器触发前必须保持重新启动状态的时长。默认为立即触发。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `timer.restarted`。一个基本示例如下：

{% example %}
trigger: |
  trigger: timer.restarted
  target:
    entity_id: timer.bedtime_story
{% endexample %}

当 `timer.bedtime_story` 被重新启动时，此触发器会触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个计时器时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: 计时器在触发器触发前必须保持重新启动状态的时长。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md %}

{% include triggers/behavior.md %}

## 了解更多

- 当您启动一个已经处于活动状态或已暂停的计时器时，此触发器会触发。
- 如果您启动一个处于空闲状态的计时器，请改用[计时器已启动](/home-assistant/triggers/timer.started/)。
- 如果您连续两次重新启动同一个计时器，触发器只会对第一次重新启动做出反应。只有在计时器在此期间以其他方式发生变化（例如您暂停了它）之后，它才会再次做出反应。
- 此处的 **至少持续** 选项会在计时器重新启动后增加额外的延迟。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：就寝计时器重新启动时调亮阅读灯

如果您在讲故事时间暂停了就寝计时器，可以在计时器恢复时重新调亮台灯。

- **触发器**：计时器已重新启动
  - **目标**：就寝故事计时器
  - **触发条件**：每个
- **动作**：打开灯

{% details "计时器重新启动时调亮灯光的 YAML 示例" %}

{% example %}
automation: |
  alias: "Brighten the reading light when the bedtime timer restarts"
  triggers:
    - trigger: timer.restarted
      target:
        entity_id: timer.bedtime_story
  actions:
    - action: light.turn_on
      target:
        entity_id: light.reading_lamp
      data:
        brightness_pct: 75
{% endexample %}

{% enddetails %}

### 自动化：洗衣计时器重新启动时发送提醒

让家人知道洗衣计时器在暂停后已重新开始运行。

- **触发器**：计时器已重新启动
  - **目标**：洗衣计时器
  - **触发条件**：每个
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "洗衣计时器重新启动通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when the laundry timer restarts"
  triggers:
    - trigger: timer.restarted
      target:
        entity_id: timer.laundry
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The laundry timer has restarted."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
