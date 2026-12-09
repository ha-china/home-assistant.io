---
title: "订购药品"
action: mijn_farmad_apotheek.order_medication
domain: mijn_farmad_apotheek
response: optional
description: "在一家 Farmad 药店订购一件产品。药品在取货时付款。"
since: "2026.11"
related_actions:
  - mijn_farmad_apotheek.search_medication
---

**订购药品**（Order medication）动作会在一家 Farmad 药店订购一件产品。订单在取货时付款。只有拥有管理员权限的用户才能运行此动作。

以 CNK 代码的形式提供产品，CNK 是标识产品的七位数字代码。使用[搜索药品](/home-assistant/actions/mijn_farmad_apotheek.search_medication/)动作来查找产品的 CNK 代码。已经出现在您的订单历史中的 CNK 代码无需搜索即可订购。

此动作不支持目标。您需要通过**药房**（Pharmacy）字段选择药房，而不是选择区域、设备、实体或标签。

{% caution %}
订购会在您的药店下达真实订单。如果动作报告订单无法确认，请先查看 Mijn Farmad Apotheek 应用，然后再重新调用。订单可能已经成功下达，再次调用可能会导致同一产品被订购两次。
{% endcaution %}

{% include actions/ui_header.md %}

要在自动化或脚本中订购产品：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**（When）部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**（Then do）部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Mijn Farmad Apotheek: Order medication**。
6. 在**产品**（Product）下，输入要订购产品的 CNK 代码。
7. 设置**数量**（Quantity），即要订购的包装数量。
8. 在**药房**（Pharmacy）下，输入要订购药房的 APB 号码，例如 `343602`。
9. 可选：为药剂师输入**备注**（Comment）。
10. 可选：在**响应变量**（Response variable）字段中，输入一个名称来存储订单详情，例如 `order_result`。
11. 选择**保存**。

### UI 中的选项

{% options_ui %}
Product:
  description: 要订购产品的 CNK 代码。使用搜索药品动作来查找产品的 CNK 代码。
  required: true
Quantity:
  description: 要订购的包装数量。最小值为 1。默认值为 1。
  required: false
Pharmacy:
  description: 要订购药房的 APB 号码，例如 `343602`。
  required: true
Comment:
  description: 给药剂师的备注。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `mijn_farmad_apotheek.order_medication`。一个基本示例如下：

{% example %}
action: |
  action: mijn_farmad_apotheek.order_medication
  data:
    product: "3093242"
    apb: "343602"
    comment: "I will pick the order up on Saturday."
{% endexample %}

这将在 APB 号码为 343602 的药房订购一件 CNK 代码为 3093242 的产品（默认一件包装），并附带给药剂师的备注。

### YAML 中的选项

YAML 有时会为更复杂的使用场景提供 UI 中不可用的额外选项。

{% options_yaml %}
product:
  description: >
    要订购产品的 CNK 代码。
  required: true
  type: string
quantity:
  description: >
    要订购的包装数量。最小值为 1。
  required: false
  type: integer
  default: 1
apb:
  description: >
    要订购药房的 APB 号码。
  required: true
  type: string
comment:
  description: >
    给药剂师的备注。
  required: false
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

该动作返回：

- `basket_id`：在药店的订单 ID。
- `description`：产品名称，为荷兰语。

## 须知

- 当您在药店的草稿购物篮中仍有产品或备注时，该动作会拒绝订购。如果之前的订单无法确认，请先查看订单历史，如果其状态仍不明确，请联系药房。一旦确认订单未下达，您可以在 Mijn Farmad Apotheek 应用中提交该草稿，或者清除草稿后重新运行动作。
- 每个订单只包含一件产品。要订购多件产品，请为每件产品调用一次该动作。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每月订购一件产品

此自动化按每月计划订购一件已知产品，并附带给药剂师的备注。请先创建一个日历，例如使用[本地日历](/home-assistant/integrations/local_calendar/)集成，并添加一个在每月第一天 09:00 重复的事件。

- **触发器**：日历事件开始
  - **日历**：Medication orders（`calendar.medication_orders`）
- **动作**：Mijn Farmad Apotheek: Order medication
  - **产品**：3093242
  - **数量**：2
  - **药房**：343602
  - **备注**：For monthly pickup

{% details "每月订购一件产品的 YAML 示例" %}

{% example %}
automation: |
  alias: "Order a product every month"
  description: "Orders two packages of a known product every month."
  triggers:
    - trigger: calendar.event_started
      target:
        entity_id: calendar.medication_orders
  actions:
    - action: mijn_farmad_apotheek.order_medication
      data:
        product: "3093242"
        quantity: 2
        apb: "343602"
        comment: "For monthly pickup"
{% endexample %}

{% enddetails %}

### 自动化：当库存不足时订购产品

此自动化在您在 Home Assistant 中跟踪的库存不足时订购一件已知产品。请先创建一个数字{% term helper %}，例如 `input_number.paracetamol_boxes`，并将其设置为您剩余的包装数量。每次取用一包时减少该数字。当数字达到零时，自动化会订购新的一包。一个条件可防止自动化在重启后、库存仍显示为零时再次订购。

- **触发器**：数值状态：Paracetamol boxes 低于 1
- **条件**：库存从某个数字变化而来，而不是从不可用状态变化而来
- **动作**：Mijn Farmad Apotheek: Order medication
  - **产品**：3093242
  - **药房**：343602

{% details "库存不足时订购的 YAML 示例" %}

{% example %}
automation: |
  alias: "Order a product when the supply runs low"
  description: "Orders a new package when the supply reaches zero."
  triggers:
    - trigger: numeric_state
      entity_id: input_number.paracetamol_boxes
      below: 1
  conditions:
    - >-
      {{ trigger.from_state is not none
      and is_number(trigger.from_state.state) }}
  actions:
    - action: mijn_farmad_apotheek.order_medication
      data:
        product: "3093242"
        apb: "343602"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
