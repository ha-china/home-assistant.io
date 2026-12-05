---
description: 设置 Ridwell 的说明
ha_release: 2021.12
ha_domain: ridwell
---

**Ridwell** {% term integration %} 集成允许用户跟踪在 [Ridwell](https://www.ridwell.com) 上安排的垃圾回收取件。

{% include integrations/config_flow.md %}

{% include integrations/option_flow.md %}

### 事件摘要详情

日历事件摘要可以自定义，以显示有关某次取件的不同详情。

以下选项可用于自定义文本。每个选项还会在下面的单独章节中详细介绍。

{% configuration_basic %}
取件状态：
    description: 当天发生的单次取件的当前状态 _（默认选项）_
轮换类别：
    description: 为该次取件选择的轮换类别的名称
无详情：
    description: 事件标题后不会显示任何文本
{% endconfiguration_basic %}

#### 取件状态

单次取件的常见状态包括：
- `initialized`：可供客户选择加入取件
- `scheduled`：已选择加入；Ridwell 会在当天将您纳入其路线
- `notified`：Ridwell 已尝试联系尚未选择加入即将进行的取件的客户
- `skipped`：之前已安排但后来被取消安排（已取消）

#### 轮换类别

一旦取件成功安排，轮换类别将会显示。

如果取件没有 `scheduled` 状态，日历事件将显示[取件状态](#pickup-status)下描述的**取件状态**值，直到该取件具有 `scheduled` 状态。

#### 无详情

日历标题将仅显示 "Ridwell Pickup"，但各种取件类型的完整详情仍会包含在事件的描述中。

{% note %}
更改此选项后，Ridwell 集成将会重新加载。

您可能会注意到 Ridwell 日历短暂消失，然后以新格式的日历事件重新出现。
{% endnote %}

## 日历

日历传感器包含一个 `calendar` 状态属性，其中包含：

- Ridwell 日历的名称。
- 事件是否为全天事件（布尔值）。
- 日历事件的开始时间。从午夜开始。
- 事件的结束时间。到午夜结束。
- 事件的位置。
- 所取物品的描述。
- 日历事件的友好名称。

例如：

```yaml
message: Ridwell Pickup (scheduled)
all_day: true
start_time: 2024-07-26 00:00:00
end_time: 2024-07-27 00:00:00
location: 
description: Pickup types: Light Bulbs (quantity: 1), Hand Tools (quantity: 1), Batteries (quantity: 1), Threads (quantity: 1), Plastic Film (quantity: 1)
friendly_name: Ridwell
```

## 取件类型

取件传感器包含一个 `pickup_types` 状态属性，其中包含：

- 此特定事件中要取走的物品
- 每件物品的类别
- 每件物品的数量

例如：

```json
{
  "Latex Paint": {
    "category": "add_on",
    "quantity": 7
  },
  "Beyond the Bin": {
    "category": "add_on",
    "quantity": 2
  },
  "Fluorescent Light Tubes": {
    "category": "add_on",
    "quantity": 1
  },
  "Winter Coats and Jackets": {
    "category": "rotating",
    "quantity": 1
  },
  "Light Bulbs": {
    "category": "standard",
    "quantity": 1
  },
  "Batteries": {
    "category": "standard",
    "quantity": 1
  },
  "Threads": {
    "category": "standard",
    "quantity": 1
  },
  "Plastic Film": {
    "category": "standard",
    "quantity": 1
  }
}
```

## 故障排除

{% tip %}
Ridwell 集成大约每小时检查一次来自您的 Ridwell 账户的更新信息。

**对取件的更改可能需要长达 60 分钟才会显示在 Home Assistant 中。**
{% endtip %}

如果 Home Assistant 中的取件信息与您 Ridwell 账户的最近更改不匹配，您可以通过重新加载 Ridwell 集成来手动触发对新详情的检查。在集成概览页面上，从您想要刷新的特定账户实例的选项菜单中选择**重新加载**。

## 移除集成

此集成遵循标准的集成移除步骤。

{% note %}
从 Home Assistant 中移除此集成不会终止或影响您的付费订阅。
{% endnote %}

由此集成安排或修改的任何取件在移除集成后仍会保留，并且可以继续使用 Ridwell 网站或应用程序进行管理。

{% include integrations/remove_device_service.md %}
