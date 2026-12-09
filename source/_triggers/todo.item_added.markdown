---
title: "待办事项已添加"
trigger: todo.item_added
domain: todo
description: "当一个或多个待办事项被添加到列表时触发。"
related_triggers:
  - todo.item_completed
  - todo.item_removed
---

当你希望 Home Assistant 在新任务出现在列表上时立即做出反应，**待办事项已添加**触发器（trigger）就非常有用。你可以用它发送提醒、启动后续脚本，或突出显示共享列表已发生更改。

{% include triggers/ui_header.md %}

要在自动化（automation）中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 选择要监控的对象。在**按目标**下（参见[目标](#targets)），选择要监视的待办列表。如果该目标解析为一个或多个待办列表，你也可以选择区域、楼层、设备、实体（entity）或标签。
5. 从该目标显示的触发器中，选择**待办事项已添加**。
6. 选择**保存**。

### 界面中的选项

除目标之外，此触发器没有其他附加选项。

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `todo.item_added`。一个基本示例如下：

{% example %}
trigger: |
  trigger: todo.item_added
  target:
    entity_id: todo.shopping_list
{% endexample %}

每当有新项目添加到 `todo.shopping_list` 时，它都会触发。

### YAML 中的选项

除目标之外，此触发器没有其他 YAML 选项。

{% include triggers/targets.md custom_trigger_variables="true" %}

### 触发器变量

当触发器做出反应时，`trigger` 变量包含以下数据：

- `trigger.entity_id`：待办列表的实体 ID。
- `trigger.item_ids`：被添加的待办事项的唯一 ID（`uid`）列表。

此触发器不包含待办列表的先前状态或新状态。要获取项目的详细信息（例如其摘要），请使用[获取待办列表项目](/home-assistant/actions/todo.get_items/)动作（action），并通过 `uid` 匹配项目。

有关所有触发器都包含的数据，请参阅[模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#properties-of-all-triggers)。

## 良好实践

- 此触发器在 Home Assistant 将新项目添加到目标待办列表后触发。
- `unavailable` 或 `unknown` 的更改不计为项目添加。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：添加食品杂货项目时发送手机通知

如果你与他人共享一份食品杂货清单，此自动化会在列表发生更改时通知你，以便你在下次去商店前查看它。

- **触发器**：待办事项已添加
- **目标**：食品杂货清单
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "食品杂货清单通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify me when the grocery list changes"
  triggers:
    - trigger: todo.item_added
      target:
        entity_id: todo.grocery_list
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          A new item was added to the grocery list.
{% endexample %}

{% enddetails %}

### 自动化：添加旅行项目时启动打包检查脚本

如果你在 Home Assistant 中保存了一份旅行清单，此自动化可以在有人于出行前添加新项目时，启动一个检查该列表的脚本。

- **触发器**：待办事项已添加
- **目标**：旅行清单
- **动作**：打开脚本

{% details "启动打包检查脚本的 YAML 示例" %}

{% example %}
automation: |
  alias: "Review packing list when a new item is added"
  triggers:
    - trigger: todo.item_added
      target:
        entity_id: todo.travel_checklist
  actions:
    - action: script.turn_on
      target:
        entity_id: script.review_travel_checklist
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
