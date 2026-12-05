---
description: 有关如何使用 Intent 将购物清单集成到 Home Assistant 的说明。
ha_release: '0.50'
ha_domain: shopping_list
---

**购物清单**（Shopping list）{% term integration %} 集成可让您跟踪购物清单中的条目。

您的购物清单可以从侧边栏访问，您还可以选择将 [To-do list card](/dashboards/todo-list/) 添加到仪表盘中。借助 [conversation 集成](/integrations/conversation/)，您可以使用语音命令（例如“把鸡蛋加到我的购物清单”）向购物清单添加条目。

{% include integrations/config_flow.md %}

{% include integrations/actions.md %}

## 在自动化中使用

当清单中的条目被修改时，会触发一个 `shopping_list_updated` 事件，并附带以下数据负载。这可用于触发自动化，例如当有人向购物清单添加条目时发送推送通知，点击通知即可打开该清单。

| 数据负载属性 | 描述                                                                                                                                            |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `action`               | 对该条目执行的操作。可能的取值见下文。 |
| `item`                 | 一个字典，包含被更新条目的详细信息。                                                                                          |
| `item.id`              | 该条目的唯一 ID                                                                                                                              |
| `item.name`            | 条目所附带的文本，例如 `Milk`                                                                                                      |
| `item.complete`        | 一个布尔值，表示该条目是否已被标记为完成。                                                                                      |

`action` 的可能取值如下。

- `add`：正在添加新条目。
- `update`：正在更新某个条目（除非使用 `shopping_list_complete_item` 动作，或某个整清单操作）。
- `complete`：正在完成某个条目（仅通过 `shopping_list.complete_item` 动作）。
- `remove`：正在移除某个条目。

```yaml
alias: "Notify on new shopping list item"
triggers:
  - trigger: event
    event_type: shopping_list_updated
    event_data:
      action: "add"
actions:
  - action: notify.notify
    data:
      message: "{{ trigger.event.data.item.name }} has been added to the shopping list"
      data:
        clickAction: "/shopping-list"
        url: "/shopping-list"
```

当 `shopping_list_updated` 事件由以下任一动作触发时，您也可以触发自动化：

- `clear`：一个已完成的条目被从清单中清除。
- `sorted`：清单中的条目已按名称排序。
- `reorder`：某个条目在清单中已被重新排序。
- `update_list`：所有条目均已更新，例如通过 `shopping_list.complete_all` 或 `shopping_list.incomplete_all` 动作。

在这些情况下，该事件不会返回清单条目。
