---
title: "更新状态"
action: starline.update_state
domain: starline
description: "从 StarLine 服务器获取您的 StarLine 设备的最新状态。"
---

使用此操作从 StarLine 服务器获取您的 StarLine 设备的最新状态，而无需等待下一次计划更新。

{% include actions/ui_header.md %}

要在自动化或脚本中更新状态：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **StarLine: Update state**。
6. 选择 **Save**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

此操作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `starline.update_state`。基本示例如下：

{% example %}
action: |
  action: starline.update_state
{% endexample %}

这将获取您的 StarLine 设备的最新状态。

### YAML 中的选项

此操作在 YAML 中没有其他选项。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
