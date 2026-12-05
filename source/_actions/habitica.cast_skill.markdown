---
title: "释放技能"
action: habitica.cast_skill
domain: habitica
response: optional
description: "对任务使用你的 Habitica 角色的技能或法术。"
---

使用此动作将你的 Habitica 角色的技能或法术释放到特定任务上，影响其进度或状态。只能使用你的角色职业可用的技能。

{% include actions/ui_header.md %}

要在自动化或脚本中释放技能：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Habitica: 释放技能**。
6. 选择角色的 **配置条目**、要释放的 **技能**，以及要对其释放的 **任务**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

可用技能取决于你的角色职业：

- **盗贼（Rogue）**：`pickpocket`、`backstab`
- **战士（Warrior）**：`smash`
- **法师（Mage）**：`fireball`

### 用户界面中的选项

{% options_ui %}
Config entry:
  description: 释放技能的 Habitica 角色。
  required: true
Skill:
  description: "要释放的技能或法术。只能使用你的角色职业可用的技能。"
  required: true
Task name:
  description: "按名称、任务 ID 或别名定位的任务。支持的任务类型为待办事项、习惯和每日任务。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `habitica.cast_skill`：

{% example %}
action: |
  action: habitica.cast_skill
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
    skill: fireball
    task: "Write a report"
{% endexample %}

要使用任务别名，请在 Habitica 网页客户端的 **设置** > **站点数据** 下启用 **开发者模式**。任务别名只能在 Habitica 网页客户端中编辑。

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: 释放技能的 Habitica 角色。
  required: true
  type: string
skill:
  description: >
    要释放的技能或法术。可以是 pickpocket、backstab、smash 或
    fireball 之一。只能使用你的角色职业可用的技能。
  required: true
  type: string
task:
  description: >
    按名称、任务 ID 或别名定位的任务。支持的任务类型
    为待办事项、习惯和每日任务。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
