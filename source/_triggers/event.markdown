---
title: "收到手动事件"
trigger: event
domain: homeassistant
description: "当 Home Assistant 事件总线上触发某个事件时触发。"
related_triggers:
  - event.received
  - homeassistant
  - state
---

**收到手动事件**触发器（trigger）会在 Home Assistant 事件总线上发出某个命名事件时触发自动化（automation）。当某个集成（integration）、脚本（script）或 API 调用触发了内部事件，而您希望匹配事件类型、事件数据或触发该事件的用户时，可以使用它。

{% note %}
此触发器监听的是 Home Assistant 内部事件总线。它与[**收到事件**](/home-assistant/triggers/event.received/)触发器不同，后者是在物理事件实体（entity）——例如门铃或遥控器按钮——检测到某种事件类型时触发。如果您想对按钮按下或门铃响铃做出反应，请改用[**收到事件**](/home-assistant/triggers/event.received/)触发器。
{% endnote %}

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要添加的触发器类型。
5. 选择**收到手动事件**。
6. 在**事件类型**中，输入您要匹配的事件名称。
7. 可选：在**事件数据**中，添加必须匹配的事件数据。
8. 可选：在**限制为以下用户触发的事件**下，选择一个用户。
9. 选择**保存**。

### 界面中的选项

{% options_ui %}
Event type:
  description: 要监听的事件名称。
Event data:
  description: 可选的事件数据，触发器触发前必须匹配。
Limit to events triggered by:
  description: 可选的用户筛选。如果设置，只有该用户触发的事件才会匹配。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，使用 `trigger: event`。一个基本示例如下：

{% example %}
trigger: |
  trigger: event
  event_type: shopping_list_updated
{% endexample %}

当 `shopping_list_updated` 事件被触发时，此配置会运行。

### YAML 中的选项

YAML 支持匹配事件数据、完整的事件上下文、多种事件类型以及受限模板。

{% options_yaml %}
trigger:
  description: 触发器类型。对于此触发器，使用 `event`。
  required: true
  type: string
event_type:
  description: 要监听的事件类型。可以使用一个事件类型或事件类型列表。
  required: true
  type: string
event_data:
  description: 可选的事件数据，必须匹配。
  required: false
  type: map
context:
  description: 可选的事件上下文，必须匹配。在界面中，只能选择用户。
  required: false
  type: map
{% endoptions_yaml %}

## 了解更多

- 此触发器监听 Home Assistant 事件总线上的事件。它不会监视实体状态（state）。
- 在 YAML 中，您可以使用一个事件类型或事件类型列表。
- 在界面中，您可以按用户限制触发器。在 YAML 中，您还可以匹配其他上下文字段。
- Home Assistant 不允许在此触发器中使用 `state_reported` 事件。
- `event_type`、`event_data` 和 `context` 中的[受限模板](/home-assistant/docs/templating/limited-templates/)仅在触发器设置时求值。

{% include triggers/try_it.md %}

对于此触发器，没有可更改的目标实体。要测试它，请从 {% my tools_events title="**设置** > **工具** > **事件**" %} 触发一个事件。

{% include triggers/more_examples.md %}

### 自动化：购物清单变化时发送通知

如果您想知道购物清单何时发生变化，此自动化会监听相关事件并向您的手机发送消息。

- **触发器**：收到手动事件
- **事件类型**：`shopping_list_updated`
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a shopping list event notification" %}

{% example %}
automation: |
  alias: "Notify me when the shopping list changes"
  triggers:
    - trigger: event
      event_type: shopping_list_updated
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The shopping list was updated."
{% endexample %}

{% enddetails %}

### 自动化：自动化重新加载后刷新实体

如果您在测试时重新加载自动化，此自动化可以在重新加载事件触发后立即刷新一个实体。

- **触发器**：收到手动事件
- **事件类型**：`automation_reloaded`
- **动作**：更新实体

{% details "YAML example for reacting to an automation reload event" %}

{% example %}
automation: |
  alias: "Refresh an entity after automations reload"
  triggers:
    - trigger: event
      event_type: automation_reloaded
  actions:
    - action: homeassistant.update_entity
      target:
        entity_id: sensor.system_status
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
