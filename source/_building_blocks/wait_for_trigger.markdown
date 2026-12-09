---
title: "等待触发器"
building_block: wait_for_trigger
category: waiting
description: "暂停自动化或脚本，直到某个触发器作出反应，可选设置超时。"
related_building_blocks:
  - wait_template
  - delay
---

**等待触发器**构建块会暂停自动化或脚本，直到其某个触发器对变化作出反应。当后续步骤只应在某事发生后（例如门关闭）才运行时，请使用它。

## 通过用户界面使用此构建块

1. 转到 {% my automations title="**设置** > **自动化与场景**" %} 并选择一个自动化。要编辑脚本，请转到 **脚本** 选项卡并选择该脚本。
2. 在自动化的 **然后执行** 部分或脚本的 **序列** 部分中，选择 **添加动作**。
3. 选择 **构建块**，然后选择 **等待触发器**。
4. 选择 **添加触发器**，并添加要等待的触发器。
   - 你可以使用与自动化 **当** 部分相同的[触发器](/home-assistant/docs/automation/trigger/)。
   - 你可以添加多个触发器。当其中任意一个作出反应时，等待即结束。
5. 可选：在 **超时** 中，输入最长等待时间。
6. 可选：要在超时结束时停止自动化或脚本，请关闭 **超时后继续**。
7. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Timeout:
  description: 最长等待时间。如果留空，自动化或脚本将一直等到其中一个触发器作出反应。
  required: false
Continue on timeout:
  description: 如果开启，超时结束时即使没有触发器作出反应，后续步骤也会运行。如果关闭，自动化或脚本将停止。默认开启。
  required: false
{% endoptions_ui %}

## 在 YAML 中使用此构建块

在 YAML 中，使用 `wait_for_trigger` 并提供一个触发器列表。此示例等待自定义事件，或等待某个灯打开并保持 10 秒：

{% example %}
action: |
  alias: "Wait for MY_EVENT or light on"
  wait_for_trigger:
    - trigger: event
      event_type: MY_EVENT
      id: my_trigger
    - trigger: state
      entity_id: light.living_room
      to: "on"
      for: 10
{% endexample %}

如果事件没有及时发生时要停止脚本，请添加 `timeout` 并将 `continue_on_timeout` 设置为 `false`：

{% example %}
action: |
  wait_for_trigger:
    - trigger: event
      event_type: ifttt_webhook_received
      event_data:
        action: connected_to_network
  timeout:
    minutes: "{{ timeout_minutes }}"
  continue_on_timeout: false
{% endexample %}

你可以像在自动化的 `triggers` 中那样，为每个触发器指定一个 `id`。要检查是哪个触发器结束了等待，请在模板中使用 `wait.trigger.id`：

{% example %}
action: |
  if:
    - "{{ wait.trigger.id == 'my_trigger' }}"
  then:
    - action: light.turn_on
      target:
        entity_id: light.living_room_table
{% endexample %}

### YAML 中的选项

{% options_yaml %}
wait_for_trigger:
  description: 要等待的触发器。使用与自动化的 `triggers` 相同的格式。
  required: true
  type: list
timeout:
  description: 最长等待时间。使用与[等待时间过去（delay）](/home-assistant/building-blocks/delay/)相同的格式，包括模板。
  required: false
  type: [string, integer, float, map, template]
continue_on_timeout:
  description: 如果为 `true`，超时结束时后续步骤会运行。如果为 `false`，自动化或脚本将停止。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

### 等待变量

等待结束后（无论是触发器作出反应还是超时结束），`wait` 变量会显示结果：

- `wait.completed`：如果触发器作出了反应，则为 `true`；如果先发生超时，则为 `false`。
- `wait.remaining`：超时剩余时间，以秒为单位；如果未设置超时，则为 `none`。
- `wait.trigger`：作出反应的触发器的信息，格式与自动化的[触发器数据](/home-assistant/docs/automation/trigger-data/#trigger-properties)相同。如果先发生超时，则为 `none`。

## 须知

- 等待只对等待开始后发生的变化作出反应。如果该状态已经存在，自动化或脚本会继续等待。若要在这种情况下立即继续，请使用[**等待模板**](/home-assistant/building-blocks/wait_template/)。有关此差异的更多信息，请参阅[触发器对变化作出反应](/home-assistant/docs/automation/how-automations-react-to-changes/#triggers-react-to-changes)。
- **超时后继续** 默认开启。要检查触发器是否作出了反应，请使用 `wait.completed`。
- Home Assistant 重启会停止正在等待的自动化和脚本。它们不会在重启后继续。
- 触发器可以使用等待之前定义的[触发器变量](/home-assistant/docs/automation/trigger/#trigger-variables)、[变量](/home-assistant/building-blocks/variables/)和[脚本变量](/home-assistant/integrations/script/#variables)。
- **由以下触发** 条件只列出自动化本身的触发器，不列出等待中的触发器。要检查是哪个触发器结束了等待，请使用 `wait.trigger.id`，如[在 YAML 中使用此构建块](#using-this-building-block-in-yaml)所示。

## 示例

### 自动化：窗户持续打开时关闭供暖

当窗户打开时，此自动化最多等待 5 分钟，等待窗户再次关闭。如果 5 分钟后窗户仍然打开，则关闭供暖。

- **触发器**：状态变化
  - **实体**：客厅窗户（`binary_sensor.living_room_window`）
  - **变为**：打开
- **动作**：等待触发器
  - **超时**：`5` 分钟
  - **触发器**：状态变化
    - **实体**：客厅窗户（`binary_sensor.living_room_window`）
    - **变为**：关闭
- **动作**：如果-那么
  - **如果**：
    - **条件**：模板
      - **值模板**：`{{ not wait.completed }}`（如果等待因超时而结束，则满足）
  - **那么**：
    - **动作**：关闭温控器
      - **目标**：客厅温控器（`climate.living_room`）

{% details "YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the heating when a window stays open"
  triggers:
    - trigger: state
      entity_id: binary_sensor.living_room_window
      to: "on"
  actions:
    - wait_for_trigger:
        - trigger: state
          entity_id: binary_sensor.living_room_window
          to: "off"
      timeout:
        minutes: 5
    - if:
        - "{{ not wait.completed }}"
      then:
        - action: climate.turn_off
          target:
            entity_id: climate.living_room
{% endexample %}

{% enddetails %}

### 脚本：总共等待 10 秒

此脚本使用两次等待，并为两者设置一个 10 秒的超时。第二次等待使用 `wait.remaining`，即第一次等待后剩余的时间。

{% details "YAML 示例" %}

{% example %}
script: |
  sequence:
    - wait_template: "{{ is_state('binary_sensor.door_1', 'on') }}"
      timeout: 10
      continue_on_timeout: false
    - action: switch.turn_on
      target:
        entity_id: switch.some_light
    - wait_for_trigger:
        - trigger: state
          entity_id: binary_sensor.door_2
          to: "on"
          for: 2
      timeout: "{{ wait.remaining }}"
      continue_on_timeout: false
    - action: switch.turn_off
      target:
        entity_id: switch.some_light
{% endexample %}

{% enddetails %}
