---
title: "发送通知"
action: bring.send_message
domain: bring
description: "向共享 Bring! 列表的成员发送推送通知。"
related_actions:
  - bring.send_reaction
---

使用此操作向共享 Bring! 购物清单的其他成员发送推送通知。Bring! 移动应用有四种预定义的通知类型，例如让所有人知道你要去购物，或某件物品急需购买。

这在自动化中非常实用，例如当你到家时提醒家人购物已经完成。

{% note %}
要接收这些通知，你需要使用一个专用账户，如[已知限制](/home-assistant/integrations/bring/#known-limitations)中所述。
{% endnote %}

{% include actions/ui_header.md %}

要从自动化或脚本中发送通知：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择一个 Bring! 购物清单。
6. 在该目标显示的动作中，在 **Bring!** 下，选择 **发送通知**。
7. 选择要发送的 **通知类型**。当你选择 **紧急消息** 时，还需输入要包含的 **物品**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Notification type:
  description: 要发送给列表成员的推送通知类型。可选择 **我要去购物**、**我修改了列表**、**购物已完成** 或 **紧急消息**。
  required: true
Item:
  description: 要包含在紧急消息中的物品名称，例如 `Cilantro`。当通知类型为 **紧急消息** 时必填。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `bring.send_message`。一个基本示例如下：

{% example %}
action: |
  action: bring.send_message
  target:
    entity_id: todo.bring_shopping_list
  data:
    message: going_shopping
{% endexample %}

这会向所选列表的成员发送一条 `going_shopping` 通知。

### YAML 中的选项

{% options_yaml %}
message:
  description: >
    要发送给列表成员的推送通知类型。可选值为
    `going_shopping`、`changed_list`、`shopping_done` 或 `urgent_message`。
  required: true
  type: string
item:
  description: >
    要包含在紧急消息中的物品名称，例如 "Cilantro"。
    当 `message` 为 `urgent_message` 时必填。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="todo" %}

## 了解更多

- 发送 `urgent_message` 时，`item` 字段为必填项。对于其他通知类型，该字段会被忽略。
- 列表成员收到的通知可能与这里显示的标签不同，这取决于接收者的语言设置、你的个人资料名称以及 Bring! 应用版本。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 发送紧急消息

当你急需某件物品时，可以发送一条包含物品名称的紧急消息。

{% details "发送紧急消息的 YAML 示例" %}

{% example %}
action: |
  action: bring.send_message
  target:
    entity_id: todo.bring_shopping_list
  data:
    message: urgent_message
    item: Cilantro
{% endexample %}

{% enddetails %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当你出门购物时通知列表成员

当你离开家庭地理位置区域（zone）时，向共享购物清单发送一条紧急消息，让其他家庭成员在你到达商店之前还有最后一次机会添加物品。

- **触发器**：离开地理区域（zone）
  - **目标**：你的名字
  - **地理区域（zone）**：Home
- **动作**：Bring!：发送通知
  - **通知类型**：`Attention! Attention! - We still urgently need: [Items]`
  - **目标**：Bring shoppinglist 待办列表
  - **物品**：`Item 1`

{% details "离家购物时通知列表成员的 YAML 示例" %}
 
{% example %}
automation: |
  alias: "Notify list when leaving home to shop"
  triggers:
    - trigger: zone.left
      target:
        entity_id: person.your_name
      options:
        zone: zone.home
  actions:
    - action: bring.send_message
      target:
        entity_id: todo.bring_shoppinglist
      data:
        message: urgent_message
        item: "Item 1"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
