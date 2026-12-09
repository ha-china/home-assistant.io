---
title: "设置被动模式超时"
action: sofar.set_passive_mode_timeout
domain: sofar
description: "设置被动模式命令的有效时长，以及超时后逆变器执行的操作。"
related_actions:
  - sofar.set_passive_mode_power
  - sofar.set_feed_in_limit
  - sofar.set_active_power_limit
  - sofar.set_battery_cutoffs
---

使用此动作可以控制[被动模式功率命令](/home-assistant/actions/sofar.set_passive_mode_power/)在逆变器回退到正常行为之前保持有效的时间，以及“回退”的具体含义。仅适用于带电池储能的逆变器。

只有拥有管理员权限的用户才能运行此动作。

{% include actions/ui_header.md %}

要在自动化或脚本中设置被动模式超时：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在创建新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Sofar: Set passive mode timeout**。
6. 选择 **逆变器**、**超时时间** 和 **超时动作**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Inverter:
  description: 要发送此命令的 Sofar 逆变器。
  required: true
Timeout:
  description: 被动模式命令的有效时长，单位为秒。
  required: true
Timeout action:
  description: 超时到期后逆变器的操作。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `sofar.set_passive_mode_timeout`。一个基本示例如下：

{% example %}
action: |
  action: sofar.set_passive_mode_timeout
  data:
    config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
    timeout: 300
    action: return_to_previous_mode
{% endexample %}

这将设置一个 300 秒的超时，超时后逆变器将返回到被动模式开始之前所处的模式。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要发送此命令的 Sofar 逆变器。
  required: true
  type: string
timeout:
  description: >
    被动模式命令的有效时长，单位为秒。
  required: true
  type: integer
action:
  description: >
    超时到期后逆变器的操作：返回到之前所处的模式
    （`return_to_previous_mode`），或进入待机状态
    （`force_standby`）。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 此动作仅适用于带电池储能的逆变器。如果您选择的配置项不支持被动模式寄存器，该动作将报错失败，而不是静默地不执行任何操作。
- 请在第一次调用[设置被动模式功率](/home-assistant/actions/sofar.set_passive_mode_power/)之前或同时设置超时时间，这样即使脚本意外停止运行，逆变器也不会无限期地继续执行过期的命令。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：为被动模式设置短时限

在脚本中直接使用被动模式功率时，很容易忘记设置合理的超时时间。此自动化在每次 Home Assistant 启动时都会设置一个 2 分钟的超时，并回退到逆变器之前的模式，这样重启后被动模式就不会因过期的命令而失控。

- **触发器**：Home Assistant，已启动
- **动作**：Sofar: Set passive mode timeout

{% details "YAML example for a startup timeout reset" %}

{% example %}
automation: |
  alias: "Reset Sofar passive-mode timeout on startup"
  triggers:
    - trigger: homeassistant
      event: start
  actions:
    - action: sofar.set_passive_mode_timeout
      data:
        config_entry_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
        timeout: 120
        action: return_to_previous_mode
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
