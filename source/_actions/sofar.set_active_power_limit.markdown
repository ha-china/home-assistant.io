---
title: "设置有功功率限制"
action: sofar.set_active_power_limit
domain: sofar
description: "以额定功率的百分比限制逆变器自身的输出。"
related_actions:
  - sofar.set_feed_in_limit
  - sofar.set_passive_mode_timeout
  - sofar.set_passive_mode_power
  - sofar.set_battery_cutoffs
---

使用此动作可以将逆变器自身的发电量限制为其额定功率的百分比。与[设置馈电限制](/home-assistant/actions/sofar.set_feed_in_limit/)不同，后者仅对输送到电网的电量进行节流，而此动作直接限制发电量，不依赖于逆变器自身对电网流向的判断。

额定功率是逆变器铭牌上的数值，通常也包含在其型号名称中：4.4 KTLX-G3 的额定功率为 4.4 kW，因此 50% 的限制会将其限制在 2.2 kW。该集成目前不会从逆变器本身读取额定功率。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要在自动化或脚本中设置有功功率限制：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **Sofar: Set active power limit**。
6. 选择**逆变器**、限制是否**已启用**，以及**限制**百分比。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Inverter:
  description: 要发送此指令的 Sofar 逆变器。
  required: true
Enabled:
  description: 逆变器是否应用该限制。无论哪种情况都必须填写限制值，因为即使关闭此选项仍会写入限制值，但在重新启用之前逆变器会忽略它。
  required: true
Limit:
  description: 输出上限，以额定功率的百分比表示。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `sofar.set_active_power_limit`。一个基本示例如下：

{% example %}
action: |
  action: sofar.set_active_power_limit
  data:
    config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    enabled: true
    limit: 50
{% endexample %}

这会将逆变器自身的输出限制为其额定功率的 50%。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要发送此指令的 Sofar 逆变器。
  required: true
  type: string
enabled:
  description: >
    逆变器是否应用该限制。无论哪种情况都必须填写限制值，
    因为即使关闭此选项仍会写入限制值，但在重新启用之前
    逆变器会忽略它。
  required: true
  type: boolean
limit:
  description: >
    输出上限，以额定功率的百分比表示。
  required: true
  type: float
{% endoptions_yaml %}

## 了解更多

- 如果您选择的配置条目不支持有功功率控制寄存器，此动作将报错失败，而不是静默地不执行任何操作。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：当辅助元素被打开时削减发电量

一些电网运营商或电价方案要求在短时间内削减发电量。此自动化会对您切换（手动或通过其他自动化）的 `input_boolean` 辅助元素做出反应，将逆变器限制为额定功率的 20%，并在该辅助元素关闭时解除限制。

- **触发器**：状态改变
  - **实体**：Curtail solar helper
  - **到**：On
- **动作**：Sofar: Set active power limit

{% details "YAML example for reacting to a curtailment helper" %}

{% example %}
automation: |
  alias: "Curtail Sofar generation"
  triggers:
    - trigger: state
      entity_id: input_boolean.curtail_solar
      to: "on"
  actions:
    - action: sofar.set_active_power_limit
      data:
        config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
        enabled: true
        limit: 20
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
