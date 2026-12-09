---
title: "切换自动化"
action: automation.toggle
domain: automation
description: "启用或禁用自动化。"
related_actions:
  - automation.turn_on
  - automation.turn_off
---

使用此动作在启用和禁用之间切换自动化。如果自动化处于关闭状态，则将其打开。如果处于打开状态，则将其关闭，并且它当前正在运行的内容会被停止。

{% include actions/ui_header.md %}

要从自动化或脚本中切换自动化：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要切换的自动化。
6. 在为该目标显示的动作中，选择 **Toggle automation**。
7. 选择 **Save**。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `automation.toggle`。一个基本示例如下：

{% example %}
action: |
  action: automation.toggle
  target:
    entity_id: automation.motion_lights
{% endexample %}

如果 `automation.motion_lights` 原本处于关闭状态，此操作会将其启用；如果原本处于打开状态，则将其禁用。

{% include actions/targets.md %}

## 良好实践

- 当您希望使用单一控件（例如按钮或切换辅助元素）来打开和关闭自动化时，请使用此动作。
- 与[关闭自动化](/home-assistant/actions/automation.turn_off/)不同，此动作总是会停止正在运行的动作，没有让它们运行完毕的选项。
- 如果您需要特定的结果，请改用[打开自动化](/home-assistant/actions/automation.turn_on/)或[关闭自动化](/home-assistant/actions/automation.turn_off/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：使用一个按钮启用和禁用感应灯

让单个墙壁按钮来打开和关闭感应灯自动化。

- **触发器**：接收到事件
  - **目标**：客厅按钮
  - **事件类型**：单击
- **动作**：Automation: Toggle automation
  - **目标**：感应灯

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Toggle the motion lights automation with the living room button"
    triggers:
      - trigger: event.received
        target:
          entity_id: event.living_room_button
        options:
          event_type:
            - single_press
    actions:
      - action: automation.toggle
        target:
          entity_id: automation.motion_lights
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
