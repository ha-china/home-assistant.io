---
title: "重新加载日期时间辅助元素"
action: input_datetime.reload
domain: input_datetime
description: "从 YAML 配置中重新加载日期时间辅助元素。"
related_actions:
  - input_datetime.set_datetime
---

使用此操作可以重新加载您在 YAML 中配置的日期时间辅助元素（helper），而无需重启 Home Assistant。通过用户界面创建的辅助元素不受影响。

{% include actions/ui_header.md %}

在自动化或脚本中重新加载日期时间辅助元素：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Input datetime: Reload input datetimes**。
6. 选择 **保存**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。只有拥有管理员权限的用户才能运行此操作。

### 用户界面中的选项

此操作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `input_datetime.reload`。一个基本示例如下：

{% example %}
action: |
  action: input_datetime.reload
{% endexample %}

这将从您的 YAML 配置中重新加载日期时间辅助元素。

### YAML 中的选项

此操作在 YAML 中没有其他选项。

## 了解更多

- 在 YAML 配置中修改日期时间辅助元素后，运行此操作即可使更改生效，无需重启。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
