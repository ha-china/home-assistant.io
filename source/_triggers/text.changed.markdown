---
title: "文本已更改"
trigger: text.changed
domain: text
description: "当一个或多个文本实体的值发生变化时触发。"
---

当文本 {% term entity %}（实体）的值发生变化时，**文本已更改**触发器就会触发。它既适用于由您的设备和集成公开的[文本](/home-assistant/integrations/text/)实体，也适用于[文本辅助元素](/home-assistant/integrations/input_text/)。当有人输入新的购物清单备注、设备报告新的状态字符串，或自动化更新存储的值时，可以使用它来做出响应。

{% include triggers/ui_header.md %}

要在自动化中使用**文本已更改**：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择您要监控的对象。在 **By target** 下（参见[目标](#targets)），选择您要监控的文本实体或文本辅助元素。您也可以选择区域、楼层、设备或标签。
5. 从该目标显示的触发器中，选择 **Text changed**。
6. 选择 **Save**。

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `text.changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: text.changed
  target:
    entity_id: input_text.shopping_note
{% endexample %}

只要 `input_text.shopping_note` 的值发生变化，就会触发。

{% include triggers/targets.md entity_type="text entity or text helper" example="text.welcome_message" %}

## 背景知识

- 当文本实体变为 `unknown` 或 `unavailable`，或从这些状态恢复但没有实际值变化时，触发器不会触发。
- 要在继续之前检查文本实体是否持有特定值，请使用[文本等于](/home-assistant/conditions/text.is_equal_to/)条件。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：播报新的购物备注

每当您更新购物备注辅助元素时，将新值发送到您的手机，以免忘记刚输入的内容。

- **触发器**：文本已更改
  - **目标**：购物备注
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：新的备注值

{% details "YAML example for announcing a new shopping note" %}

{% example %}
automation: |
  alias: "Announce new shopping note"
  triggers:
    - trigger: text.changed
      target:
        entity_id: input_text.shopping_note
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Shopping note updated: {{ states('input_text.shopping_note') }}"
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
