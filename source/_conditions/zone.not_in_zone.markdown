---
title: "不在地理位置区域中"
condition: zone.not_in_zone
domain: zone
description: "测试一个或多个人员或设备跟踪器是否不在某个地理位置区域中。"
related_conditions:
  - zone.in_zone
  - zone.occupancy_is_not_detected
---

当所选人员或设备跟踪器（device tracker）位于所选地理位置区域（zone）之外时，**不在地理位置区域中**条件通过。使用它可以让自动化仅在某个人离家、离开工作地点，或位于对该自动化重要的其他区域之外时才继续执行。

当您针对多个人员或设备跟踪器时，**检查时机**选项控制是一个匹配目标就足够，还是所有所选目标都必须在区域之外。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**并且如果**部分，选择**添加条件**。
4. 在搜索框中搜索并选择**不在地理位置区域中**。
5. 选择要检查的内容。在**按目标**下，选择一个或多个人员或设备跟踪器。
6. 在**地理位置区域**下，选择要对照检查的区域。
7. 如果您选择了多个目标，在**检查时机**下，选择**任意**或**全部**。
8. 在**至少持续**下，您可以设置目标必须在区域外多长时间后条件才通过。保持为零则条件立即通过。
9. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Zone:
  description: 要对照测试的地理位置区域。
  required: true
Check when:
  description: 选择**任意**表示只要至少一个所选目标在区域外即通过，或选择**全部**表示只有当所有所选目标都在区域外时才通过。默认为**任意**。
  required: false
For at least:
  description: 目标必须在区域外多长时间后条件才通过。默认为零，即立即通过。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `zone.not_in_zone`。一个基本示例如下：

{% example %}
condition: |
  condition: zone.not_in_zone
  target:
    entity_id: person.nina
  options:
    zone: zone.home
{% endexample %}

当 `person.nina` 不在 `zone.home` 中时，此条件通过。

### YAML 中的选项

{% options_yaml %}
zone:
  description: 要对照测试的地理位置区域。
  required: true
  type: string
behavior:
  description: 当针对多个人员或设备跟踪器时，控制结果的组合方式。接受 `any` 或 `all`。
  required: false
  type: string
  default: any
for:
  description: 目标必须在区域外多长时间后条件才通过。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

<a id="targets"></a>
<a id="targets-of-the-condition"></a>

## 条件的目标

此条件需要一个目标。目标是 Home Assistant 将要检查的人员或设备跟踪器。

- **实体（entity）**：一个特定的人员或设备跟踪器实体，例如 `person.nina` 或 `device_tracker.phone`。
- **设备（device）**：属于某个设备的所有匹配的人员或设备跟踪器实体。
- **区域（area）**：某个房间或区域中的所有匹配的人员或设备跟踪器实体。
- **楼层（floor）**：某个楼层上的所有匹配的人员或设备跟踪器实体。
- **标签（label）**：共享某个标签的所有匹配的人员或设备跟踪器实体。

您也可以在一个条件中选择不同的目标类型。

### 多个目标时的行为

当您针对多个人员或设备跟踪器时，**检查时机**选项控制结果的组合方式：

- **任意**（默认）：只要至少一个所选人员或设备跟踪器在区域外，条件即通过。
- **全部**：只有当所有所选人员或设备跟踪器都在区域外时，条件才通过。

## 了解更多

- 此条件使用人员和设备跟踪器实体报告的 `in_zones` 属性。
{% include conditions/unavailable_targets.md entities="people and device trackers" %}
- 要检查相反的状态，请使用[在地理位置区域中](/home-assistant/conditions/zone.in_zone/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：当 Nina 不在家时关闭办公室风扇

当家庭区域变为空时，如果 Nina 不在家庭区域中，此自动化会关闭办公室风扇。

- **触发器**：区域占用已清除
  - **地理位置区域**：Home（`zone.home`）
- **条件**：不在地理位置区域中
  - **目标**：Nina（`person.nina`）
  - **地理位置区域**：Home（`zone.home`）
- **动作**：关闭风扇
  - **目标**：办公室风扇（`fan.office`）

{% details "当 Nina 不在家时关闭办公室风扇的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the office fan when Nina is not home"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  conditions:
    - condition: zone.not_in_zone
      target:
        entity_id: person.nina
      options:
        zone: zone.home
  actions:
    - action: fan.turn_off
      target:
        entity_id: fan.office
{% endexample %}

{% enddetails %}

### 自动化：早上手机不在学校时发送通知

在 08:30，如果被跟踪的手机不在学校区域中，此自动化会发送通知。

- **触发器**：时间
  - **在时间**：`08:30`
- **条件**：不在地理位置区域中
  - **目标**：手机（`device_tracker.phone`）
  - **地理位置区域**：School（`zone.school`）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "手机不在学校时发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify if a phone is not at school"
  triggers:
    - trigger: time
      at: "08:30:00"
  conditions:
    - condition: zone.not_in_zone
      target:
        entity_id: device_tracker.phone
      options:
        zone: zone.school
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The tracked phone is not at school."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
