---
description: 有关如何将 Cookidoo 待办清单集成到 Home Assistant 的说明。
ha_release: 2025.1
ha_domain: cookidoo
related:
  - docs: /integrations/calendar
    title: 日历集成文档
  - docs: /integrations/todo
    title: 待办清单集成文档
  - docs: /integrations/#to-do-list
    title: 待办清单集成列表
  - docs: /dashboards/todo-list/
    title: 待办清单卡片
  - url: https://cookidoo.international/
    title: Cookidoo 官方 Thermomix 食谱平台
  - url: https://www.vorwerk.com/
    title: Vorwerk GmbH
---

**Cookidoo** {% term integration %} 可让您在 Home Assistant 中与 [Cookidoo 官方 Thermomix 食谱平台](https://cookidoo.international/)的购物清单进行交互。

{% configuration_basic %}
Email:
    description: "输入与您的 Cookidoo 关联的电子邮件地址。"
Password:
    description: "输入您的 Cookidoo 账户密码。"
Localization:
    description: "选择您的 Cookidoo 账户的语言和国家/地区，例如 English - United States。"
{% endconfiguration_basic %}

{% include integrations/config_flow.md %}

## 待办清单

此集成提供两个不可排序的待办清单：

1. **购物清单**
   - 包含食谱中的食材
   - 项目只能被 `checked`（勾选）
   - 项目不能被 `created`（创建）、`deleted`（删除）或 `renamed`（重命名）

2. **额外购买**
   - 包含用户添加的待购买项目
   - 项目可以被 `created`（创建）、`deleted`（删除）和 `updated`（更新）
   - 项目没有 `description`（描述）字段

例如，如果您添加一个意大利面食谱，像“500g 意大利面”和“2 个西红柿”这样的食材会出现在您的“购物清单”中。您可以在购物时勾选这些项目，但无法修改标签。

相比之下，在您的“额外购买”清单中，您可以自由添加像“厨房纸巾”或“洗洁精”这样的项目，并根据需要修改或移除它们。

## 按钮实体

_清空购物清单_ 按钮实体可让您同时清空购物清单和额外购买清单，与 Cookidoo 应用中的功能一致。触发后，此按钮将从两个清单中移除所有项目。

添加集成后，此按钮实体将自动出现在您的 Home Assistant 实例中。您可以在自动化中使用它，或使用按钮卡片将其添加到仪表盘。

## 日历

此集成提供膳食计划日历实体。每个事件都是全天事件，其摘要对应于当天计划的膳食。

## 传感器实体

### 诊断

1. **订阅**
   - 状态：`premium`、`trial` 或 `free`
   - 描述：指示当前的订阅类型
     - `premium`：可完全访问食谱的年度订阅
     - `trial`：限时高级访问（在创建账户或关联新设备期间可用）
     - `free`：食谱访问受限，但可使用完整的购物清单功能

2. **订阅到期日期**
   - 状态：ISO 8601 时间戳或 `unknown`
   - 描述：显示当前订阅何时到期
     - 对于 `premium` 和 `trial` 订阅：到期日期的时间戳
     - 对于 `free` 订阅：返回 `unknown` 状态

添加集成后，这些传感器实体将自动出现在您的 Home Assistant 实例中。

{% details "示例状态属性" %}

```yaml
subscription:
  state: premium
  icon: mdi:account-star

subscription_expiration_date:
  state: "2025-01-15T23:59:59+00:00"
  icon: mdi:clock-reactivate
```

{% enddetails %}

## 已知限制

{% important %}
由于 Cookidoo 无法在账户之间共享购物清单，并且所有与其交互的人都使用相同的凭据，请务必妥善保护您的凭据。您 Home Assistant 实例的所有用户都将访问同一个 Cookidoo 账户。
{% endimportant %}

Home Assistant 的待办清单界面允许重命名项目并更改其状态。但是，对于“购物清单”，仅支持状态更改（勾选/取消勾选项目）。任何重命名项目的尝试都不会被保存。

## 数据更新

默认情况下，Cookidoo 集成每 90 秒从设备获取一次数据。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
