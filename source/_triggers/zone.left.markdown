---
title: "离开地理位置区域"
trigger: zone.left
domain: zone
description: "当一个或多个人员或设备跟踪器离开某个地理位置区域（zone）时触发。"
related_triggers:
  - zone.entered
  - zone.occupancy_cleared
---

当人员或设备跟踪器离开所选的地理位置区域时，**离开地理位置区域**（Zone left）触发器会被触发。当有人离开家、离开工作地点，或离开您跟踪的其他区域时，可以使用它来启动自动化。

当您指定多个人员或设备跟踪器时，**触发时机**（Trigger when）选项用于控制自动化是针对每次离开都运行、仅在第一次离开时运行，还是在所有所选目标都离开该区域后才运行。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Zone left**。
5. 选择您要监控的对象。在 **By target** 下，选择一个或多个人员或设备跟踪器。
6. 在 **Zone** 下，选择要监控的区域。
7. 在 **Trigger when** 下（参见[行为](#behavior-with-multiple-targets)），选择 **Each**、**First** 或 **All**。
8. 在 **For at least** 下，您可以设置目标必须在区域外停留多长时间后触发器才会触发。保持为零则立即触发。
9. 选择 **Save**。

### 用户界面中的选项

{% options_ui %}
Zone:
  description: 要触发所在的地理位置区域。
  required: true
Trigger when:
  description: 选择 **Each** 表示每次任何所选目标离开该区域时都触发，**First** 表示仅在第一个所选目标离开该区域时触发，或 **All** 表示仅在所有所选目标都离开该区域后才触发。默认值为 **Each**。
  required: false
For at least:
  description: 目标必须在区域外停留多长时间后触发器才会触发。默认值为零，即立即触发。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `zone.left`。一个基本示例如下：

{% example %}
trigger: |
  trigger: zone.left
  target:
    entity_id: person.nina
  options:
    zone: zone.home
{% endexample %}

当 `person.nina` 离开 `zone.home` 时会触发。

### YAML 中的选项

{% options_yaml %}
zone:
  description: 要触发所在的地理位置区域。
  required: true
  type: string
behavior:
  description: 当指定了多个人员或设备跟踪器时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: 目标必须在区域外停留多长时间后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监控的人员或设备跟踪器。

- **实体（Entity）**：某个特定的人员或设备跟踪器实体，例如 `person.nina` 或 `device_tracker.phone`。
- **设备（Device）**：属于某个设备的所有匹配的人员或设备跟踪器实体。
- **区域（Area）**：某个房间或区域中的所有匹配的人员或设备跟踪器实体。
- **楼层（Floor）**：某个楼层上的所有匹配的人员或设备跟踪器实体。
- **标签（Label）**：共享某个标签的所有匹配的人员或设备跟踪器实体。

您也可以在一个触发器中选择不同的目标类型。

{% include triggers/behavior.md %}

## 小贴士

- 此触发器使用人员和设备跟踪器实体报告的 `in_zones` 属性。
- 如果所选的人员或设备跟踪器处于 `unknown` 或 `unavailable` 状态，Home Assistant 不会将该状态视为离开区域。
- 若要在目标进入同一区域时做出反应，请使用[进入地理位置区域](/home-assistant/triggers/zone.entered/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：当所有人都离开家时锁上前门

当所有所选人员离开家庭区域 5 分钟后，此自动化会锁上前门。

- **触发器**：Zone left
  - **目标**：Nina 和 Alex
  - **区域**：Home（`zone.home`）
  - **触发时机**：All
  - **至少持续**：5 分钟
- **动作**：Lock lock
  - **目标**：Front door（`lock.front_door`）

{% details "YAML example for locking the front door when everyone leaves" %}

{% example %}
automation: |
  alias: "Lock the front door when everyone leaves"
  triggers:
    - trigger: zone.left
      target:
        entity_id:
          - person.nina
          - person.alex
      options:
        zone: zone.home
        behavior: all
        for: "00:05:00"
  actions:
    - action: lock.lock
      target:
        entity_id: lock.front_door
{% endexample %}

{% enddetails %}

### 自动化：当手机离开学校时发送通知

当被跟踪的手机离开学校区域时，此自动化会发送通知。

- **触发器**：Zone left
  - **目标**：Phone（`device_tracker.phone`）
  - **区域**：School（`zone.school`）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a school departure notification" %}

{% example %}
automation: |
  alias: "Notify when a phone leaves school"
  triggers:
    - trigger: zone.left
      target:
        entity_id: device_tracker.phone
      options:
        zone: zone.school
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The tracked phone left school."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
