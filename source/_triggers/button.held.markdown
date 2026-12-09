---
title: "按钮长按"
trigger: button.held
domain: button
description: "当一个或多个按钮被长按时触发，并可在按钮保持按住期间按设定的间隔重复触发。"
related_triggers:
  - button.hold_ended
  - button.pressed
  - event.received
---

当你想让自动化在按钮被按住时运行，可以使用此触发器。它适用于具有按钮设备类别的[事件实体（event entity）](/home-assistant/integrations/event/)，例如遥控器或墙壁开关上的按钮。这可用于为按钮赋予第二种功能，例如长按时关闭房间里的所有灯。

你还可以让触发器在按钮保持按住期间按设定的间隔再次触发。这可用于在按住按钮时持续改变某个东西，例如调暗灯光或调高音量。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择要监控的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择要监控的按钮事件实体。你也可以选择区域、楼层、设备或标签。
5. 从该目标显示的触发器中，选择 **Button held**。
6. 可选：要让触发器在按钮保持按住期间再次触发，请选择 **Interval**，并输入重复频率。如果不选择 **Interval**，触发器在每次长按时只触发一次。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Interval:
  description: 在按钮保持按住期间再次触发的频率。必须大于 0 且小于 30 秒。只有同时报告 **Long press start** 和 **Long press end** 的按钮才会重复。其他按钮在每次长按时只触发一次。重复在 30 秒后停止，即使按钮仍被按住。如果不选择此项，触发器在每次长按时只触发一次。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `button.held`。一个基本示例如下：

{% example %}
trigger: |
  trigger: button.held
  target:
    entity_id: event.bedroom_switch_button
{% endexample %}

每当 `event.bedroom_switch_button` 的按钮被长按时，此触发器触发一次。

要在按钮保持按住期间每半秒触发一次：

{% example %}
trigger: |
  trigger: button.held
  target:
    entity_id: event.living_room_remote_brightness_up
  options:
    interval:
      milliseconds: 500
{% endexample %}

### YAML 中的选项

{% options_yaml %}
interval:
  description: |
    在按钮保持按住期间再次触发的频率。省略此项则每次长按只触发一次。必须大于 0 且小于 30 秒。只有同时报告 **Long press start** 和 **Long press end** 的按钮才会重复。其他按钮在每次长按时只触发一次。重复在 30 秒后停止，即使按钮仍被按住。接受 `HH:MM:SS` 格式的时长字符串，例如 `"00:00:01.5"`，或时间段映射，例如 `milliseconds: 500`。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
{% endoptions_yaml %}

{% include triggers/targets.md entity_type="button event entity" example="event.living_room_remote_brightness_up" custom_trigger_variables="true" %}

### 触发器变量

当触发器响应时，`trigger` 变量包含以下数据：

- `trigger.entity_id`：被长按的按钮事件实体的实体 ID。
- `trigger.from_state`：报告长按之前实体的状态对象。
- `trigger.to_state`：报告长按时实体的状态对象。在按钮保持按住期间的重复触发使用相同的 `from_state` 和 `to_state`。
- `trigger.repeat_count`：报告长按的那次运行为 `0`，之后按钮保持按住期间的每次重复依次为 `1`、`2` 等。
- `trigger.description`：第一次运行为 `state of` 加上实体 ID，例如 `state of event.living_room_remote_brightness_up`。每次重复则为 `hold of` 加上实体 ID。

此触发器不包含 `trigger.for`。

例如，在条件中使用 {% raw %}`{{ trigger.repeat_count }}`{% endraw %}，以便仅在按钮被长按一段时间后才运行动作。

有关所有触发器都包含的数据，请参阅[模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#properties-of-all-triggers)。

## 了解更多

- 此触发器适用于具有按钮设备类别（domain `event`）的[事件实体](/home-assistant/integrations/event/)。具有其他设备类别的事件实体会被跳过，即使你直接选择了它们。按钮实体和[按钮辅助元素](/home-assistant/integrations/input_button/)无法报告长按，因此它们不适用于此触发器。
- 此触发器只响应单个[事件类型](/home-assistant/integrations/event/#event-types)，因此以多个事件类型报告的长按不会触发两次。它使用实体支持的以下事件类型中的第一个：
  1. **Long press start**（`long_press_start`），当按钮已被按下一段时间时
  2. **Long press end**（`long_press_end`），当按钮在长按后被释放时，适用于仅在释放时报告长按的按钮
- 你仍然可以选择一个不支持上述任何事件类型的按钮事件实体，但它永远不会启动自动化。它接收的每个事件都会记录一条 **Did not trigger** 跟踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/#how-many-traces-are-kept)。
- 触发器只对同时支持 **Long press start** 和 **Long press end** 的按钮事件实体按间隔再次触发，因为 Home Assistant 需要两者才能知道长按何时结束。对于其他按钮事件实体，触发器在每次长按时只触发一次，即使你设置了间隔。要查看按钮支持哪些事件类型，请为其添加一个 [Event received](/home-assistant/triggers/event.received/) 触发器，并打开 **Event type** 列表。
- 第一次重复发生在触发器首次触发后的一个间隔。以下情况会停止重复：
  - 按钮被释放，或实体接收到任何其他事件。
  - 实体变为不可用或被移除。
  - 实体不再属于该目标，例如，因为你把它的设备移到了另一个区域。
  - 自触发器首次触发以来已过去 30 秒。如果 Home Assistant 错过了按钮的释放，此限制会停止重复。
- 如果你选择了多个按钮，每个被长按的按钮会按各自的间隔重复。
- 每次重复都会启动一次新的自动化运行。如果上一次运行仍在进行，[自动化模式](/home-assistant/docs/automation/modes/)决定如何处理。在默认的 **Single** 模式下，重复会被跳过并记录一条警告。每次重复也会记录自己的跟踪，因此长时间按住可能会替换较早运行的跟踪。详情请参阅[为什么你想要的跟踪缺失](/home-assistant/docs/automation/testing/#why-the-trace-you-want-is-missing)。
- 变为 **Unavailable** 或 **Unknown** 不算作长按。Home Assistant 启动后的第一次长按也会被计入，即使实体之前显示为 **Unknown**。如果实体从 **Unavailable** 恢复，该恢复不算作长按。
- 要响应长按后按钮的释放，请使用 [Button hold ended](/home-assistant/triggers/button.hold_ended/) 触发器。
- 要响应同一按钮的按压，请使用 [Button pressed](/home-assistant/triggers/button.pressed/) 触发器。如果按钮报告 **Press start** 但既不报告 **Single press** 也不报告 **Press end**，那么长按按钮时 **Button pressed** 也会触发。要响应双击或三击，请使用 **Button pressed** 的 **Number of presses** 选项。要响应其他事件类型，请改用 [Event received](/home-assistant/triggers/event.received/) 触发器。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：长按遥控器按钮时调亮灯光

使用此自动化，在你按住遥控器上的按钮期间持续调亮灯光。这需要一个同时报告 **Long press start** 和 **Long press end** 的按钮。

- **Trigger**：Button held
  - **Target**：客厅遥控器亮度上调按钮
  - **Interval**：500 毫秒
- **Action**：打开灯
  - **Target**：客厅灯
  - **Brightness step**：10%

{% details "YAML example for brightening a light while a button is held" %}

{% example %}
automation: |
    alias: "Brighten the living room light while the remote button is held"
    triggers:
      - trigger: button.held
        target:
          entity_id: event.living_room_remote_brightness_up
        options:
          interval:
            milliseconds: 500
    actions:
      - action: light.turn_on
        target:
          entity_id: light.living_room
        data:
          brightness_step_pct: 10
{% endexample %}

{% enddetails %}

### 自动化：长按按钮后关闭所有灯

使用此自动化，在你长按墙壁开关按钮几秒钟后关闭一个楼层上的所有灯，这样短按就不会意外关灯。触发器在长按开始后每秒触发一次，条件只放行第三次重复。这需要一个同时报告 **Long press start** 和 **Long press end** 的按钮。

- **Trigger**：Button held
  - **Target**：走廊开关按钮
  - **Interval**：1 秒
- **Condition**：Template
  - **Value template**：{% raw %}`{{ trigger.repeat_count == 3 }}`{% endraw %}
- **Action**：关闭灯
  - **Target**：一楼

{% details "YAML example for turning off all lights after a long hold" %}

{% example %}
automation: |
    alias: "Turn off all ground floor lights after holding the hallway button"
    triggers:
      - trigger: button.held
        target:
          entity_id: event.hallway_switch_button
        options:
          interval:
            seconds: 1
    conditions:
      - "{{ trigger.repeat_count == 3 }}"
    actions:
      - action: light.turn_off
        target:
          floor_id: ground_floor
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
