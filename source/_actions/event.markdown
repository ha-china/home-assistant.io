---
title: "触发手动事件"
action: event
domain: built_in
description: "触发一个自定义事件，其他自动化可以对其作出响应。"
related_actions:
  - logbook.log
---

使用此动作触发一个[事件](/home-assistant/docs/configuration/events/)。其他自动化可以通过[**收到手动事件**触发器](/home-assistant/triggers/event/)对其作出响应。这样，一个自动化或脚本就可以告诉另一个自动化或脚本发生了某件事，并传递数据。

{% include actions/ui_header.md %}

要从自动化或脚本中触发事件：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %} 并选择一个自动化。要编辑脚本，请转到 **脚本** 标签页并选择该脚本。
2. 在自动化的 **然后执行** 部分，或脚本的 **序列** 部分，选择 **添加动作**。
3. 搜索并选择 **触发手动事件**。
4. 在 **事件类型** 中，输入事件名称，例如 `event_light_state_changed`。
5. 可选：在 **事件数据** 中，以 YAML 输入要随事件发送的数据。
6. 选择 **保存**。

### UI 中的选项

{% options_ui %}
事件类型:
  description: 要触发的事件名称。
  required: true
事件数据:
  description: 要随事件发送的数据，以 YAML 中的键和值表示。值可以是模板。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，使用 `event` 指定事件类型，并可选择使用 `event_data`：

{% example %}
action: |
  event: MY_EVENT
  event_data:
    room: kitchen
{% endexample %}

`event_data` 中的值可以是模板。

### YAML 中的选项

{% options_yaml %}
event:
  description: 要触发的事件名称。
  required: true
  type: string
event_data:
  description: 要随事件发送的数据。值可以是模板。
  required: false
  type: map
{% endoptions_yaml %}

## 须知

- 要手动触发事件（例如测试会对该事件作出响应的自动化），请转到 {% my tools_events title="**Settings** > **Tools** > **Events**" %}。有关详细信息，请参阅[触发事件](/home-assistant/docs/tools/dev-tools/#firing-an-event)。
- 要向 **活动** 面板添加条目，请使用[**记录活动**](/home-assistant/actions/logbook.log/)动作。

{% include actions/more_examples.md %}

### 自动化：当开关打开时触发自定义事件

当厨房开关打开时，此自动化会触发自定义事件 `event_light_state_changed`，并将新状态作为事件数据。这些动作也可以属于某个脚本。

{% details "YAML example" %}

{% example %}
automation: |
  alias: "Fire event"
  triggers:
    - trigger: state
      entity_id: switch.kitchen
      to: "on"
  actions:
    - event: event_light_state_changed
      event_data:
        state: "on"
{% endexample %}

{% enddetails %}

### 自动化：对自定义事件作出响应

此自动化通过[**收到手动事件**触发器](/home-assistant/triggers/event/)对 `event_light_state_changed` 作出响应，并在通知中使用事件数据中的 `state`。有关可使用的数据，请参阅[可用的触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)。

{% details "YAML example" %}

{% example %}
automation: |
  alias: "Capture event"
  triggers:
    - trigger: event
      event_type: event_light_state_changed
  actions:
    - action: notify.notify
      data:
        message: "The kitchen light is turned {{ trigger.event.data.state }}."
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
