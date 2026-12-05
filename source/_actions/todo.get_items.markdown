---
title: "获取待办列表项"
action: todo.get_items
domain: todo
response: required
description: "获取待办列表中的项目。"
related_actions:
  - todo.add_item
  - todo.update_item
  - todo.remove_item
---

使用此动作获取待办列表中的项目，例如将其朗读出来或在通知中发送。

{% include actions/ui_header.md %}

要从自动化或脚本中获取待办列表项：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要读取的待办列表。
6. 在该目标显示的动作中，选择 **获取待办列表项**。
7. 如果您只想获取具有特定状态的项目，请设置 **状态**。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Status:
  description: 仅返回具有所选状态的待办项目，即未完成或已完成。默认返回未完成的项目。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `todo.get_items`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: todo.get_items
  target:
    entity_id: todo.vacation_preparation
  data:
    status: needs_action
  response_variable: todo_items
{% endexample %}

这将返回 `todo.vacation_preparation` 中所有尚未完成的待办项目。

### YAML 中的选项

{% options_yaml %}
status:
  description: 仅返回具有给定状态（`needs_action` 或 `completed`）的待办项目。默认返回 `needs_action` 项目。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 响应数据

{% include actions/response.md %}

该动作会返回您所定位的每个待办列表的匹配项目。响应以待办列表为键，包含一个 `items` 列表。每个项目包含以下字段：

- `summary`：待办项目的名称。
- `uid`：项目的唯一标识符，可用于在其他动作中引用它。
- `status`：项目是 `completed`（已完成）还是仍处于 `needs_action`（待处理）状态。
- `due`：截止日期或日期时间（如果项目有）。
- `description`：项目的详细描述（如果有）。

响应的简化示例如下：

```yaml
todo.vacation_preparation:
  items:
    - summary: Water the plants
      uid: 01244b28-e604-11ee-a0a4-e45f0197c057
      status: needs_action
    - summary: Turn down the heating
      uid: ae993df4-e604-11ee-a0a4-e45f0197c057
      status: needs_action
```

## 需要了解的信息

- `status` 字段接受单个状态或状态列表。可用状态为 `needs_action` 和 `completed`。

{% include actions/stuck.md %}

{% include actions/related.md %}
