---
title: "地理位置区域"
condition: zone
domain: zone
description: "较旧的条件，用于测试人员、设备跟踪器或其他具有位置信息的实体是否位于某个地理位置区域（zone）中。"
related_conditions:
  - zone.in_zone
  - zone.not_in_zone
  - zone.occupancy_is_detected
---

**Zone** 条件用于检查人员、设备跟踪器或其他具有位置信息的 {% term entity %}（实体）是否位于某个[地理位置区域](/home-assistant/integrations/zone/)中。你可以在一个条件中检查多个实体和多个地理位置区域。例如，该条件可以检查 Sam 是在工作还是在健身房。

这是一个较旧的条件。当你选择**添加条件**时，它已不再出现在列表中，但使用它的自动化仍会继续工作。对于新的自动化，请使用 **Zone** 组中的条件，例如[是否在地理位置区域中](/home-assistant/conditions/zone.in_zone/)。本页面帮助你阅读和修改已经在使用 **Zone** 条件的自动化。

## 为新自动化选择地理位置区域条件

对于新的自动化，请改用以下条件：

- 人员或设备跟踪器是否在某个地理位置区域中：[是否在地理位置区域中](/home-assistant/conditions/zone.in_zone/)
  - 配合**至少持续**，它还可以检查他们在那里待了多久。
- 人员或设备跟踪器是否不在某个地理位置区域中：[是否不在地理位置区域中](/home-assistant/conditions/zone.not_in_zone/)
- 某个人或设备跟踪器是否在多个地理位置区域之一中：使用一个 **Or** 块，为每个地理位置区域添加一个[是否在地理位置区域中](/home-assistant/conditions/zone.in_zone/)条件
- 是否有人在某个地理位置区域中：[检测到地理位置区域有人占用](/home-assistant/conditions/zone.occupancy_is_detected/)
- 非人员或设备跟踪器的实体是否在某个地理位置区域中：没有更新的条件可以检查这一点。请继续在 YAML 中使用 **Zone** 条件。

## 在 UI 中编辑此条件

当你打开一个使用 **Zone** 条件的自动化时，编辑器会显示其选项：

{% options_ui %}
Entity with location:
  description: 要检查的人员、设备跟踪器或其他具有位置信息的实体。
  required: true
Zone:
  description: 实体必须位于的地理位置区域。
  required: true
{% endoptions_ui %}

编辑器只显示一个实体和一个地理位置区域。要检查多个实体或地理位置区域，请在 YAML 中编辑该条件。

要切换到更新的条件，请删除 **Zone** 条件，然后从 **Zone** 组中添加一个。

{% include conditions/yaml_header.md %}

在 YAML 中，该条件使用 `condition: zone`。一个基本示例如下：

{% example %}
condition: |
  condition: zone
  entity_id: person.sam
  zone: zone.home
{% endexample %}

当 Sam 在家时，此条件通过。

### YAML 中的选项

**Entity with location** 对应 `entity_id`，**Zone** 对应 `zone`。在 YAML 中，两者也都接受列表。

{% options_yaml %}
condition:
  description: 条件类型。对于此条件，请使用 `zone`。
  required: true
  type: string
entity_id:
  description: 要检查的实体或实体列表。请使用人员、设备跟踪器或其他具有 `latitude` 和 `longitude` 属性的实体。使用列表时，每个实体都必须位于其中一个地理位置区域中。
  required: true
  type: [string, list]
zone:
  description: 要检查的地理位置区域或地理位置区域列表。使用列表时，只要实体位于其中任意一个地理位置区域中，条件即通过。
  required: true
  type: [string, list]
{% endoptions_yaml %}

以下示例在 Sam 在工作或在健身房时通过：

{% example %}
condition: |
  condition: zone
  entity_id: person.sam
  zone:
    - zone.work
    - zone.gym
{% endexample %}

## 了解更多

- 使用多个实体时，只有当每个实体都位于其中一个地理位置区域中时，条件才通过。它们不必位于同一个地理位置区域中。
- 对于人员和设备跟踪器，该条件使用其 `in_zones` 属性中记录的所在地理位置区域。对于其他实体，以及没有该属性的设备跟踪器，它使用其 `latitude` 和 `longitude` 属性以及 GPS 精度。
- 如果实体不可用或未知，则不算作位于地理位置区域中，因此条件不会通过。
- 没有位置信息的人员不算作位于地理位置区域中。
- 如果地理位置区域或实体不存在，或者除人员以外的实体没有位置信息，则条件会因错误而失败。该错误会显示在追踪（trace）中。

## 示例

这些示例展示了使用 **Zone** 条件的自动化，以及在新自动化中应改用什么。

### 自动化：当门打开且 Sam 在家时打开走廊灯

当前门打开时，此自动化会打开走廊灯，但仅当 Sam 在家时才会执行。

- **触发器**：状态改变
  - **实体**：前门（`binary_sensor.front_door`）
  - **到**：打开
- **条件**：Zone
  - **具有位置的实体**：Sam（`person.sam`）
  - **地理位置区域**：家（`zone.home`）
- **动作**：打开灯
  - **目标**：走廊灯（`light.hallway`）

在新的自动化中，请改用[是否在地理位置区域中](/home-assistant/conditions/zone.in_zone/)。

{% details "Sam 在家时走廊灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Hallway light when the door opens and Sam is home"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  conditions:
    - condition: zone
      entity_id: person.sam
      zone: zone.home
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
{% endexample %}

{% enddetails %}

### 自动化：当 Sam 在工作或在健身房时提醒其购买食品杂货

在 17:00，此自动化会向 Sam 发送购买食品杂货的提醒，但仅当 Sam 在工作或在健身房时才会执行。此条件检查两个地理位置区域，因此需要用 YAML 编写。

在新的自动化中，请改用一个 **Or** 块，为每个地理位置区域添加一个[是否在地理位置区域中](/home-assistant/conditions/zone.in_zone/)条件。

{% details "食品杂货提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Grocery reminder after work or the gym"
  triggers:
    - trigger: time
      at: "17:00:00"
  conditions:
    - condition: zone
      entity_id: person.sam
      zone:
        - zone.work
        - zone.gym
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Don't forget to buy groceries on your way home."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
