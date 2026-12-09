---
title: 阀门已关闭
condition: valve.is_closed
domain: valve
description: 测试一个或多个阀门是否已关闭。
related_conditions:
  - valve.is_open
---

当目标阀门（valve）{% term entity %} 当前处于关闭状态时，**阀门已关闭**条件通过。

当你希望自动化（automation）仅在没有流体流经阀门时才继续执行，可以使用此条件。例如，创建一个自动化，在执行维护前确认主水阀已关闭；根据供水阀是否已关闭来控制泄漏响应动作；或在燃气阀关闭时阻止供暖系统点火。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择要检查的内容。在 **按目标** 下，选择阀门所在的区域（area），例如你的花园或设备间。你也可以选择楼层、设备、特定实体（entity）或标签，如 [目标](#targets) 中所述。
5. 在该目标显示的条件中，选择 **阀门已关闭**。
6. 在 **条件通过条件** 下，选择 **任意** 或 **全部**，以控制针对多个阀门时检查的行为，如 [行为](#behavior-with-multiple-targets) 中所述。
7. 在 **至少持续** 下，设置阀门必须已关闭多长时间条件才通过。保持为零则立即通过。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Condition passes if:
  description: >
    当针对多个阀门时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标阀门已关闭即通过，或选择 **全部** 表示仅当所有目标阀门都已关闭时才通过。
For at least:
  description: >
    阀门必须已关闭多长时间条件才通过。设置为零则立即通过。用于在执行动作前确认阀门已稳定关闭。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `valve.is_closed`。一个基本示例如下：

{% example %}
condition: |
  condition: valve.is_closed
  target:
    entity_id: valve.garden_irrigation
{% endexample %}

当 `valve.garden_irrigation` 当前处于关闭状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: >
    当针对多个阀门时，控制结果的组合方式。
    接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: >
    阀门必须已关闭多长时间条件才通过。
    接受时长字符串，例如 `00:00:30` 表示 30 秒。有关所有可接受格式的列表，请参阅 [自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

- 处于过渡状态 **正在关闭** 的阀门不满足此条件。只有当阀门完全 **已关闭** 时，条件才会通过。你可以在 [阀门状态](/home-assistant/integrations/valve/#valve-states) 中查看可用状态。
- 报告位置的阀门（0 到 100%）仅当其位置恰好为 0 时才被视为已关闭。位置为 1% 的阀门被视为打开。
{% include conditions/unavailable_targets.md entities="valves" %}
- 此条件适用于 Home Assistant 中的任何阀门实体，包括来自 MQTT、Z-Wave、Zigbee 和 ESPHome 等集成（integration）的水阀、燃气阀和空气阀。
- 当你需要确信阀门已稳定关闭时，请使用 **至少持续** 选项。例如，设置一个自动化，等待 10 秒后再发送"解除警报"通知，以避免阀门移动过程中短暂关闭造成的误报。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：泄漏警报后，确认主水阀已关闭再发送解除警报通知

一个安全自动化，在通知家中人员可以安全行动之前，先确认主供水阀已关闭。它避免了在水可能仍在流动时过早地给出安心保证。

- **触发器**：时间模式：每分钟
- **条件**：阀门已关闭
  - **目标**：`valve.main_water_supply`
  - **至少持续**：00:00:30
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "供水阀确认关闭后发送泄漏解除通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Send all-clear once main water valve is confirmed closed"
  triggers:
    - trigger: time_pattern
      minutes: "/1"
  conditions:
    - condition: valve.is_closed
      target:
        entity_id: valve.main_water_supply
      options:
        for: "00:00:30"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Water supply closed"
        message: >
          The main water supply valve has been confirmed closed for at least
          30 seconds. It is safe to inspect the leak and reopen when ready.
{% endexample %}

{% enddetails %}

### 自动化：燃气阀关闭时阻止供暖系统启动

一个资源保护自动化，在燃气供应阀关闭时阻止锅炉启动。它避免了浪费的点火循环，并在没有燃气可用时保护锅炉免于干烧。

- **触发器**：状态改变
  - **实体**：锅炉开关
  - **变为**：开
- **条件**：阀门已关闭
  - **目标**：`valve.gas_supply`
- **动作**：关闭开关
  - **目标**：锅炉
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "燃气阀关闭时阻止锅炉启动的 YAML 示例" %}

{% example %}
automation: |
  alias: "Block boiler start when gas supply valve is closed"
  triggers:
    - trigger: state
      entity_id: switch.boiler
      to: "on"
  conditions:
    - condition: valve.is_closed
      target:
        entity_id: valve.gas_supply
  actions:
    - action: switch.turn_off
      target:
        entity_id: switch.boiler
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        title: "Boiler blocked"
        message: >
          The boiler tried to start but the gas supply valve is closed.
          Open the gas valve before restarting the heating system.
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
