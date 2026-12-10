---
type: card
title: "待办事项卡片"
sidebar_label: To-do list
description: "待办事项卡片允许您添加、编辑、勾选和清除待办事项列表中的项目。"
related:
  - docs: /dashboards/dashboards/
    title: Managing dashboards
  - docs: /integrations/frontend/
    title: Themes
  - docs: /dashboards/cards/
    title: Dashboard cards
  - docs: /integrations/todo
    title: To-do list integration documentation
  - docs: /integrations/#to-do-list
    title: List of to-do list integrations
  - docs: /integrations/local_todo/
    title: Local to-do integration
---
待办事项列表卡片允许您添加、编辑、勾选完成和清除待办事项列表中的条目。

<p class='img'>
<img src='/home-assistant/images/dashboards/todo-list_card_shopping-list.png' alt='Screenshot of the to-do list card'>
待办事项列表卡片的截图。
</p>

## 将待办事项列表卡片添加到仪表盘

1. [使用 **添加卡片** 按钮添加卡片](/home-assistant/dashboards/cards/#adding-cards-to-your-dashboard)。
   - 在 **按卡片** 对话框中，选择 **待办事项列表** 卡片。
2. 在 **实体** 下拉菜单中，选择您的列表类型。
   - 如果您是第一次使用待办事项列表，菜单中只有 **购物清单**。
   - 这来自 [购物清单集成](/home-assistant/integrations/shopping_list/)，它默认已安装。
   - 这与 **待办事项列表** 仪表盘（可通过侧边栏访问）上的 **购物清单** 相同。
   ![待办卡片，列表实体](/home-assistant/images/dashboards/cards-todo.png)。
3. 待办事项列表卡片可以显示来自不同 [待办事项列表](/home-assistant/integrations/#to-do-list) 集成的列表，例如 **Bring!** 或 **Todoist**。
   - 如果您看不到所需的待办事项列表实体，需要先添加其集成。
   - 添加待办事项列表集成后，这些列表也会显示在待办事项列表仪表盘上。

## YAML 配置

此卡片的所有选项均可通过用户界面配置。

当您使用 YAML 模式，或只是更喜欢在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`todo-list`"
  type: string
entity:
  required: true
  description: 要显示的待办实体
  type: string
title:
  required: false
  description: 待办事项列表的标题。
  type: string
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片使用的主题。有关主题的更多信息，请参阅 [前端文档](/home-assistant/integrations/frontend/)。
  type: string
hide_completed:
  required: false
  description: 在卡片中隐藏已完成条目部分。
  type: boolean
  default: "false"
hide_create:
  required: false
  description: 隐藏卡片顶部用于创建新任务的文本框。
  type: boolean
  default: "false"
hide_section_headers:
  required: false
  description: 隐藏带有溢出菜单的"活动"和"已完成"部分。
  type: boolean
  default: "false"
display_order:
  required: false
  description: "可选地对要显示的待办事项列表中的条目进行排序。选项包括：`none`：按原始顺序显示列表。`alpha_asc`：按字母顺序对列表排序。`alpha_desc`：按反向字母顺序对列表排序。`duedate_asc`：按截止日期对列表排序（最早的在前）。`duedate_desc`：按反向截止日期对列表排序（最早的在后）。"
  type: string
  default: "none"
item_tap_action:
  required: false
  description: "定义单击条目主体时的行为。选项包括：`edit`（打开编辑对话框），`toggle`（将条目标记为已完成或取消标记，并隐藏编辑对话框）。"
  type: string
  default: "edit"
due_date_period:
  required: false
  description: 根据任务的截止日期筛选任务。[见下文](#options-for-due-date-period)。
  type: map
{% endconfiguration %}

## 截止日期周期的选项

可以使用日历对象配置截止日期筛选：

### 日历

使用固定周期，并设置相对于当前周期的偏移量。

{% configuration %}
period:
  required: true
  description: 要使用的周期。`day`、`week`、`month`、`year`
  type: string
offset:
  required: false
  description: 当前周期的偏移量，因此 0 表示当前周期，1 表示下一个周期。
  type: integer
{% endconfiguration %}

示例：显示所有在当前月底前到期的任务：

```yaml
type: todo-list
entity: todo.todo_list
due_date_period:
  calendar:
    period: month
```

示例：显示所有在下周末前到期的任务：

```yaml
type: todo-list
entity: todo.todo_list
due_date_period:
  calendar:
    period: week
    offset: 1
```

示例：显示所有在未来 7 天内到期的任务：

```yaml
type: todo-list
entity: todo.todo_list
due_date_period:
  calendar:
    period: day
    offset: 6
```

## 示例

标题示例：

```yaml
type: todo-list
entity: todo.todo_list
title: Todo List
```
