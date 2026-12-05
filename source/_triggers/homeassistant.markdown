---
title: "Home Assistant"
trigger: homeassistant
domain: homeassistant
description: "在 Home Assistant 启动或关闭时触发。"
related_triggers:
  - event
  - time
  - homeassistant.updated
---

当你希望自动化（automation）在 Home Assistant 启动或开始关闭时运行，**Home Assistant** 触发器（trigger）就非常有用。可以用它在重启后恢复部分设置、发送状态消息，或在维护前保存状态。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择要添加的触发器类型。
5. 选择 **Home Assistant**。
6. 在 **Event:** 下，选择 **Start** 或 **Shutdown**。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Event:
  description: 选择自动化应在 Home Assistant 启动时还是关闭时运行。
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，使用 `trigger: homeassistant` 并配合 `event: start` 或 `event: shutdown`。一个基本示例如下：

{% example %}
trigger: |
  trigger: homeassistant
  event: start
{% endexample %}

这会在 Home Assistant 启动时运行。

### YAML 中的选项

{% options_yaml %}
trigger:
  description: 触发器类型。对于此触发器，使用 `homeassistant`。
  required: true
  type: string
event:
  description: 要监听的 Home Assistant 生命周期事件。使用 `start` 或 `shutdown`。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 使用 `start` 在 Home Assistant 完成启动后运行自动化。
- 使用 `shutdown` 在 Home Assistant 停止前运行自动化。关闭自动化有 20 秒的运行时间。
- 此触发器不使用目标（target），因为它作用于 Home Assistant 实例本身。

{% include triggers/try_it.md %}

对于此触发器，没有可更改的目标实体（entity）。要测试它，请从 {% my restart title="**Settings** > **System** > **Restart**" %} 重启 Home Assistant。

{% include triggers/more_examples.md %}

### 自动化：在 Home Assistant 启动时发送通知

如果你为了更新或维护而重启 Home Assistant，此自动化可以在它重新就绪时通知你。

- **触发器**：Home Assistant
  - **事件**：Start
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "YAML example for notifying when Home Assistant starts" %}

{% example %}
automation: |
  alias: "Notify when Home Assistant starts"
  triggers:
    - trigger: homeassistant
      event: start
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Home Assistant has started."
{% endexample %}

{% enddetails %}

### 自动化：在 Home Assistant 关闭前保存持久化状态

如果你即将重启或停止 Home Assistant，此自动化会让 Home Assistant 立即保存持久化状态。

- **触发器**：Home Assistant
  - **事件**：Shutdown
- **动作**：保存持久化状态

{% details "YAML example for saving persistent states before shutdown" %}

{% example %}
automation: |
  alias: "Save persistent states before shutdown"
  triggers:
    - trigger: homeassistant
      event: shutdown
  actions:
    - action: homeassistant.save_persistent_states
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
