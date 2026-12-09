---
title: "按钮长按结束"
trigger: button.hold_ended
domain: button
description: "当一个或多个按钮在长按后被释放时触发。"
related_triggers:
  - button.held
  - button.pressed
  - event.received
---

当你希望自动化在长按按钮后松开时运行，可以使用此触发器。它适用于具有按钮设备类别的[事件实体（event entity）](/home-assistant/integrations/event/)，例如遥控器或墙壁开关上的按钮，前提是该按钮会同时报告长按的开始和结束。

此触发器与[按钮长按中（Button held）](/home-assistant/triggers/button.held/)触发器配合使用非常有用：按住按钮时开始某项操作，松开按钮时停止。例如，你可以让百叶窗只在你按住遥控器上的按钮时移动。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择要监控的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择要监控的按钮事件实体。你也可以选择区域、楼层、设备或标签。
5. 从该目标显示的触发器中，选择 **Button hold ended**。
6. 选择 **Save**。

### 界面中的选项

除目标之外，此触发器没有其他附加选项。

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `button.hold_ended`。一个基本示例如下：

{% example %}
trigger: |
  trigger: button.hold_ended
  target:
    entity_id: event.bedroom_switch_button
{% endexample %}

每当 `event.bedroom_switch_button` 的按钮在长按后被释放时，此触发器就会触发。

### YAML 中的选项

除目标之外，此触发器没有其他 YAML 选项。

{% include triggers/targets.md entity_type="button event entity" example="event.living_room_remote_open_button" custom_trigger_variables="true" %}

### 触发器变量

当触发器响应时，`trigger` 变量包含以下数据：

- `trigger.entity_id`：被释放的按钮事件实体的实体 ID。
- `trigger.from_state`：报告释放之前实体的状态对象。
- `trigger.to_state`：报告释放时实体的状态对象。
- `trigger.for`：始终为 `None`，因为此触发器没有时长选项。它不会告诉你按钮被按住了多久。
- `trigger.description`：`state of` 后跟实体 ID，例如 `state of event.living_room_remote_open_button`。

例如，在动作中使用 {% raw %}`{{ trigger.to_state.name }}`{% endraw %}，可以在通知中包含被释放按钮的名称。

有关所有触发器都包含的数据，请参阅[模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#properties-of-all-triggers)。

## 了解更多

- 此触发器适用于具有按钮设备类别（domain 为 `event`）的[事件实体](/home-assistant/integrations/event/)。具有其他设备类别的事件实体会被跳过，即使你直接选择了它们。按钮实体和[按钮辅助元素（input button helper）](/home-assistant/integrations/input_button/)无法报告长按，因此它们不适用于此触发器。
- 此触发器响应 **Long press end**（`long_press_end`）[事件类型](/home-assistant/integrations/event/#event-types)，即按钮在长按后被释放时报告的事件。
- 此触发器仅适用于同时支持 **Long press start** 和 **Long press end** 的按钮事件实体。只支持 **Long press end** 的按钮只会在你释放它时报告长按，而[按钮长按中（Button held）](/home-assistant/triggers/button.held/)触发器已经会对此作出响应。这样，两个触发器就不会为同一事件触发。要查看按钮支持哪些事件类型，可以为它添加一个[事件接收（Event received）](/home-assistant/triggers/event.received/)触发器，然后打开 **Event type** 列表。
- 你仍然可以选择缺少 **Long press start**、**Long press end** 或两者都缺失的按钮事件实体，但它永远不会启动自动化。它接收到的每个事件都会记录为 **Did not trigger** 跟踪。详情请参阅[测试自动化](/home-assistant/docs/automation/testing/#how-many-traces-are-kept)。
- 变为 **Unavailable** 或 **Unknown** 的状态变化不算作释放。Home Assistant 启动后的第一次释放也会计入，即使实体之前显示为 **Unknown**。如果实体从 **Unavailable** 恢复，该恢复也不算作释放。
- 要响应长按的开始，请使用[按钮长按中（Button held）](/home-assistant/triggers/button.held/)触发器。如果你在 **Button held** 上设置了间隔，当你释放按钮时，其重复会停止。要响应同一按钮的按压，请使用[按钮按下（Button pressed）](/home-assistant/triggers/button.pressed/)触发器。要响应其他事件类型（例如 **Multi-press**），请改用[事件接收（Event received）](/home-assistant/triggers/event.received/)触发器。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：释放遥控器按钮时停止百叶窗

使用此自动化，在你释放遥控器上的按钮时停止百叶窗。与使用[按钮长按中（Button held）](/home-assistant/triggers/button.held/)触发器打开百叶窗的自动化配合使用，百叶窗只会在你按住按钮时移动。

- **触发器**：Button hold ended
  - **目标**：客厅遥控器打开按钮
- **动作**：停止遮罩（cover）
  - **目标**：客厅百叶窗

{% details "释放按钮时停止百叶窗的 YAML 示例" %}

{% example %}
automation: |
    alias: "Stop the living room blinds when the remote button is released"
    triggers:
      - trigger: button.hold_ended
        target:
          entity_id: event.living_room_remote_open_button
    actions:
      - action: cover.stop_cover
        target:
          entity_id: cover.living_room_blinds
{% endexample %}

{% enddetails %}

### 自动化：释放按钮时关闭花园水阀

使用此自动化，让水只在你按住按钮时从花园水管流出，例如在给浇水壶灌水时。与使用[按钮长按中（Button held）](/home-assistant/triggers/button.held/)触发器打开阀门的自动化配合使用，一旦你释放按钮，水就会停止。为确保在 Home Assistant 未接收到释放信号时（例如按钮电池耗尽）水也会停止，请添加另一个自动化，在阀门打开几分钟后将其关闭。

- **触发器**：Button hold ended
  - **目标**：花园开关按钮
- **动作**：关闭阀门
  - **目标**：花园水管阀门

{% details "释放按钮时关闭水阀的 YAML 示例" %}

{% example %}
automation: |
    alias: "Close the garden hose valve when the button is released"
    triggers:
      - trigger: button.hold_ended
        target:
          entity_id: event.garden_switch_button
    actions:
      - action: valve.close_valve
        target:
          entity_id: valve.garden_hose
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
