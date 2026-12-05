---
title: "重新加载输入按钮"
action: input_button.reload
domain: input_button
description: "从 YAML 配置中重新加载输入按钮辅助元素。"
related_actions:
  - input_button.press
---

使用此操作可以重新加载你在 YAML 中配置的输入按钮辅助元素（helper），而无需重启 Home Assistant。通过用户界面创建的辅助元素不受影响。

{% include actions/ui_header.md %}

在自动化或脚本中重新加载输入按钮辅助元素：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Input button: Reload input buttons**。
6. 选择 **Save**。

此操作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

此操作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `input_button.reload`。一个基本示例如下：

{% example %}
action: |
  action: input_button.reload
{% endexample %}

这会从你的 YAML 配置中重新加载输入按钮辅助元素。

### YAML 中的选项

此操作在 YAML 中没有其他选项。

## 了解更多

- 在 YAML 配置中修改输入按钮辅助元素后，运行此操作即可让更改生效，无需重启。
- 只有管理员才能运行此操作。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
