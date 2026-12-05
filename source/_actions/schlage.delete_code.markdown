---
title: "删除 PIN 码"
action: schlage.delete_code
domain: schlage
description: "从 Schlage 门锁中删除一个 PIN 码。"
related_actions:
  - schlage.add_code
  - schlage.get_codes
---

使用此操作从 Schlage 门锁中删除一个 PIN 码，例如撤销不再需要的访客的访问权限。

{% include actions/ui_header.md %}

要在自动化或脚本中删除 PIN 码：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择 Schlage 门锁。
6. 在该目标显示的动作中，在 **Schlage** 下，选择 **Delete PIN code**。
7. 输入要删除的码的 **PIN name**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
PIN name:
  description: 要删除的 PIN 码的名称。名称匹配时不区分大小写。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `schlage.delete_code`。一个基本示例如下：

{% example %}
action: |
  action: schlage.delete_code
  target:
    entity_id: lock.front_door
  data:
    name: Example Person
{% endexample %}

### YAML 中的选项

{% options_yaml %}
name:
  description: 要删除的 PIN 码的名称。名称匹配时不区分大小写。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="lock" %}

## 需要了解

- 只有管理员才能运行此操作。自动化仍然可以运行它，但由非管理员用户启动的脚本则不能。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
