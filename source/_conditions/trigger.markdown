---
title: "由触发器触发"
condition: trigger
domain: homeassistant
description: "测试是否由特定触发器启动了自动化。"
related_conditions:
  - template
---

**由触发器触发**（Triggered by）条件会检查是哪个{% term trigger %}启动了自动化。当一个自动化有多个触发器，并且需要根据触发器执行不同操作时，可以使用它。例如，一个自动化可以在日落时关闭百叶窗，在日出时打开它们。

你通常会在动作之间的**选择**（Choose）或**如果-则**（If-then）块中使用此条件，使其中一部分动作只在某个触发器下运行。你也可以在**并且如果**（And if）部分中使用它。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 确保自动化中包含你想要检查的触发器。
4. 在**并且如果**部分中，选择**添加条件**。
   - 要在动作之间使用此条件，请改为将其添加到**选择**或**如果-则**块的条件中。
5. 在搜索框中搜索并选择**由触发器触发**。
6. 在**触发器**下，选择自动化中的一个或多个触发器。
   - 触发器会连同其编号和描述一起列出。
7. 选择**保存**。

### UI 中的选项

{% options_ui %}
Trigger:
  description: 要检查的触发器。如果所选触发器之一启动了自动化，则条件通过。如果所选触发器还没有 ID，Home Assistant 会为它们分配一个 ID。
  required: true
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，使用 `condition: trigger`，并通过[触发器 ID](/home-assistant/docs/automation/trigger/#trigger-id) 来引用触发器。一个基本示例如下：

{% example %}
condition: |
  condition: trigger
  id: sunset
{% endexample %}

当 ID 为 `sunset` 的触发器启动自动化时，此条件通过。

### YAML 中的选项

YAML 中的选项与 UI 中相同。

{% options_yaml %}
condition:
  description: 条件类型。对于此条件，使用 `trigger`。
  required: true
  type: string
id:
  description: >
    触发器的 ID，或 ID 列表。如果这些触发器之一启动了自动化，则条件通过。没有 ID 的触发器会使用其在触发器列表中的位置作为 ID，从 `0` 开始。
  required: true
  type: [string, integer, list]
{% endoptions_yaml %}

以下示例在两个触发器之一启动自动化时通过：

{% example %}
condition: |
  condition: trigger
  id:
    - front_door_opened
    - back_door_opened
{% endexample %}

## 了解更多

- 当你在编辑器中选择触发器时，Home Assistant 会为你创建并管理它们的触发器 ID。当不再有**由触发器触发**条件使用这些 ID 时，它会删除自己创建的 ID。如果你在模板或动作数据中使用 `trigger.id`，请改为在 YAML 中自行设置 ID。
- 如果编辑器显示**缺少触发器**，则该条件引用的 ID 已不再属于任何触发器。这可能是由于你删除了触发器，或在 YAML 中更改了其 ID。要清除该引用，请取消勾选缺失触发器的复选框。
- 如果编辑器警告多个触发器共享相同的 ID，请选择**修复**。
  - Home Assistant 会为这些触发器各自分配独立的 ID，并更新**由触发器触发**条件。
  - 没有被任何**由触发器触发**条件使用的重复 ID 会被移除。即使模板或动作数据使用了它们，也会被移除。
  - 使用 `trigger.id` 的模板和动作数据不会被更新，因此请自行检查它们。
- 没有 ID 的触发器会使用其位置作为 ID。在 YAML 中，你可以将该 ID 写成数字或文本。例如，`0` 和 `"0"` 都指向第一个触发器。
  - 位置从 `0` 开始，但编辑器从 1 开始为触发器编号。例如，编辑器中的触发器 1 在 YAML 中的 ID 为 `0`。
- 当你选择**运行动作**，或使用**触发自动化**动作启动自动化时，没有任何触发器启动它。**运行动作**总是会跳过**并且如果**中的条件，而**触发自动化**动作默认也会跳过它们。在这两种情况下，动作都会运行。
  - **选择**或**如果-则**块中的**由触发器触发**条件仍会被检查。它不会通过，因此该部分的动作不会运行。
  - 如果你在**触发自动化**动作中关闭**跳过条件**，**并且如果**中的**由触发器触发**条件也不会通过。自动化将停止。
  - 要使用触发器测试自动化，请参阅[使用模拟触发器测试自动化](/home-assistant/docs/automation/testing/#using-a-simulated-trigger-to-test-an-automation)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：日落时关闭百叶窗，日出时打开

此自动化有两个触发器。一个**选择**块使用**由触发器触发**在日落时关闭百叶窗，在日出时打开它们。

- **触发器**：
  - 日落
  - 日出
- **动作**：选择
  - **选项 1**：
    - **条件**：由触发器触发
      - **触发器**：日落触发器
    - **动作**：关闭窗帘（cover）
      - **目标**：客厅百叶窗（`cover.living_room_blinds`）
  - **选项 2**：
    - **条件**：由触发器触发
      - **触发器**：日出触发器
    - **动作**：打开窗帘（cover）
      - **目标**：客厅百叶窗（`cover.living_room_blinds`）

{% details "YAML example for blinds that follow the sun" %}

{% example %}
automation: |
  alias: "Blinds follow the sun"
  triggers:
    - trigger: sun.sunset
      id: sunset
    - trigger: sun.sunrise
      id: sunrise
  actions:
    - choose:
        - conditions:
            - condition: trigger
              id: sunset
          sequence:
            - action: cover.close_cover
              target:
                entity_id: cover.living_room_blinds
        - conditions:
            - condition: trigger
              id: sunrise
          sequence:
            - action: cover.open_cover
              target:
                entity_id: cover.living_room_blinds
{% endexample %}

{% enddetails %}

### 自动化：仅在后门时接收通知

当前门或后门打开时，此自动化会打开走廊灯。只有当后门打开时，它才会发送通知。

- **触发器**：
  - 状态改变
    - **实体**：前门（`binary_sensor.front_door`）
    - **到**：打开
  - 状态改变
    - **实体**：后门（`binary_sensor.back_door`）
    - **到**：打开
- **动作**：打开灯
  - **目标**：走廊灯（`light.hallway`）
- **动作**：如果-则
  - **如果**：由触发器触发
    - **触发器**：后门触发器
  - **则**：发送通知消息
    - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a notification only for the back door" %}

{% example %}
automation: |
  alias: "Hallway light and back door notification"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
      id: front_door_opened
    - trigger: state
      entity_id: binary_sensor.back_door
      to: "on"
      id: back_door_opened
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
    - if:
        - condition: trigger
          id: back_door_opened
      then:
        - action: notify.send_message
          target:
            entity_id: notify.my_device
          data:
            message: "The back door was opened."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
