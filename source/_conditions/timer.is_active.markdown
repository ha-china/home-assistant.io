---
title: "计时器处于活动状态"
condition: timer.is_active
domain: timer
description: "测试一个或多个计时器是否处于活动状态。"
related_conditions:
  - timer.is_idle
  - timer.is_paused
---

当计时器当前正在倒计时时，**计时器处于活动状态**（Timer is active）条件通过。当你希望自动化（automation）仅在计时器运行期间继续执行时，可以使用它。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 选择要检查的内容。在 **按目标** 下（参见[目标](#targets)），选择要检查的计时器。你也可以选择区域（area）、楼层、设备（device）或标签。
5. 在为该目标显示的条件中，选择 **计时器处于活动状态**。
6. 在 **条件通过条件** 下（参见[行为](#behavior-with-multiple-targets)），选择 **任意** 或 **全部**。
7. 在 **至少持续** 下，设置计时器必须保持活动状态多长时间条件才通过。保持默认值则仅检查当前状态。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Condition passes if:
  description: 当目标为多个计时器时，控制结果的组合方式。选择 **任意** 表示只要至少一个目标计时器处于活动状态即通过，或选择 **全部** 表示只有所有目标计时器都处于活动状态才通过。
For at least:
  description: 计时器必须保持活动状态多长时间条件才通过。默认为 `00:00:00`。
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `timer.is_active`。一个基本示例如下：

{% example %}
condition: |
  condition: timer.is_active
  target:
    entity_id: timer.entryway
{% endexample %}

当 `timer.entryway` 处于活动状态时，此条件通过。

### YAML 中的选项

{% options_yaml %}
behavior:
  description: 当目标为多个计时器时，控制结果的组合方式。接受 `all` 或 `any`。
  required: false
  type: string
  default: any
for:
  description: 计时器必须保持活动状态多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

{% include conditions/targets.md %}

{% include conditions/behavior.md %}

## 了解更多

- 处于 `paused` 或 `idle` 状态的计时器不算作活动状态。
{% include conditions/unavailable_targets.md entities="timers" %}
- 这里的 **至少持续** 选项检查计时器是否已额外保持活动状态一段时间。如果你想在倒计时结束时执行动作（action），请改用[计时器已结束](/home-assistant/triggers/timer.finished/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：如果淋浴后计时器仍在运行，则关闭浴室风扇

如果你设置了一个计时器，让浴室风扇在淋浴后继续运行，那么当你打开浴室窗户时，此自动化会关闭风扇，但前提是该计时器仍处于活动状态。如果计时器已经结束或被取消，条件将不通过，风扇保持原样。

- **触发器**：状态已更改
  - **实体**：浴室窗户传感器
  - **到**：打开
- **条件**：计时器处于活动状态
  - **目标**：浴室风扇计时器
- **条件通过条件**：任意
- **动作**：关闭风扇

{% details "YAML example for turning off the bathroom fan while the timer is active" %}

{% example %}
automation: |
  alias: "Turn off the bathroom fan if the post-shower timer is still running"
  triggers:
    - trigger: state
      entity_id: binary_sensor.bathroom_window
      to: "on"
  conditions:
    - condition: timer.is_active
      target:
        entity_id: timer.bathroom_fan
  actions:
    - action: fan.turn_off
      target:
        entity_id: fan.bathroom
{% endexample %}

{% enddetails %}

### 自动化：在到达计时器处于活动状态期间保持门廊灯开启

在日落时运行此自动化，这样只有当你的到达计时器仍在倒计时时，门廊灯才会亮起。

- **触发器**：日落
- **条件**：计时器处于活动状态
  - **目标**：到达计时器
- **条件通过条件**：任意
- **动作**：打开灯

{% details "YAML example for keeping the porch light on while a timer is active" %}

{% example %}
automation: |
  alias: "Keep the porch light on while the arrival timer is active"
  triggers:
    - trigger: sun.sunset
  conditions:
    - condition: timer.is_active
      target:
        entity_id: timer.arrival
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
