---
title: "Search medication"
action: mijn_farmad_apotheek.search_medication
domain: mijn_farmad_apotheek
response: required
description: "Searches the catalog of a Farmad pharmacy by product name or CNK and returns up to 25 matching products."
since: "2026.11"
related_actions:
  - mijn_farmad_apotheek.order_medication
---
**搜索药品**动作通过产品名称或 CNK 代码搜索 Farmad 药店的产品目录。它最多返回 25 个产品，包含价格和库存信息，作为[响应数据](/docs/automation/action/#use-templates-to-handle-response-data)供你在自动化或脚本的其余部分使用。例如，你可以在使用[订购药品](/actions/mijn_farmad_apotheek.order_medication/)动作下单之前，先查询产品的 CNK 代码。

此动作不支持目标。你需要通过**药房**字段选择药房，而不是选择区域、设备、实体或标签。

{% include actions/ui_header.md %}

要从自动化或脚本中搜索产品目录：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Mijn Farmad Apotheek: Search medication**。
6. 在**搜索词**下，输入要搜索的产品名称或 CNK 代码。
7. 在**药房**下，输入要搜索的药房的 APB 编号，例如 `343602`。
8. 在**响应变量**字段中，输入一个用于存储结果的名称，例如 `search_result`。此动作必须填写该字段。
9. 选择**保存**。

### UI 中的选项

{% options_ui %}
Search term:
  description: The product name or CNK code to search for.
  required: true
Pharmacy:
  description: The APB number of the pharmacy to search in, for example `343602`.
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `mijn_farmad_apotheek.search_medication`。一个基本示例如下：

{% example %}
action: |
  action: mijn_farmad_apotheek.search_medication
  data:
    query: "paracetamol 500 mg"
    apb: "343602"
  response_variable: search_result
{% endexample %}

这会在 APB 编号为 343602 的药房搜索对乙酰氨基酚，并将匹配的产品存储在 `search_result` 中。

### YAML 中的选项

YAML 有时会为更复杂的使用场景提供 UI 中不可用的额外选项。

{% options_yaml %}
query:
  description: >
    The product name or CNK code to search for.
  required: true
  type: string
apb:
  description: >
    The APB number of the pharmacy to search in.
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

此动作返回一个 `products` 列表，最多包含 25 个产品。每个产品具有以下字段：

- `cnk`：产品的 CNK 代码。
- `description`：产品名称，为荷兰语。
- `brand`：产品的品牌。
- `package_quantity`：包装内的数量，例如一盒药片中的片数，未知时为 `null`。
- `price`：药房的售价，未知时为 `null`。
- `stock`：库存数量，未知时为 `null`。
- `is_on_prescription`：该产品是否需要处方。

响应示例：

```yaml
products:
  - cnk: "3093242"
    description: "Paracetamol EG 500 mg 120 tabl."
    brand: "EG"
    package_quantity: 120
    price: 3.15
    stock: 25
    is_on_prescription: false
```

## 注意事项

- 搜索会匹配产品名称。完整的 CNK 代码会匹配其对应的产品。
- 结果中的产品名称为荷兰语。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：检查产品的价格和库存

每周，此自动化会在你的药房查询一个产品，并将第一个匹配结果的价格和库存发送到手机。当搜索没有返回产品，或价格或库存未知时，消息会说明相应情况。它使用一个日程辅助元素 {% term helper %}：请先创建一个带有每周规则的辅助元素。

- **触发器**：日程块已启动
  - **目标**：每周价格检查(`schedule.weekly_price_check`)
- **动作**：Mijn Farmad Apotheek: Search medication
  - **搜索词**：paracetamol 500 mg
  - **药房**：343602
  - **响应变量**：`search_result`
- **动作**：发送通知消息
  - **目标**：我的设备(`notify.my_device`)

{% details "YAML example for a weekly price and stock notification" %}

{% example %}
automation: |
  alias: "Check the price and stock of a product"
  description: "Sends the price and the stock of the first match to a phone."
  triggers:
    - trigger: schedule.block_started
      target:
        entity_id: schedule.weekly_price_check
  actions:
    - action: mijn_farmad_apotheek.search_medication
      data:
        query: "paracetamol 500 mg"
        apb: "343602"
      response_variable: search_result
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >-
          {% if search_result.products %}
          {% set product = search_result.products[0] %}
          {{ product.description }} costs
          {{ product.price if product.price is not none else 'an unknown price' }}.
          Stock:
          {{ product.stock if product.stock is not none else 'unknown' }}.
          {% else %}
          No product found.
          {% endif %}
{% endexample %}

{% enddetails %}

### 自动化：当产品有货时获取每日消息

每天，此自动化会通过 CNK 代码在你的药房查询一个产品。当产品有货时，它会向手机发送一条消息。只要产品持续有货，该消息就会每天重复发送。

- **触发器**：时间：09:00
- **动作**：Mijn Farmad Apotheek: Search medication
  - **搜索词**：3093242
  - **药房**：343602
  - **响应变量**：`search_result`
- **动作**：如果-则
  - **如果**：产品库存数量大于零
  - **则**：发送通知消息
    - **目标**：我的设备(`notify.my_device`)

{% details "YAML example for a daily in-stock message" %}

{% example %}
automation: |
  alias: "Get a message when a product is in stock"
  description: "Sends a message when a product is in stock."
  triggers:
    - trigger: time
      at: "09:00:00"
  actions:
    - action: mijn_farmad_apotheek.search_medication
      data:
        query: "3093242"
        apb: "343602"
      response_variable: search_result
    - if:
        - >-
          {{ search_result.products | length > 0
          and search_result.products[0].stock | default(0, true) > 0 }}
      then:
        - action: notify.send_message
          target:
            entity_id: notify.my_device
          data:
            message: >-
              {{ search_result.products[0].description }} is in stock
              at your pharmacy.
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
