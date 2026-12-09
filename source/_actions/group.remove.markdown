---
title: "移除分组"
action: group.remove
domain: group
description: "移除一个旧式分组。"
related_actions:
  - group.set
  - group.reload
---

使用此动作可移除通过 [设置分组](/home-assistant/actions/group.set/) 动作创建的旧式分组。你需要通过其对象 ID 来指定该分组。

此动作仅适用于旧式分组。它不能用于你在界面中创建的新式分组。

{% include actions/ui_header.md %}

要从自动化或脚本中移除分组：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。它们在其他对象调用它们时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **分组：移除分组**。
6. 输入你要移除的分组的 **对象 ID**。
7. 选择 **保存**。

此动作不支持目标。在界面中，系统不会提示你选择区域、设备、实体或标签。

### 界面中的选项

{% options_ui %}
Object ID:
  description: 要移除的分组的对象 ID。它会作为实体 ID 的一部分使用，格式为 `group.object_id`。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `group.remove`。一个基本示例如下所示：

{% example %}
action: |
  action: group.remove
  data:
    object_id: my_group
{% endexample %}

这会移除分组 `group.my_group`。

### YAML 中的选项

{% options_yaml %}
object_id:
  description: 要移除的分组的对象 ID。它会作为实体 ID 的一部分使用，格式为 `group.object_id`。
  required: true
  type: string
{% endoptions_yaml %}

## 须知

- 此动作仅移除通过 [设置分组](/home-assistant/actions/group.set/) 动作创建的分组。它不会移除你在 YAML 配置中定义的分组。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
