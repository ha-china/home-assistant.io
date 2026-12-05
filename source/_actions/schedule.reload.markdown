---
title: "重新加载日程"
action: schedule.reload
domain: schedule
description: "从您的 YAML 配置中重新加载日程。"
related_actions:
  - schedule.get_schedule
---

使用此操作可以从您的 YAML 配置中重新加载日程，而无需重启 Home Assistant。当您在 {% term "`configuration.yaml`" %} 中编辑了日程并希望立即应用更改时，这非常方便。

只有拥有管理员权限的用户才能运行此操作。

{% include actions/ui_header.md %}

要从自动化或脚本中重新加载您的日程：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在操作列表中，搜索并选择 **Schedule: Reload schedules**。
6. 选择 **Save**。

### 界面中的选项

此操作没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `schedule.reload`。一个基本示例如下：

{% example %}
action: |
  action: schedule.reload
{% endexample %}

### YAML 中的选项

此操作没有任何选项。

## 了解更多

- 此操作仅重新加载在 YAML 中定义的日程。您在用户界面中创建的日程不受影响。

{% include actions/stuck.md %}

{% include actions/related.md %}
