---
title: "设置电流"
action: keba.set_current
domain: keba
description: "设置 Keba 充电桩的最大充电电流。"
related_actions:
  - keba.set_energy
  - keba.set_failsafe
---

使用此动作设置 Keba 充电桩的最大充电电流，单位为安培。这可以限制连接车辆的充电速度，例如匹配可用的太阳能电力，或确保不超过您电气线路的承载能力。

{% caution %}
使用此动作会改变充电桩的状态。请谨慎使用。
{% endcaution %}

{% include actions/ui_header.md %}

要在自动化或脚本中设置最大电流：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Keba Charging Station: Set current**。
6. 输入以安培为单位的 **Current**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Current:
  description: 最大充电电流，单位为安培。允许的取值范围为 6 A 到 63 A。值为 0 时将停止正在进行的充电过程。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `keba.set_current`。一个基本示例如下：

{% example %}
action: |
  action: keba.set_current
  data:
    current: 16
{% endexample %}

### YAML 中的选项

{% options_yaml %}
current:
  description: >
    最大充电电流，单位为安培。允许的取值范围为
    6 A 到 63 A。值为 0 时将停止正在进行的充电过程。
  required: true
  type: float
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：夜间限制充电电流

在非高峰时段降低最大充电电流，让车辆在夜间温和充电。

- **触发器**：时间，23:00
- **动作**：Keba Charging Station: Set current

{% details "YAML example for limiting the current at night" %}

{% example %}
automation: |
  alias: "Limit charging current at night"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: keba.set_current
      data:
        current: 10
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
