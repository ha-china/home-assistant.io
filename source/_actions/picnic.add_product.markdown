---
title: "将商品加入购物车"
action: picnic.add_product
domain: picnic
description: "通过商品 ID、商品名称或 GTIN 条形码将商品添加到您的 Picnic 购物车。"
---

使用此动作将商品添加到您的 Picnic 购物车。您可以通过商品 ID、商品名称或 <abbr title="Global Trade Item Number">GTIN</abbr> 条形码添加商品。当您按名称添加商品时，Picnic 会进行搜索并将第一个结果添加到您的购物车。

这对于自动化非常方便，例如按计划为购物车补充牛奶或咖啡等常备品，以便下次下单时准备就绪。

{% include actions/ui_header.md %}

要从自动化或脚本中将商品添加到购物车：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Picnic: Add a product to the cart**。
6. 选择要将商品添加到的 **Picnic service**，然后提供 **Product ID**、**Product name** 或 **GTIN (EAN)**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Picnic service:
  description: 要将商品添加到的 Picnic 服务。
  required: true
Product ID:
  description: Picnic 商品的商品 ID。
  required: false
Product name:
  description: 要搜索的商品名称。第一个搜索结果将被添加到购物车。
  required: false
GTIN (EAN):
  description: 商品条形码。Picnic 必须能够识别该编码。
  required: false
Amount:
  description: 要添加的所选商品数量。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `picnic.add_product`。一个基本示例如下：

{% example %}
action: |
  action: picnic.add_product
  data:
    config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
    product_name: "Picnic cola zero"
{% endexample %}

这将搜索 "Picnic cola zero" 并将第一个结果添加到您的购物车。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要将商品添加到的 Picnic 服务的配置条目 ID。
  required: true
  type: string
product_id:
  description: >
    Picnic 商品的商品 ID。
  required: false
  type: string
product_name:
  description: >
    要搜索的商品名称。第一个搜索结果将被添加到
    购物车。
  required: false
  type: string
gtin:
  description: 商品条形码。Picnic 必须能够识别该编码。
  required: false
  type: string
amount:
  description: >
    要添加的所选商品数量。
  required: false
  type: integer
  default: 1
{% endoptions_yaml %}

## 了解更多

- 请仅提供 `product_id`、`product_name` 或 `gtin` 中的一个。这些字段互斥。
- GTIN 必须包含 8、12、13 或 14 位数字，并且具有有效的校验位。
- 在 YAML 中，请将 GTIN 用引号括起来以保留前导零，例如 `gtin: "01234565"`。
- 有效的 GTIN 只有在 Picnic 能够将其匹配到商品时才起作用。
- 当您按名称添加商品时，第一个搜索结果将被添加到您的购物车。
- 当找不到匹配的商品，或未提供商品 ID、商品名称或 GTIN 时，此动作将失败。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每周一将咖啡加入购物车

在每周开始时将一袋咖啡添加到您的 Picnic 购物车，以便为下一次下单做好准备。

- **触发器**：时间
  - **时间**：`09:00`
- **条件**：时间
  - **星期几**：星期一
- **动作**：Picnic: Add a product to the cart

{% details "YAML example for adding coffee every Monday" %}

{% example %}
automation: |
  alias: "Add coffee to the Picnic cart"
  triggers:
    - trigger: time
      at: "09:00:00"
  conditions:
    - condition: time
      weekday:
        - mon
  actions:
    - action: picnic.add_product
      data:
        config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
        product_name: "Coffee beans"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
