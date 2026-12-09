---
title: "位于地理位置区域中"
condition: zone.in_zone
domain: zone
description: "测试一个或多个人或设备追踪器是否位于某个地理位置区域中。"
related_conditions:
  - zone.not_in_zone
  - zone.occupancy_is_detected
---

当所选的人或设备追踪器位于所选的地理位置区域中时，**位于地理位置区域中**条件通过。使用它可以让自动化仅在某人在家、在工作地点，或在与该自动化相关的其他地理位置区域中时才继续执行。

当目标包含多个人或设备追踪器时，**检查时机**选项控制是有一个匹配目标即可，还是所有所选目标都必须位于该地理位置区域中。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **位于地理位置区域中**。
5. 选择要检查的内容。在 **按目标** 下，选择一个或多个人或设备追踪器。
6. 在 **地理位置区域** 下，选择要对照检查的地理位置区域。
7. 如果选择了多个目标，在 **检查时机** 下，选择 **任意** 或 **全部**。
8. 在 **至少持续** 下，可以设置目标必须在地理位置区域中停留多长时间后条件才通过。保持为零则条件立即通过。
9. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Zone:
  description: 要对照测试的地理位置区域。
  required: true
Check when:
  description: 选择 **任意** 表示只要至少一个所选目标位于该地理位置区域中即通过，或选择 **全部** 表示只有所有所选目标都位于该地理位置区域中才通过。默认为 **任意**。
  required: false
For at least:
  description: 目标必须在地理位置区域中停留多长时间后条件才通过。默认为零，即立即通过。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `zone.in_zone`。一个基本示例如下：

{% example %}
condition: |
  condition: zone.in_zone
  target:
    entity_id: person.nina
  options:
    zone: zone.home
{% endexample %}

当 `person.nina` 位于 `zone.home` 中时，此条件通过。

### YAML 中的选项

{% options_yaml %}
zone:
  description: 要对照测试的地理位置区域。
  required: true
  type: string
behavior:
  description: 当目标包含多个人或设备追踪器时，控制结果的组合方式。接受 `any` 或 `all`。
  required: false
  type: string
  default: any
for:
  description: 目标必须在地理位置区域中停留多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的人或设备追踪器。

- **实体（entity）**：一个特定的人或设备追踪器实体，例如 `person.nina` 或 `device_tracker.phone`。
- **设备（device）**：属于某个设备的所有匹配的人或设备追踪器实体。
- **区域（area）**：某个房间或区域中的所有匹配的人或设备追踪器实体。
- **楼层**：某个楼层上的所有匹配的人或设备追踪器实体。
- **标签**：共享某个标签的所有匹配的人或设备追踪器实体。

你也可以在一个条件中选择不同的目标类型。

### 多个目标时的行为

当目标包含多个人或设备追踪器时，**检查时机**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个所选的人或设备追踪器位于该地理位置区域中，条件即通过。
- **全部**：只有所有所选的人或设备追踪器都位于该地理位置区域中时，条件才通过。

## 了解更多

- 此条件使用人和设备追踪器实体报告的 `in_zones` 属性。
{% include conditions/unavailable_targets.md entities="people and device trackers" %}
- 要检查相反的状态，请使用[不在地理位置区域中](/home-assistant/conditions/zone.not_in_zone/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当 Nina 在家时解锁侧门

当前门门磁传感器打开时，此自动化仅在 Nina 已经位于家庭地理位置区域中时才解锁侧门。

- **触发器**：状态改变
  - **目标**：前门门磁传感器（`binary_sensor.front_door`）
  - **到**：On
- **条件**：位于地理位置区域中
  - **目标**：Nina（`person.nina`）
  - **地理位置区域**：Home（`zone.home`）
- **动作**：解锁锁
  - **目标**：侧门（`lock.side_door`）

{% details "仅当 Nina 在家时解锁侧门的 YAML 示例" %}

{% example %}
automation: |
  alias: "Unlock the side door when Nina is home"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  conditions:
    - condition: zone.in_zone
      target:
        entity_id: person.nina
      options:
        zone: zone.home
  actions:
    - action: lock.unlock
      target:
        entity_id: lock.side_door
{% endexample %}

{% enddetails %}

### 自动化：当所有人都在工作地点时发送提醒

在 09:00，如果两个所选的人都位于工作地理位置区域中，此自动化会发送一条提醒。

- **触发器**：时间
  - **在时间**：`09:00`
- **条件**：位于地理位置区域中
  - **目标**：Nina 和 Alex
  - **地理位置区域**：Work（`zone.work`）
  - **检查时机**：全部
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "当所有人都在工作地点时发送提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Send a reminder when everyone is at work"
  triggers:
    - trigger: time
      at: "09:00:00"
  conditions:
    - condition: zone.in_zone
      target:
        entity_id:
          - person.nina
          - person.alex
      options:
        zone: zone.work
        behavior: all
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Everyone is at work."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
