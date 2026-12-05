---
title: "设置锁配置"
action: zwave_js.set_lock_configuration
domain: zwave_js
description: "设置 Z-Wave 锁的配置。"
related_actions:
  - zwave_js.set_lock_usercode
  - zwave_js.clear_lock_usercode
---

使用此动作设置 Z-Wave 锁的配置，例如操作类型、自动重新上锁时间和转动辅助。当您希望锁在设定时间后自动重新上锁，或想微调电机的运行方式时，此功能非常实用。

{% include actions/ui_header.md %}

要在自动化或脚本中设置锁配置：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标](#targets)），选择要配置的锁。
6. 在该目标显示的动作中，在 **Z-Wave** 下，选择 **Set lock configuration**。
7. 设置 **Operation type** 以及您想使用的其他选项。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Operation type:
  description: 锁的操作类型，可以是定时（timed）或持续（constant）。
  required: true
Lock timeout:
  description: 锁模式超时前的秒数。仅与定时操作类型一起使用。
  required: false
Autorelock time:
  description: 锁返回到已锁定状态前的秒数。仅在持续操作类型下生效。
  required: false
Hold and release time:
  description: 锁舌保持缩回的秒数。
  required: false
Twist Assist:
  description: 电机是否应在锁定和解锁时提供辅助。
  required: false
Block to Block:
  description: 锁是否应运行电机直到遇到阻力。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `zwave_js.set_lock_configuration`。一个基本示例如下：

{% example %}
action: |
  action: zwave_js.set_lock_configuration
  target:
    entity_id: lock.front_door
  data:
    operation_type: constant
    auto_relock_time: 30
{% endexample %}

### YAML 中的选项

{% options_yaml %}
operation_type:
  description: 锁的操作类型，可以是定时（timed）或持续（constant）。
  required: true
  type: string
lock_timeout:
  description: 锁模式超时前的秒数。仅与定时操作类型一起使用。
  required: false
  type: integer
auto_relock_time:
  description: 锁返回到已锁定状态前的秒数。仅在持续操作类型下生效。
  required: false
  type: integer
hold_and_release_time:
  description: 锁舌保持缩回的秒数。
  required: false
  type: integer
twist_assist:
  description: 电机是否应在锁定和解锁时提供辅助。
  required: false
  type: boolean
  default: false
block_to_block:
  description: 锁是否应运行电机直到遇到阻力。
  required: false
  type: boolean
  default: false
{% endoptions_yaml %}

{% include actions/targets.md domain="lock" %}

## 了解更多

- 锁超时与定时操作类型一起使用，自动重新上锁时间与持续操作类型一起使用。
- 并非每个锁都支持所有选项。

{% include actions/stuck.md %}

{% include actions/related.md %}
