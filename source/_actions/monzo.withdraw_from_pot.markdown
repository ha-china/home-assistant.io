---
title: "从存钱罐中取款"
action: monzo.withdraw_from_pot
domain: monzo
description: "将资金从 Monzo 存钱罐转入账户。"
related_actions:
  - monzo.deposit_into_pot
---

使用此操作将资金从 Monzo 存钱罐转入其账户。转账成功后，Home Assistant 会刷新账户和存钱罐的余额。

只有拥有管理员权限的用户才能运行此操作。

{% include actions/ui_header.md %}

要在自动化或脚本中从存钱罐中取款：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Monzo: Withdraw from pot**。
6. 在 **From pot** 中选择存钱罐，并在 **To account** 中选择其账户。
7. 输入要转账的 **Amount**。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
From pot:
  description: 要转出资金的 Monzo 存钱罐。
  required: true
To account:
  description: 要转入资金的 Monzo 账户。
  required: true
Amount:
  description: 要转移的金额，以所选账户的货币计。金额必须为正数，且小数位数不超过两位。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `monzo.withdraw_from_pot`：

{% example %}
action: |
  action: monzo.withdraw_from_pot
  data:
    pot: fedcba9876543210fedcba9876543210
    account: 0123456789abcdef0123456789abcdef
    amount: 25.50
{% endexample %}

### YAML 中的选项

{% options_yaml %}
pot:
  description: 要转出资金的 Monzo 存钱罐的设备 ID。
  required: true
  type: string
account:
  description: 要转入资金的 Monzo 账户的设备 ID。
  required: true
  type: string
amount:
  description: 要转移的金额，以所选账户的货币计。金额必须为正数，且小数位数不超过两位。
  required: true
  type: float
{% endoptions_yaml %}

## 谨记

- 所选存钱罐必须属于所选账户和 Monzo 连接。
- 贷款（Loan）、Flex 和 Rewards 账户不支持存钱罐转账。
- 转账成功后，Home Assistant 会刷新账户和存钱罐的余额。
- 如果 Home Assistant 无法确认转账是否完成，请在重试之前先检查您的 Monzo 余额。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：将账户保持在目标余额

使用目标余额蓝图将多余的资金存入存钱罐，并在账户低于目标余额时取出资金。它会在账户余额变化时做出反应，并作为兜底每 15 分钟检查一次余额。

{% blueprint_example blueprint="monzo/keep_account_at_target.yaml" %}

### 自动化：按商户从存钱罐中报销购买

使用商户报销蓝图从选定的存钱罐中取出与匹配的借记交易等额的资金。例如，在支付 Netflix 之后，它可以将相同金额从订阅存钱罐转回账户。

该蓝图需要一个单独创建的 **Input text** {% term helper %}（辅助元素），其最大长度设置为 255 个字符。它使用该辅助元素记住最近的交易 ID，以防止重复处理同一个 webhook。

{% blueprint_example blueprint="monzo/reimburse_merchant_from_pot.yaml" %}

{% include actions/stuck.md %}

{% include actions/related.md %}
