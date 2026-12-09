---
title: "自动化目标：实体、设备、区域、楼层和标签"
description: "在自动化中使用区域、楼层、标签和设备作为目标。了解目标涵盖哪些实体、如何排除其中部分实体，以及当目标涵盖多个实体时触发器和条件如何反应。"
related:
  - docs: /docs/automation/basics/
    title: 了解自动化
  - docs: /docs/automation/trigger/
    title: 自动化触发器
  - docs: /docs/automation/condition/
    title: 自动化条件
  - docs: /docs/automation/action/
    title: 自动化和脚本中的动作
  - docs: /docs/organizing/
    title: 对你的资产进行分组
---

目标是 {% term trigger %}、{% term condition %} 或 {% term action %} 所操作的对象，适用于 {% term automations %} 和 {% term scripts %}。触发器监视其目标的变化，条件检查其目标的 {% term state %}，动作控制其目标。例如，**Light turned on** 触发器在目标灯打开时作出反应，而 **Turn on light** 动作会打开目标灯。

目标可以是单个 {% term entity %}，也可以是一组实体，例如某个 {% term area %} 中的所有灯，比如你家里的一个房间。Home Assistant 会为你找出匹配的实体。

## 目标的类型

你可以在触发器、条件或动作中使用一个或多个目标。你还可以组合不同的目标类型，例如一个实体和整个区域。

- **实体**：那一个实体，例如走廊的灯。
- **设备**：该 {% term device %} 的匹配实体。如果该设备有[子设备](/home-assistant/docs/configuration/customizing-entities/#parent-and-child-devices)，例如插线板上的插座，它们的匹配实体也属于该目标。
- **区域**：该区域中的匹配实体。
- **楼层**：该 {% term floor %} 上所有区域中的匹配实体。
- **标签**：带有该 {% term label %} 的匹配实体。如果标签在设备或区域上，则该设备或区域的匹配实体也属于该目标。

## 属于目标的实体

当目标是设备、区域、楼层或标签时，并非属于它的每个实体都是目标的一部分。只有同时满足以下两个条件，实体才属于目标：

- 它属于你选择的设备、区域、楼层或标签。
- 触发器、条件或动作能够操作它。

例如，以客厅区域为目标的 **Light turned on** 触发器会监视客厅中的所有灯。

实体属于某个区域，只要满足以下条件之一：

- 该实体被分配到了该区域。
- 该实体的设备在该区域中，且该实体自身没有区域。

要了解如何将设备和实体分配到区域，请参阅[对你的资产进行分组](/home-assistant/docs/organizing/)。

如果你直接选择了一个实体，它始终是目标的一部分，即使它是下一节中列出的实体之一。

## 不属于目标的实体

有些实体不属于目标，即使它们属于你选择的设备、区域、楼层或标签。

以下实体因为触发器、条件或动作所操作的对象而不属于目标：

- 不同类型的实体。例如，对于 **Light turned on**，房间里的开关和传感器不属于目标；对于 **Window opened**，门传感器不属于目标，因为触发器会检查设备类别。
- 对于触发器和条件，[旧式分组](/home-assistant/integrations/group/#old-style-groups)的成员。这些是在 YAML 中设置的分组，其实体 ID 以 `group.` 开头，例如 `group.downstairs_lights`。

以下实体因为其设置方式而不属于目标：

- 当你以设备的区域为目标时，被你分配到与其设备不同区域的实体。这些实体只属于它们自己的区域。
- [隐藏实体](/home-assistant/docs/configuration/customizing-entities/#hidden-entities)。例如，如果某个动作打开客厅中的所有灯，该房间中隐藏的灯将保持关闭。要隐藏或显示实体，请参阅[隐藏实体](/home-assistant/docs/configuration/customizing-entities/#hiding-an-entity)。
- 配置和诊断实体，例如固件更新或设备的信号强度。如果你把标签放在实体本身上并以该标签为目标，则该实体属于目标。
  - 电池触发器和条件是例外，例如 [Battery became low](/home-assistant/triggers/battery.became_low/) 和 [Battery is low](/home-assistant/conditions/battery.is_low/)。它们包含配置和诊断实体，因为许多设备将电池显示为诊断实体。

## 目标保持最新

Home Assistant 会保持目标中的实体为最新状态。如果你选择了一个区域作为目标，之后向该区域添加了一盏灯，这盏灯会立即成为目标的一部分。你无需编辑自动化。

## 排除目标

有时目标比你想要的范围更广。例如，你想打开一楼的所有灯，但排除厨房里的灯。你可以从触发器、条件或动作的目标中排除实体、设备、区域、楼层和标签。

- 要排除未显示在目标中的内容，请在 **Targets** 下选择 **Exclude target**，然后选择要排除的内容。例如，选择一个标签以排除所有带有该标签的实体。
- 要排除目标涵盖的部分实体，请打开目标的详细信息，清除要排除项的复选框，然后选择 **Apply**。要重新包含它们，请再次选中复选框并选择 **Apply**。

每个排除项都列在它所排除的目标下方，并显示它移除的实体数量。排除项适用于所有目标。如果某个排除项在目标中没有匹配到任何内容，它将不起作用，并会列在 **Exclusions with no effect** 下，你可以在那里将其移除。

排除项与目标一样保持最新。如果你排除了一个区域，之后向该区域添加了一盏灯，这盏灯也会被排除。被区域、设备、楼层或标签排除的实体无法再被单独重新包含。对于其排除项同时也排除了另一个目标中实体的实体，也是如此。要重新包含它，请移除该排除项。

如果你排除一个 {% term group %}，只有分组实体会被排除，其成员不会被排除。
如果你排除一个[旧式分组](/home-assistant/integrations/group/#old-style-groups)，例如 `group.downstairs_lights`：

- 在动作中：分组实体及其成员以及嵌套在其中的任何分组都会被排除。
- 在触发器和条件中：只有分组实体会被排除，其成员不会被排除。请单独排除其成员、它们的区域或它们的标签。

## 当目标涵盖多个实体时

当目标涵盖多个实体时，你可以决定触发器或条件如何组合它们。**Trigger when** 和 **Condition passes if** 选项仅在目标涵盖多个实体时显示。

### 触发器：Each、First 和 All

在 **Trigger when** 下，选择以下选项之一：

- **Each**（默认）：每当其中一个目标发生该变化时，触发器都会作出反应。例如，如果三盏灯打开，自动化会启动三次。
- **First**：当第一个目标发生该变化时，触发器作出反应。只有在所有目标都不再处于该状态后，它才会再次作出反应。例如，当客厅中第一盏灯打开时自动化启动，并且直到所有灯都关闭后才会再次启动。
- **All**：当最后一个目标发生该变化时，触发器作出反应，此时所有目标都处于该状态。例如，当最后一扇窗户关闭时自动化启动。

对于 **First** 和 **All**，Home Assistant 会跳过处于 **Unavailable** 或 **Unknown** 状态的目标。大多数触发器在目标从 **Unavailable** 或 **Unknown** 恢复时也不会作出反应。详情请参阅[触发器中不可用和未知状态的行为](/home-assistant/docs/automation/trigger/#unavailable-and-unknown-state-behavior-in-triggers)。

如果触发器设置了 **For at least** 持续时间，则只有在该变化持续了那么久之后它才会作出反应。Home Assistant 按如下方式计时：

- 使用 **Each** 时，它会为每个目标分别计时。
- 使用 **First** 和 **All** 时，它会为目标涵盖的所有实体统一计时一次。
- 重启 Home Assistant 或重新加载自动化会停止计时。
- 重启或重新加载后，只有当目标再次发生变化时才会重新开始计时，即使目标仍处于新状态。详情请参阅[自动化如何对变化作出反应](/home-assistant/docs/automation/how-automations-react-to-changes/#what-counts-as-a-change)。

当自动化启动时，触发器数据描述的是发生该变化的那一个实体，而不是整个目标。例如，`trigger.entity_id` 是打开的那盏灯，`trigger.from_state` 和 `trigger.to_state` 是该灯在变化前后的状态。要了解如何使用这些数据，请参阅[模板中的触发器数据](/home-assistant/docs/automation/trigger-data/)。

### 条件：Any 和 All

在 **Condition passes if** 下，选择以下选项之一：

- **Any**（默认）：只要至少一个目标处于该状态，条件即通过。例如，客厅中至少有一盏灯是开着的。
- **All**：只有所有目标都处于该状态，条件才通过。例如，所有窗户都已关闭。

处于 **Unavailable** 或 **Unknown** 状态的目标不计入。如果所有目标都是 **Unavailable** 或 **Unknown**，**Any** 失败而 **All** 通过。例如，如果卧室中所有窗户传感器都处于 **Unavailable** 状态（因为它们的网关离线），使用 **All** 的 **Window is closed** 会通过，即使 Home Assistant 无法判断窗户是否关闭。

**Any** 和 **All** 组合的是一个条件的目标。要组合不同的条件，请使用 [**And**](/home-assistant/conditions/and/) 和 [**Or**](/home-assistant/conditions/or/) 条件。例如，要检查灯是否打开或门是否打开，请添加一个包含这两个条件的 **Or** 条件。

### 动作

动作会控制其所有目标。例如，如果 **Turn on light** 以一个区域为目标，该区域中的所有灯都会打开。详情请参阅[动作目标](/home-assistant/docs/automation/action/#action-targets)。

#### 在 YAML 中以所有实体或无实体为目标

在 YAML 中，动作还接受 `entity_id` 的两个特殊值：

- `all`：动作可以控制的所有可用实体。例如，`light.turn_off` 配合 `entity_id: all` 会关闭所有灯。
- `none`：无实体。这在有时没有目标的模板中很有用。你也可以将 `none` 用于 `device_id`、`area_id`、`floor_id` 和 `label_id`。

触发器和条件不支持 `all` 或 `none`。

## YAML 中的目标

在 {% term YAML %} 中，在 `target` 下输入目标。使用以下一个或多个键：`entity_id`、`device_id`、`area_id`、`floor_id` 和 `label_id`。每个键可以包含单个 ID 或 ID 列表。请使用 ID，而不是名称。

要排除目标，请在 `target` 中添加一个 `exclude` 块。它使用与目标相同的键，但不能使用 `all` 或 `none`，也不能包含另一个 `exclude` 块。单独的 `exclude` 块不是有效的目标。

对于触发器，在 `options` 下使用 `behavior` 设置 **Trigger when**。取值为 `each`、`first` 和 `all`。对于条件，以相同方式设置 **Condition passes if**。取值为 `any` 和 `all`。

以下自动化在客厅中第一盏灯打开时作出反应。如果楼上所有灯都关闭，它会打开走廊的灯。

{% example %}
automation: |
  alias: "Hallway on when living room lights up"
  triggers:
    - trigger: light.turned_on
      target:
        area_id: living_room
      options:
        behavior: first
  conditions:
    - condition: light.is_off
      target:
        floor_id: upstairs
      options:
        behavior: all
  actions:
    - action: light.turn_on
      target:
        area_id: hallway
{% endexample %}

以下动作会打开一楼的所有灯，但排除厨房里的灯以及带有 **Night light** 标签的灯：

{% example %}
action: |
  action: light.turn_on
  target:
    floor_id: ground_floor
    exclude:
      area_id: kitchen
      label_id: night_light
{% endexample %}
