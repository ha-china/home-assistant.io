---
title: "更新每日任务"
action: habitica.update_daily
domain: habitica
response: optional
description: "为你的 Habitica 角色更新现有的每日任务。"
---

使用此动作可为选定的 Habitica 角色更新特定的每日任务。

{% include actions/ui_header.md %}

要从自动化或脚本中更新每日任务：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在其它对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **Habitica：更新每日任务**。
6. 选择角色的 **配置条目** 以及要更新的每日任务的 **任务名称**。然后设置你想要更改的值。
7. 选择 **保存**。

此动作不支持目标。在界面中，不会提示你选择区域、设备、实体或标签。

## 界面中的选项

{% options_ui %}
选择角色：
  description: 拥有该每日任务的 Habitica 角色。
  required: true
任务名称：
  description: 要更新的每日任务，可通过名称、任务 ID 或别名指定。
  required: true
重命名：
  description: 该每日任务的新标题。
  required: false
备注：
  description: 该每日任务的新备注。
  required: false
添加清单项：
  description: 要添加到每日任务清单的项目。
  required: false
删除项：
  description: 从每日任务的清单中移除项目。
  required: false
完成项：
  description: 将每日任务清单中的项目标记为已完成。
  required: false
取消完成项：
  description: 撤销每日任务清单中项目的完成状态。
  required: false
折叠/展开清单：
  description: "清单是显示为折叠还是展开。"
  required: false
难度：
  description: "更新每日任务的难度。可为 trivial、easy、medium 或 hard 之一。"
  required: false
开始日期：
  description: 每日任务生效的日期，以及它重复的日期。
  required: false
重复间隔：
  description: "每日任务的重复间隔。可为 daily、weekly、monthly 或 yearly 之一。"
  required: false
每 X 次重复：
  description: "根据所选的频率，每日任务每隔多少个间隔重复一次。值为 0 会使每日任务处于非活动状态（灰色每日任务）。"
  required: false
每周重复日：
  description: 每日任务在一周中重复的日期。当频率为每周时适用。
  required: false
每月重复日：
  description: "根据开始日期，每月每日任务是在同一日历日（`day_of_month`）还是同一月的同一星期几（`day_of_week`）重复。当频率为每月时适用。"
  required: false
添加提醒：
  description: 为每日任务添加提醒。
  required: false
移除提醒：
  description: 从每日任务中移除特定提醒。
  required: false
清除所有提醒：
  description: 从每日任务中移除所有提醒。
  required: false
添加标签：
  description: 为每日任务添加标签。如果标签尚不存在，则会创建它。
  required: false
移除标签：
  description: 从每日任务中移除标签。
  required: false
调整连续记录：
  description: 调整或重置每日任务的连续记录计数器。
  required: false
任务别名：
  description: "用于代替名称或任务 ID 的别名。仅支持短划线、下划线和字母数字字符。该别名在你所有任务中必须唯一。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `habitica.update_daily`：

{% example %}
action: |
  action: habitica.update_daily
  data:
    config_entry: 6b4be47a1fa7c3764f14cf756dc9899d
    task: "Brush teeth"
    priority: medium
{% endexample %}

## YAML 中的选项

{% options_yaml %}
config_entry:
  description: 拥有该每日任务的 Habitica 角色。
  required: true
  type: string
task:
  description: >
    要更新的每日任务，可通过名称、任务 ID 或别名指定。
  required: true
  type: string
rename:
  description: 该每日任务的新标题。
  required: false
  type: string
notes:
  description: 该每日任务的新备注。
  required: false
  type: string
add_checklist_item:
  description: 要添加到每日任务清单的项目。
  required: false
  type: [string, list]
remove_checklist_item:
  description: 从每日任务的清单中移除项目。
  required: false
  type: [string, list]
score_checklist_item:
  description: 将每日任务清单中的项目标记为已完成。
  required: false
  type: [string, list]
unscore_checklist_item:
  description: 撤销每日任务清单中项目的完成状态。
  required: false
  type: [string, list]
collapse_checklist:
  description: >
    清单是显示为折叠还是展开。
  required: false
  type: string
priority:
  description: >
    更新每日任务的难度。可为 trivial、easy、medium 或 hard 之一。
  required: false
  type: string
start_date:
  description: >
    每日任务生效的日期，以及它重复的日期。
  required: false
  type: string
frequency:
  description: >
    每日任务的重复间隔。可为 daily、weekly、monthly 或 yearly 之一。
  required: false
  type: string
every_x:
  description: >
    根据所选的频率，每日任务每隔多少个间隔重复一次。值为 0 会使每日任务
    处于非活动状态（灰色每日任务）。
  required: false
  type: integer
repeat:
  description: >
    每日任务在一周中重复的日期。当频率为每周时适用。
  required: false
  type: list
repeat_monthly:
  description: >
    根据开始日期，每月每日任务是在同一日历日（day_of_month）还是同一月的
    同一星期几（day_of_week）重复。当频率为每月时适用。
  required: false
  type: string
reminder:
  description: 为每日任务添加提醒。
  required: false
  type: [string, list]
remove_reminder:
  description: 从每日任务中移除特定提醒。
  required: false
  type: [string, list]
clear_reminder:
  description: 从每日任务中移除所有提醒。
  required: false
  type: boolean
  default: false
tag:
  description: >
    为每日任务添加标签。如果标签尚不存在，则会创建它。
  required: false
  type: [string, list]
remove_tag:
  description: 从每日任务中移除标签。
  required: false
  type: [string, list]
streak:
  description: 调整或重置每日任务的连续记录计数器。
  required: false
  type: integer
alias:
  description: >
    用于代替名称或任务 ID 的别名。仅支持短划线、下划线和字母数字字符。
    该别名在你所有任务中必须唯一。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
