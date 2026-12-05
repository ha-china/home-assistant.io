---
title: "打开输入布尔值"
action: input_boolean.turn_on
domain: input_boolean
description: "打开一个输入布尔值。"
related_actions:
  - input_boolean.turn_off
  - input_boolean.toggle
---

使用此动作将一个或多个输入布尔值（input boolean）设置为开启。输入布尔值是一种开关型辅助元素（helper），您可以在自动化和脚本中使用它，例如用于启用或禁用某种行为。

{% include actions/ui_header.md %}

要从自动化或脚本中打开输入布尔值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您要打开的输入布尔值。
6. 在该目标显示的动作中，在 **Input boolean** 下，选择 **Turn on input boolean**。
7. 选择 **Save**。

### UI 中的选项

此动作在 UI 中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `input_boolean.turn_on`。一个基本示例如下：

{% example %}
action: |
  action: input_boolean.turn_on
  target:
    entity_id: input_boolean.guest_mode
{% endexample %}

这会打开 `input_boolean.guest_mode` 辅助元素。

{% include actions/targets.md %}

## 小贴士

- 将输入布尔值用作自动化中的开关。例如，打开它以启用通知例程，关闭它以暂停该例程。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当访客到达时启用访客模式

打开一个访客模式辅助元素，供其他自动化检查。

- **触发器**：状态改变
  - **实体**：访客手机设备追踪器
  - **到**：Home
- **动作**：Input boolean: Turn on input boolean
  - **目标**：Guest mode

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Enable guest mode when a guest arrives"
    triggers:
      - trigger: state
        entity_id: device_tracker.guest_phone
        to: "home"
    actions:
      - action: input_boolean.turn_on
        target:
          entity_id: input_boolean.guest_mode
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
