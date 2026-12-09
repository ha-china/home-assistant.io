---
title: "将所有购物清单项标记为未完成"
action: shopping_list.incomplete_all
domain: shopping_list
description: "将购物清单中的所有条目标记为未完成。"
related_actions:
  - shopping_list.complete_all
  - shopping_list.incomplete_item
---

使用此动作可以一次性将购物清单上的所有条目标记为未完成。一个常见用途是重置一个循环使用的清单，例如每周购物清单，让所有条目重新变为待办状态。

{% include actions/ui_header.md %}

要在自动化或脚本中将所有条目标记为未完成：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **购物清单：将所有购物清单项标记为未完成**。
6. 选择 **保存**。

### 界面中的选项

此动作没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `shopping_list.incomplete_all`。它不接受任何选项：

{% example %}
action: |
  action: shopping_list.incomplete_all
{% endexample %}

### YAML 中的选项

此动作没有任何选项。

## 了解更多

- 这是[将所有购物清单项标记为已完成](/home-assistant/actions/shopping_list.complete_all/)的对应操作。

{% include actions/stuck.md %}

{% include actions/related.md %}
