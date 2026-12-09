---
description: 在 Home Assistant 中使用待办列表的说明。
ha_domain: todo
ha_release: 2023.11
related:
  - docs: /integrations/local_todo
    title: 本地待办列表集成文档
  - docs: /dashboards/todo-list/
    title: 待办列表卡片
---

**待办列表**（To-do list）{% term integration %} 提供待办列表 {% term entities %}，允许其他集成将待办列表集成到 Home Assistant 中。待办列表显示在**待办列表**仪表盘上，用于跟踪条目及其是否已完成。

{% include integrations/building_block_integration.md %}

例如，[本地待办](/home-assistant/integrations/local_todo/) 是一个完全本地的集成，可在您的 Home Assistant 实例中创建待办列表和任务；[购物清单](/home-assistant/integrations/shopping_list) 专门用于购物，可以通过 Assist 添加条目；或者其他集成则与提供待办列表数据的在线服务协同工作。

## 查看和管理待办列表

每个待办列表在 Home Assistant 中都表示为它自己的实体，可以在待办列表仪表盘上查看和管理。您可以在 Home Assistant 实例的主侧边栏中找到待办列表仪表盘。

## 待办列表状态

待办列表实体的 {% term state %} 是列表中未完成条目的数量，例如 `3`。

此外，该实体还可以具有以下状态。每个条目显示界面标签，后跟存储的状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不可知。

## 向指定列表添加条目的蓝图

此蓝图允许您创建一个脚本，将条目添加到预先配置的待办列表中。

{% my blueprint_import badge blueprint_url="https://community.home-assistant.io/t/add-to-do-item/699193" %}

{% include integrations/triggers.md %}

{% include integrations/conditions.md %}

{% include integrations/actions.md %}

## 待办列表自动化示例

待办列表触发器和条件使您更容易对列表中的变化做出反应，或检查列表是否仍需要关注。

{% include docs/paste_yaml_tip.md %}

### 自动化：当有人添加购物条目时发送通知

如果您与家人共享购物清单，此自动化可以在有人添加新条目时立即通知您。

- **触发器**：待办条目已添加
  - **目标**：购物清单
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for a shopping list notification" %}

{% example %}
automation: |
  alias: "Notify me when a shopping item is added"
  triggers:
    - trigger: todo.item_added
      target:
        entity_id: todo.shopping_list
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          A new item was added to the shopping list.
{% endexample %}

{% enddetails %}

### 自动化：当晚间清单完成时锁上前门

如果您在 Home Assistant 中维护一份晚间清单，此自动化会在最后一项任务标记为完成后锁上前门。

- **触发器**：待办条目已完成
- **条件**：所有待办条目已完成
  - **目标**：晚间清单
- **动作**：锁定门锁

{% details "YAML example for locking up after the evening checklist is done" %}

{% example %}
automation: |
  alias: "Lock the front door when the evening checklist is done"
  triggers:
    - trigger: todo.item_completed
      target:
        entity_id: todo.evening_checklist
  conditions:
    - condition: todo.all_completed
      target:
        entity_id: todo.evening_checklist
  actions:
    - action: lock.lock
      target:
        entity_id: lock.front_door
{% endexample %}

{% enddetails %}
