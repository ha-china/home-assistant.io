---
title: "设置价格上限"
action: ohme.set_price_cap
domain: ohme
description: "当电价超过设定的阈值时，阻止充电。"
related_actions:
  - ohme.list_charge_slots
---

**Ohme: Set price cap** 动作会设置一个价格阈值，当电价超过该阈值时，您的 Ohme 充电桩将停止充电。您可以通过**价格上限**开关实体来开启或关闭价格上限功能。

{% include actions/ui_header.md %}

要在自动化或脚本中设置价格上限：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当…时**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Ohme: Set price cap**。
6. 选择 **Ohme 账户**并输入**价格上限**。
7. 选择**保存**。

此动作不支持目标。您需要通过 **Ohme 账户**字段来选择账户。

### 用户界面中的选项

{% options_ui %}
Ohme account:
  description: 要应用价格上限的 Ohme 账户。
  required: true
Price cap:
  description: 以您当地货币的 1/100 为单位的阈值。例如，5 表示您当地货币的 0.05。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `ohme.set_price_cap`。一个基本示例如下：

{% example %}
action: |
  action: ohme.set_price_cap
  data:
    config_entry: 1b4a46c6cba0677bbfb5a8c53e8618b0
    price_cap: 15
{% endexample %}

这会将价格上限设置为您当地货币的 0.15。

### YAML 中的选项

{% options_yaml %}
config_entry:
  description: >
    要应用价格上限的 Ohme 账户。
  required: true
  type: string
price_cap:
  description: >
    以您当地货币的 1/100 为单位的阈值。例如，5 表示您当地货币的 0.05。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每天早上设置价格上限

此自动化每天早上将价格上限设置为 20 便士/千瓦时（即 1/100 单位下的 2000），这样充电桩在白天就不会以高于该阈值的电网电价充电。

- **触发器**：时间：07:00
- **动作**：Ohme: Set price cap（设为 2000，即 20 便士/千瓦时）

{% details "YAML example for setting daily price cap at 07:00" %}

{% example %}
automation: |
  alias: "Set daily price cap at 07:00"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: ohme.set_price_cap
      data:
        config_entry: your_config_entry_id
        price_cap: 2000
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
