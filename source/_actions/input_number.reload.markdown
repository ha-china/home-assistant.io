---
title: "重新加载数字输入"
action: input_number.reload
domain: input_number
description: "从 YAML 配置中重新加载数字输入辅助元素。"
related_actions:
  - input_number.set_value
  - input_number.increment
---

使用此操作可以重新加载您在 YAML 中配置的数字输入辅助元素（helper），而无需重启 Home Assistant。通过用户界面创建的辅助元素不受影响。

{% include actions/ui_header.md %}

在自动化或脚本中重新加载数字输入辅助元素：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Input number: Reload input numbers**。
6. 选择 **Save**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。只有拥有管理员权限的用户才能运行此操作。

### 用户界面中的选项

此操作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `input_number.reload`。一个基本示例如下：

{% example %}
action: |
  action: input_number.reload
{% endexample %}

这会从您的 YAML 配置中重新加载数字输入辅助元素。

### YAML 中的选项

此操作在 YAML 中没有其他选项。

## 相关信息

- 在您修改了 YAML 配置中的数字输入辅助元素后，运行此操作可以让更改在不重启的情况下生效。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
