---
title: "发送表情回应"
action: bring.send_reaction
domain: bring
description: "向 Bring! 列表上的最近动态发送表情回应。"
related_actions:
  - bring.send_message
---

使用此动作向 Bring! 购物列表上的最近动态发送表情回应，例如 👍 或 ❤️。表情回应让共享列表的成员可以快速确认更新。

这在自动化中非常实用，例如在有人完成购物时自动发送点赞表情。

{% include actions/ui_header.md %}

要从自动化或脚本发送表情回应：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Bring!: Send reaction**。
6. 选择 Bring! 的 **Activities** 事件实体，以对其最近的动态作出回应。
7. 选择您要发送的 **表情回应**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Activities:
  description: 用于对其最近动态作出回应的 Bring! activities 事件实体。
  required: true
Reaction:
  description: 要发送的表情回应。可选择 👍（点赞）、🧐（单片眼镜）、🤤（流口水）或 ❤️（爱心）。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `bring.send_reaction`。基本示例如下：

{% example %}
action: |
  action: bring.send_reaction
  data:
    entity_id: event.bring_shopping_list_activities
    reaction: heart
{% endexample %}

这会向所选列表上的最近动态发送爱心回应。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: >
    用于对其最近动态作出回应的 Bring! activities 事件实体。
  required: true
  type: string
reaction:
  description: >
    要发送的表情回应。可选 `thumbs_up`、`monocle`、`drooling` 或
    `heart`。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 表情回应会发送到列表上最近的动态，即 activities 事件实体所报告的动态。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：购物列表更新时发送爱心回应

当购物列表的 activities 事件在有人添加或移除条目时触发，自动发送 ❤️ 回应以确认更新，无需打开应用。

- **触发器**：状态改变：`event.shoppinglist_activities`
- **动作**：Bring!: Send reaction
  - **表情回应**：`heart`

{% details "YAML example for reacting when shopping list is updated" %}
 
{% example %}
automation: |
  alias: "React with heart when shopping list is updated"
  triggers:
    - trigger: state
      entity_id: event.shoppinglist_activities
  actions:
    - action: bring.send_reaction
      target:
        entity_id: event.shoppinglist_activities
      data:
        reaction: heart
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
