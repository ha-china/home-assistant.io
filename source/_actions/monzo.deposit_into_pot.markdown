---
title: "存入罐子"
action: monzo.deposit_into_pot
domain: monzo
description: "将资金从 Monzo 账户转入罐子。"
related_actions:
  - monzo.withdraw_from_pot
---

使用此动作将资金从 Monzo 账户转入其某个罐子。转账成功后，Home Assistant 会刷新账户和罐子的余额。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要从自动化或脚本中向罐子存入资金：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 搜索并选择 **Monzo: Deposit into pot**。
6. 在 **From account** 中选择账户，并在 **To pot** 中选择其罐子。
7. 输入要转账的 **Amount**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
From account:
  description: 要转出资金的 Monzo 账户。
  required: true
To pot:
  description: 要转入资金的 Monzo 罐子。
  required: true
Amount:
  description: 要转移的金额，使用所选账户的货币。金额必须为正数，且小数位数不超过两位。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `monzo.deposit_into_pot`：

{% example %}
action: |
  action: monzo.deposit_into_pot
  data:
    account: 0123456789abcdef0123456789abcdef
    pot: fedcba9876543210fedcba9876543210
    amount: 25.50
{% endexample %}

### YAML 中的选项

{% options_yaml %}
account:
  description: 要转出资金的 Monzo 账户的设备 ID。
  required: true
  type: string
pot:
  description: 要转入资金的 Monzo 罐子的设备 ID。
  required: true
  type: string
amount:
  description: 要转移的金额，使用所选账户的货币。金额必须为正数，且小数位数不超过两位。
  required: true
  type: float
{% endoptions_yaml %}

## 了解更多

- 所选罐子必须属于所选账户和 Monzo 连接。
- 贷款（Loan）、Flex 和 Rewards 账户不支持罐子转账。
- 转账成功后，Home Assistant 会刷新账户和罐子的余额。
- 如果 Home Assistant 无法确认转账是否完成，请在重试之前检查您的 Monzo 余额。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：将账户保持在目标余额

使用目标余额蓝图将多余资金存入罐子，并在账户低于目标余额时取出资金。它会在账户余额变化时做出反应，并作为兜底每 15 分钟检查一次余额。

{% blueprint_example blueprint="monzo/keep_account_at_target.yaml" %}

### 自动化：每周存入固定金额

此自动化每周五向储蓄罐存入 25。金额使用所选账户的货币。

- **触发器**：Time: 18:00
- **条件**：Time
  - **Days of the week**: Friday
- **动作**：Monzo: Deposit into pot
  - **From account**: `0123456789abcdef0123456789abcdef`
  - **To pot**: `fedcba9876543210fedcba9876543210`
  - **Amount**: `25`

{% details "YAML example for a weekly pot deposit" %}

{% example %}
automation: |
  alias: "Deposit into savings every Friday"
  triggers:
    - trigger: time
      at: "18:00:00"
  conditions:
    - condition: time
      weekday:
        - fri
  actions:
    - action: monzo.deposit_into_pot
      data:
        account: 0123456789abcdef0123456789abcdef
        pot: fedcba9876543210fedcba9876543210
        amount: 25
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
