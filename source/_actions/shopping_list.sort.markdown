---
title: "排序购物清单"
action: shopping_list.sort
domain: shopping_list
description: "按名称对购物清单中的所有条目进行排序。"
related_actions:
  - shopping_list.add_item
  - shopping_list.complete_all
---

使用此操作可以按名称对购物清单中的所有条目进行排序。一个常见的用途是让较长的清单保持整洁且可预测，这样相关条目会排在一起，购物时更容易找到。

{% include actions/ui_header.md %}

要从自动化（automation）或脚本（script）中对清单进行排序：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新的自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索并选择 **购物清单：排序购物清单**。
6. 如果要从 Z 到 A 排序而不是从 A 到 Z，请开启 **反向排序**。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Sort reverse:
  description: 以相反（降序）顺序对清单进行排序，从 Z 到 A。默认情况下，清单按从 A 到 Z 排序。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `shopping_list.sort`。一个基本示例如下：

{% example %}
action: |
  action: shopping_list.sort
{% endexample %}

### YAML 中的选项

{% options_yaml %}
reverse:
  description: 以相反（降序）顺序对清单进行排序，从 Z 到 A。默认情况下，清单按从 A 到 Z 排序。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

## 了解更多

- 排序会按名称对条目进行排序。它不会将已完成的条目与您仍需要的条目分开。

{% include actions/stuck.md %}

{% include actions/related.md %}
