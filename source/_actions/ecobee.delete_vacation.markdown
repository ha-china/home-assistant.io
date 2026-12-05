---
title: "删除假期"
action: ecobee.delete_vacation
domain: ecobee
description: "删除所选 ecobee 温控器上的假期。"
related_actions:
  - ecobee.create_vacation
  - ecobee.resume_program
---

**ecobee: Delete vacation**（删除假期）动作会删除所选 ecobee 温控器上的假期。

当您比计划提前回家，想要取消之前创建的假期时，这个功能非常实用。

{% include actions/ui_header.md %}

要在自动化或脚本中删除假期：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **ecobee: Delete vacation**。
6. 选择 **Entity**（实体）并输入要删除的 **Vacation name**（假期名称）。
7. 选择 **Save**（保存）。

### 界面中的选项

{% options_ui %}
Entity:
  description: 要删除假期所在的 ecobee 温控器。
  required: true
Vacation name:
  description: 要删除的假期名称。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `ecobee.delete_vacation`。一个基本示例如下：

{% example %}
action: |
  action: ecobee.delete_vacation
  data:
    entity_id: climate.living_room
    vacation_name: "Skiing"
{% endexample %}

这会删除 `climate.living_room` 上名为 `Skiing` 的假期。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: 要删除假期所在的 ecobee 温控器。
  required: true
  type: string
vacation_name:
  description: 要删除的假期名称。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
