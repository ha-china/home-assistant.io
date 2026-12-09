---
title: "恢复程序"
action: ecobee.resume_program
domain: ecobee
description: "恢复 ecobee 温控器上已编程的时间表。"
related_actions:
  - ecobee.create_vacation
  - ecobee.delete_vacation
---

**ecobee: Resume program**（恢复程序）动作会恢复 ecobee 温控器上预设的已编程时间表。这会取消任何手动温度设置或选定的预设。

这在设置临时温度的自动化结束时非常有用，这样温控器之后会回到其正常的时间表。要取消度假模式，请改用 [Delete vacation](/home-assistant/actions/ecobee.delete_vacation/)（删除度假）动作。

{% include actions/ui_header.md %}

要从自动化或脚本中恢复程序：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **ecobee: Resume program**。
6. 可选：选择要恢复的 **Entity**（实体），并打开 **Resume all**。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Entity:
  description: 要恢复的 ecobee 温控器（一个或多个）。省略则恢复所有 ecobee 温控器。
  required: false
Resume all:
  description: 开启时，恢复所有事件并返回到已计划的时间表。关闭时，仅取消最新的活动事件，这种情况很少需要。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `ecobee.resume_program`。一个基本示例如下：

{% example %}
action: |
  action: ecobee.resume_program
  data:
    entity_id: climate.living_room
    resume_all: true
{% endexample %}

这会恢复 `climate.living_room` 上已计划的时间表。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: >
    要恢复的 ecobee 温控器，或温控器列表。省略则恢复
    所有 ecobee 温控器。
  required: false
  type: string
resume_all:
  description: >
    开启时，恢复所有事件并返回到已计划的时间表。关闭时，
    仅取消最新的活动事件，这种情况很少需要。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
