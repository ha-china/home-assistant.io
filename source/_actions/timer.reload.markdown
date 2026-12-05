---
title: "重新加载计时器"
action: timer.reload
domain: timer
description: "从 YAML 配置中重新加载计时器。"
related_actions:
  - timer.start
  - timer.pause
  - timer.cancel
  - timer.finish
  - timer.change
---

使用此操作从 YAML 配置中重新加载您的计时器。当您修改了以 YAML 定义的计时器，并希望 Home Assistant 在不重启的情况下应用这些更改时，此操作非常方便。

只有拥有管理员权限的用户才能运行此操作。

{% include actions/ui_header.md %}

要从自动化或脚本中重新加载计时器：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 从操作列表中，搜索并选择 **Timer: Reload timers**。
6. 选择 **Save**。

### 界面中的选项

此操作没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `timer.reload`。一个基本示例如下：

{% example %}
action: |
  action: timer.reload
{% endexample %}

### YAML 中的选项

此操作没有任何选项。

## 了解更多

- **Timer: Reload timers** 操作仅适用于在 YAML 中配置的计时器。从界面创建的计时器存储在 Home Assistant 中，因此重新加载不会添加、更新或删除它们。

{% include actions/stuck.md %}

{% include actions/related.md %}
