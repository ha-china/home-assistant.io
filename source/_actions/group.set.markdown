---
title: "设置分组"
action: group.set
domain: group
description: "创建或更新旧式分组。"
related_actions:
  - group.remove
  - group.reload
---

使用此动作创建新的旧式分组或更新现有分组。您通过其对象 ID 来标识分组，并设置其名称、图标、成员和行为。

此动作仅适用于旧式分组。不能用于您在用户界面中创建的新式分组。

{% include actions/ui_header.md %}

要通过自动化或脚本创建或更新分组：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Group: Set group**。
6. 输入 **对象 ID** 以及您想要设置的任何其他选项。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体（entity）或标签。

### 用户界面中的选项

{% options_ui %}
Object ID:
  description: 分组的对象 ID。它用作实体 ID 的一部分，格式为 `group.object_id`。
Name:
  description: 分组的名称。
Icon:
  description: 分组的图标名称。
Entities:
  description: 分组中成员的完整列表。不能与 **添加实体** 或 **移除实体** 同时使用。
Add entities:
  description: 要添加到分组中的成员。不能与 **实体** 或 **移除实体** 同时使用。
Remove entities:
  description: 要从分组中移除的成员。不能与 **实体** 或 **添加实体** 同时使用。
All:
  description: 启用后，只有当分组的所有成员都处于开启状态时，分组才处于开启状态。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `group.set`。一个基本示例如下：

{% example %}
action: |
  action: group.set
  data:
    object_id: my_group
    name: "My group"
    entities:
      - light.living_room
      - light.kitchen
{% endexample %}

这将创建或更新包含两个灯成员的分组 `group.my_group`。

### YAML 中的选项

{% options_yaml %}
object_id:
  description: 分组的对象 ID。它用作实体 ID 的一部分，格式为 `group.object_id`。
  required: true
  type: string
name:
  description: 分组的名称。
  required: false
  type: string
icon:
  description: 分组的图标名称。
  required: false
  type: string
entities:
  description: 分组中成员的完整列表。不能与 `add_entities` 或 `remove_entities` 同时使用。
  required: false
  type: list
add_entities:
  description: 要添加到分组中的成员。不能与 `entities` 或 `remove_entities` 同时使用。
  required: false
  type: list
remove_entities:
  description: 要从分组中移除的成员。不能与 `entities` 或 `add_entities` 同时使用。
  required: false
  type: list
all:
  description: 启用后，只有当分组的所有成员都处于开启状态时，分组才处于开启状态。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

## 了解更多

- 在单次调用中只能使用 `entities`、`add_entities` 或 `remove_entities` 中的一个。它们不能组合使用。
- 使用此动作创建或更新的分组会获得一个设置为 `true` 的 `auto` 属性。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
