---
title: "设置馈网限制"
action: sofar.set_feed_in_limit
domain: sofar
description: "限制逆变器向电网输出的功率。"
related_actions:
  - sofar.set_active_power_limit
  - sofar.set_passive_mode_timeout
  - sofar.set_passive_mode_power
  - sofar.set_battery_cutoffs
---

使用此动作来限制您的 Sofar 逆变器回馈到电网的功率。这与[设置有功功率限制](/home-assistant/actions/sofar.set_active_power_limit/)不同，后者直接限制逆变器自身的发电：馈网限制只会限制对外输出，而让逆变器可以继续为本地负载发电。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要在自动化或脚本中设置馈网限制：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Sofar: Set feed-in limit**。
6. 选择**逆变器**、是否限制**模式**（总输出或按相），以及**最大功率**。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Inverter:
  description: 要发送此指令的 Sofar 逆变器。
  required: true
Mode:
  description: 是限制总输出功率，还是按相限制。
  required: true
Maximum power:
  description: 输出上限，单位为瓦。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `sofar.set_feed_in_limit`。一个基本示例如下：

{% example %}
action: |
  action: sofar.set_feed_in_limit
  data:
    config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    mode: enabled_feed_in_limitation
    max_power: 3000
{% endexample %}

这会将电网总输出限制为 3000 W。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要发送此指令的 Sofar 逆变器。
  required: true
  type: string
mode:
  description: >
    是限制总输出功率（`enabled_feed_in_limitation`）、按相限制（`enabled_3_phase_limit`），还是关闭限制（`disabled`）。
  required: true
  type: string
max_power:
  description: >
    输出上限，单位为瓦。
  required: true
  type: integer
{% endoptions_yaml %}

## 了解更多

- 逆变器只接受 100 W 倍数的**最大功率**。
- 如果您选择的配置条目不支持馈网寄存器，此动作将报错失败，而不是静默地不执行任何操作。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在电网输出限制期间限制电网输出

一些电网连接会限制家庭可以输出的电量。此自动化在日出时降低馈网限制，并在日落时恢复，从而在白天的发电时段内保持输出合规。

- **触发器**：日出
- **动作**：Sofar: Set feed-in limit

{% details "YAML example for a daytime export cap" %}

{% example %}
automation: |
  alias: "Cap Sofar feed-in during the day"
  triggers:
    - trigger: sun.sunrise
  actions:
    - action: sofar.set_feed_in_limit
      data:
        config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
        mode: enabled_feed_in_limitation
        max_power: 5000
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
