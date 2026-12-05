---
description: Monarch Money 集成（个人理财）的使用说明。
ha_release: '2024.10'
ha_domain: monarch_money
---

[Monarch Money](https://monarch.com) 是一项个人财务聚合和预算管理服务，它与三大主要金融后端 Plaid、MX 和 FinCity 集成。

## 前提条件

- 使用此集成需要拥有 Monarch Money 账户。
- 您需要 Monarch Money 账户的电子邮件地址和密码。如果您使用多因素身份验证（MFA），在设置过程中还需要您的身份验证码。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Email:
  description: "您用于登录 Monarch Money 的电子邮件地址。"
Password:
  description: "您的 Monarch Money 账户密码。"
Enter your MFA code:
  description: "您的 Monarch Money 账户身份验证码。如果您的账户需要多因素身份验证，在您输入电子邮件地址和密码后会出现此字段。"
{% endconfiguration_basic %}

### 账户与设备

每个 `account`（账户）都会在 Home Assistant 中设置为一个设备，并包含以下传感器：

- **Balance（余额）**：账户余额。
- **Age（数据年龄）**：Monarch Money 上次获取数据的时间。
- **Owner（所有者）**：Monarch Money 中的机构所有者。

### 预算

每个 `budget`（预算）类别都会在 Home Assistant 中设置为一个服务设备，并包含当月的以下传感器：

- **Budget actual（预算实际值）**：该类别记录的实际金额。
- **Budget planned（预算计划值）**：该类别的预算金额。
- **Budget remaining（预算剩余）**：Monarch Money 报告的剩余金额，包括从之前月份结转的金额。

预算数据每四小时更新一次。新类别会在下次更新后出现。

如果 Monarch Money 返回的类别没有当月数据，其设备和传感器仍会显示，但在数据可用之前，传感器会显示为**不可用（Unavailable）**。如果有当月数据但缺少某个具体金额，则该传感器会显示为**未知（Unknown）**。

## 数据更新

此集成每 4 小时{% term polling polls %}一次您的 Monarch Money 账户。

## 移除集成

{% include integrations/remove_device_service.md %}
