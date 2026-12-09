---
title: "购物清单卡片"
description: "购物清单卡片允许您添加、编辑、勾选和清除购物清单中的项目。"
description: "面板视图在全屏宽度内显示单个卡片。"
related:
  - docs: /integrations/todo/
    title: 待办事项列表集成
  - docs: /integrations/local_todo/
    title: 本地待办事项集成
---

注意：购物清单卡片已不再作为可从用户界面添加的卡片提供。请改用[待办事项列表卡片](/home-assistant/dashboards/todo-list/)。

购物清单卡片允许您添加、编辑、勾选和清除购物清单中的项目。

需要先设置[购物清单集成](/home-assistant/integrations/shopping_list/)。

此卡片的所有选项都可以通过用户界面进行配置。

{% include dashboard/edit_dashboard.md %}

## YAML 配置

当您使用 YAML 模式，或者只是更喜欢在用户界面的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`shopping-list`"
  type: string
title:
  required: false
  description: 购物清单的标题。
  type: string
theme:
  required: false
  description: 使用任何已加载的主题覆盖此卡片使用的主题。有关主题的更多信息，请参阅[前端文档](/home-assistant/integrations/frontend/)。
  type: string
{% endconfiguration %}

### 示例

标题示例：

```yaml
type: shopping-list
title: shopping list
```
