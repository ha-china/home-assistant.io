---
title: "设置被动模式功率"
action: sofar.set_passive_mode_power
domain: sofar
description: "下发被动模式设定值。"
related_actions:
  - sofar.set_passive_mode_timeout
  - sofar.set_feed_in_limit
  - sofar.set_active_power_limit
  - sofar.set_battery_cutoffs
---

使用此动作可以直接控制 Sofar 逆变器在被动模式下的电池和电网功率：从电网取用（或向电网馈送）多少功率，以及逆变器为达到该目标可使用的电池功率窗口。这三个值均带符号，并作为一次写入发送到逆变器。仅适用于带电池储能的逆变器。

请同时设置[被动模式超时](/home-assistant/actions/sofar.set_passive_mode_timeout/)，这样如果在时限内没有新的命令下发，逆变器会回退到正常行为。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要在自动化或脚本中设置被动模式设定值：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Sofar: Set passive mode power**。
6. 选择 **Inverter**、**Grid power**，以及 **Minimum battery power** 和 **Maximum battery power**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体（entity）或标签。

### 用户界面中的选项

{% options_ui %}
Inverter:
  description: 要接收此命令的 Sofar 逆变器。
  required: true
Grid power:
  description: 从电网取用的功率，单位为瓦。负值则改为向电网馈送。
  required: true
Minimum battery power:
  description: 电池功率窗口的下限，单位为瓦。
  required: true
Maximum battery power:
  description: 电池功率窗口的上限，单位为瓦。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `sofar.set_passive_mode_power`。一个基本示例如下：

{% example %}
action: |
  action: sofar.set_passive_mode_power
  data:
    config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    grid_power: 1000
    battery_power_min: -2000
    battery_power_max: 2000
{% endexample %}

这要求逆变器从电网取用 1000 W，同时允许电池在馈送 2000 W 和取用 2000 W 之间变化以达到该目标。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要接收此命令的 Sofar 逆变器。
  required: true
  type: string
grid_power:
  description: >
    从电网取用的功率，单位为瓦。负值则改为向电网馈送。
  required: true
  type: integer
battery_power_min:
  description: >
    电池功率窗口的下限，单位为瓦。
  required: true
  type: integer
battery_power_max:
  description: >
    电池功率窗口的上限，单位为瓦。
  required: true
  type: integer
{% endoptions_yaml %}

## 须知

- 此动作仅适用于带电池储能的逆变器。如果您选择的配置条目不支持被动模式寄存器，该动作会报错失败，而不是静默地不做任何事。
- 请始终将此动作与[设置被动模式超时](/home-assistant/actions/sofar.set_passive_mode_timeout/)配合使用。如果没有设置超时，一个意外停止运行的脚本所下发的命令会一直保持生效。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：利用低价电网电力为电池充电

在已知的低价电价时段内，从电网取用固定功率为电池充电，然后在被动模式超时到期后让逆变器恢复其正常行为。

- **触发器**：时间，02:00
- **动作**：Sofar: Set passive mode power

{% details "YAML example for charging during a cheap-rate window" %}

{% example %}
automation: |
  alias: "Charge Sofar battery from cheap grid power"
  triggers:
    - trigger: time
      at: "02:00:00"
  actions:
    - action: sofar.set_passive_mode_timeout
      data:
        config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
        timeout: 3600
        action: return_to_previous_mode
    - action: sofar.set_passive_mode_power
      data:
        config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
        grid_power: 2000
        battery_power_min: 0
        battery_power_max: 2000
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
