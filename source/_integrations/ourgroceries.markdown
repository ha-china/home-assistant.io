---
description: 将 OurGroceries 购物清单集成到 Home Assistant 的说明。
ha_release: '2023.12'
ha_domain: ourgroceries
related:
  - docs: /integrations/todo
    title: 待办事项列表集成文档
  - docs: /integrations/#to-do-list
    title: 待办事项列表集成列表
  - docs: /dashboards/todo-list/
    title: 待办事项列表卡片
  - url: https://www.ourgroceries.com/
    title: OurGroceries
---

此 {% term integration %} 会连接到 [OurGroceries](https://www.ourgroceries.com/) 账户，并将您的购物清单集成到 Home Assistant 中。
它为每个购物清单添加一个[待办事项列表实体](/home-assistant/integrations/todo)（to-do list entity），让您可以从**待办事项列表**仪表盘中创建、更新或删除清单中的项目。

{% include integrations/config_flow.md %}
