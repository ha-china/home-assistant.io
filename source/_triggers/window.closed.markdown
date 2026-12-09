---
title: "窗户已关闭"
trigger: window.closed
domain: window
description: "当一个或多个窗户关闭时触发。"
related_triggers:
  - window.opened
---

**窗户已关闭**（Window closed）触发器在目标窗户关闭时触发。可用它在房间通风后恢复供暖、在睡前确认窗户已关好，或仅在窗户保持关闭一段时间后才启动自动化。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择要监控的对象。在 **By target** 下（参见[目标](#targets)），选择窗户所在的区域，例如卧室或厨房。你也可以选择楼层、设备、特定实体或标签。
5. 从该目标显示的触发器中，选择 **Window closed**。
6. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**，以控制目标为多个窗户时触发器的行为。
7. 在 **For at least** 下，设置窗户必须保持关闭多长时间后触发器才触发。保持为零则立即触发。
8. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Trigger when:
  description: 当目标为多个窗户时，控制触发器何时触发。选择 **Each** 表示任一目标窗户关闭时都触发，**First** 表示仅在第一个目标窗户关闭时触发，**All** 表示仅在所有目标窗户都关闭后触发。
  required: false
For at least:
  description: 窗户必须保持关闭多长时间后触发器才触发。设置为零则立即触发。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `window.closed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: window.closed
  target:
    entity_id: binary_sensor.bedroom_window
{% endexample %}

当 `binary_sensor.bedroom_window` 关闭时触发。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当目标为多个窗户时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: >
    窗户必须保持关闭多长时间后触发器才触发。接受时长字符串，例如 `00:05:00` 表示五分钟。所有可接受的格式请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="window sensor or motorized window" example="binary_sensor.living_room_window" %}

{% include triggers/behavior.md %}

## 了解更多

- 使用设备类别为窗户的二进制传感器或卷帘（cover）。
- 触发器仅在窗户从已知的有效状态发生转变时触发。如果窗户从不可用（`unavailable`）或未知状态（`unknown`）恢复，触发器不会因该恢复而触发。
- 若要在窗户打开时作出反应，请使用[窗户已打开](/home-assistant/triggers/window.opened/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：卧室窗户关闭 2 分钟后重新开启供暖

给房间通风后，最好等窗户完全关闭后再重新供暖。

- **触发器**：窗户已关闭
- **目标**：卧室窗户传感器
- **Trigger when**：Each
- **For at least**：00:02:00
- **动作**：设置恒温器 HVAC 模式
  - **目标**：卧室恒温器
  - **HVAC 模式**：制热

{% details "YAML example for restoring heating after a window closes" %}

{% example %}
automation: |
  alias: "Resume bedroom heating when the window closes"
  triggers:
    - trigger: window.closed
      target:
        entity_id: binary_sensor.bedroom_window
      options:
        behavior: each
        for: "00:02:00"
  actions:
    - action: climate.set_hvac_mode
      target:
        entity_id: climate.bedroom
      data:
        hvac_mode: heat
{% endexample %}

{% enddetails %}

### 自动化：所有一楼窗户关闭后锁上露台门

当全屋通风结束后，可以等所有一楼窗户都关好后再锁上露台门。

- **触发器**：窗户已关闭
- **目标**：一楼窗户标签
- **Trigger when**：All
- **For at least**：00:01:00
- **动作**：锁定锁（lock）

{% details "YAML example for locking a door after all windows close" %}

{% example %}
automation: |
  alias: "Lock the patio door when all ground-floor windows are closed"
  triggers:
    - trigger: window.closed
      target:
        label_id: ground_floor_windows
      options:
        behavior: all
        for: "00:01:00"
  actions:
    - action: lock.lock
      target:
        entity_id: lock.patio_door
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
