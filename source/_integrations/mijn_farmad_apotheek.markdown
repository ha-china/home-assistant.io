---
description: 在 Home Assistant 中搜索并订购您的 Farmad 连接药店的药品。
ha_release: 2026.11
ha_domain: mijn_farmad_apotheek
---

**Mijn Farmad Apotheek** {% term integration %} 集成让您可以使用您的 [Mijn Farmad Apotheek](https://procura.farmad.be/) 账户，在 Home Assistant 中搜索药店的商品目录并订购药品以供自取。Mijn Farmad Apotheek 是连接到 Farmad 的药店的在线服务，Farmad 是一个被佛兰德斯地区 1000 多家药店使用的平台。

该集成不添加任何实体。您通过它的两个按需运行的动作来使用它：搜索药店的商品目录，以及订购一件商品以供自取。

## 使用场景

- 按固定周期订购即将用完的药品，无需每次都打开应用。
- 在订购前查看商品在您药店的价格和库存。
- 当您在 Home Assistant 中跟踪的库存不足时，下新订单。

## 前提条件

- 一个 Mijn Farmad Apotheek 应用账户，注册于一家连接到 Farmad 的药店。如果您还没有账户，请在应用中或在 [Farmad 网站](https://procura.farmad.be/)上创建一个。
- 在应用中至少有一家药店与您的账户关联。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
  description: 您的 Mijn Farmad Apotheek 账户的电子邮箱地址。
Password:
  description: 您的 Mijn Farmad Apotheek 账户的密码。它仅用于登录，绝不会被存储。
One-time code:
  description: 您的身份验证器应用中当前的六位验证码。仅当您的账户需要双因素认证时才会要求输入。
{% endconfiguration_basic %}

## 支持的功能

- 搜索动作通过商品名称或 CNK 代码在药店的商品目录中查找商品，并返回最多 25 条包含价格和库存的匹配结果。
- 订购动作在一家药店为一件商品下单。订单在自取时付款。
- 两个动作中的 **Pharmacy** 字段填写药店的 APB 号码，例如 `343602`。
- 只有拥有管理员权限的用户才能运行订购动作。

{% include integrations/actions.md %}

## Mijn Farmad Apotheek 自动化示例

{% include docs/paste_yaml_tip.md %}

### 自动化：每月订购一件商品

此自动化按月度计划订购一件已知商品，并附带给药剂师的备注。请先创建一个日历，例如使用 [Local Calendar](/home-assistant/integrations/local_calendar/) 集成，然后添加一个在每月第一天 09:00 重复的事件。要查找您商品的 CNK 代码，请使用 [Search medication](/home-assistant/actions/mijn_farmad_apotheek.search_medication/) 动作。

- **触发器**：日历事件开始
  - **日历**：Medication orders (`calendar.medication_orders`)
- **动作**：Mijn Farmad Apotheek: Order medication
  - **Product**：3093242
  - **Quantity**：2
  - **Pharmacy**：343602
  - **Comment**：For monthly pickup

{% details "每月订购一件商品的 YAML 示例" %}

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

## 数据更新

该集成不会按计划获取任何数据。每个动作在您运行时都会联系 Farmad，因此搜索结果显示当前的价格和库存。

如果 Farmad 拒绝已存储的会话，动作将失败，Home Assistant 会要求您重新登录。

您的密码仅用于登录，绝不会被存储。该集成只保留您的电子邮箱地址以及 Farmad 返回的令牌，并在需要时刷新这些令牌。

## 已知限制

### 身份验证

- 该集成在每个 Home Assistant 实例中仅支持一个账户。

### 订购

- 每个订单只包含一件商品。要订购多件商品，请为每件商品调用一次订购动作。
- 订单在自取时付款。不支持在线支付。

### 语言

- 搜索结果和订单确认中的商品名称为荷兰语。

## 故障排除

{% details "无法设置该集成" %}

### 症状：设置表单显示错误消息

设置该集成时失败并显示错误消息。

#### 描述

设置表单显示以下错误之一：

- **Failed to connect**：无法连接到 Farmad。
- **Invalid authentication**：电子邮箱地址或密码错误。

#### 解决方法

对于连接错误，请检查 Home Assistant 是否可以访问互联网，然后重试。对于身份验证错误，请使用您的凭据登录 Mijn Farmad Apotheek 应用来检查它们是否正确。

{% enddetails %}

{% details "动作失败，因为药店未关联" %}

### 症状：您的账户无权访问该药店

动作失败，并显示您的账户无权访问该药店的消息。

#### 描述

**Pharmacy** 字段中的 APB 号码不属于与您账户关联的药店，例如号码中有拼写错误。

#### 解决方法

1. 检查 APB 号码，如有需要请更正。
2. 如果号码正确，请在 Mijn Farmad Apotheek 应用中关联该药店，然后再次运行动作。

{% enddetails %}

{% details "订购失败，因为草稿购物篮不为空" %}

### 症状：订购失败，因为草稿购物篮不为空

订购动作失败，并显示该药店的草稿购物篮中仍有商品或备注的消息。

#### 描述

应用为每家药店保留一个草稿购物篮。订购动作拒绝向已包含商品或备注的草稿购物篮中下单，因此它不会覆盖您在应用中开始准备的购物篮。当订单在到达药店之前失败时，该集成会移除它添加到草稿购物篮中的商品。当订单无法被确认时，商品可能会留在草稿购物篮中，因为药店可能已经接受了该订单。

#### 解决方法

1. 打开 Mijn Farmad Apotheek 应用。
2. 当草稿购物篮中包含无法确认的订单的商品时，请先查看订单历史，如果其状态仍不明确，请联系药店。
3. 一旦确认订单未成功下达，请提交草稿购物篮以完成其中的订单，或者清空购物篮并再次运行动作以下达新订单。

{% enddetails %}

{% details "订单无法被确认" %}

### 症状：订单无法被确认

订购动作失败，并显示订单无法被确认的消息。

#### 描述

订单已发送，但在连接断开之前药店未确认。订单可能仍然已经下达。

#### 解决方法

在再次运行动作之前，请先查看 Mijn Farmad Apotheek 应用中的订单历史，以免重复订购同一商品。

{% enddetails %}

{% details "动作失败，因为会话已过期" %}

### 症状：Farmad 会话已过期

动作失败，并显示 Farmad 会话已过期的消息，或者 Home Assistant 要求您重新登录 Mijn Farmad Apotheek。

#### 描述

已存储的会话不再被 Farmad 接受。

#### 解决方法

当 Home Assistant 提示您时，请重新登录。

{% enddetails %}

如果您的问题未在此处列出，请启用[调试日志记录](/home-assistant/docs/configuration/troubleshooting/#debug-logs-and-diagnostics)并检查日志：

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 选择 Mijn Farmad Apotheek。
3. 在页面右上角，打开三个点 {% icon "mdi:dots-vertical" %} 菜单，并选择 **Enable debug logging**。
4. 运行出现错误的动作，然后打开同一菜单，选择 **Disable debug logging**，并下载日志文件。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
