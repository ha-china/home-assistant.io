---
title: "进入地理位置区域"
trigger: zone.entered
domain: zone
description: "当一个或多个人员或设备追踪器进入某个地理位置区域（zone）时触发。"
related_triggers:
  - zone.left
  - zone.occupancy_detected
---

**进入地理位置区域**（Zone entered）触发器在人员或设备追踪器进入所选地理位置区域时触发。当有人到家、到达工作地点，或进入您用地理位置区域追踪的其他地点时，可用它来启动自动化。

当您指定多个人员或设备追踪器时，**触发时机**选项可控制自动化是针对每次到达都运行、仅在第一次到达时运行，还是仅在所有所选目标都进入该区域后运行。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**进入地理位置区域**。
5. 选择要监控的对象。在**按目标**下，选择一个或多个人员或设备追踪器。
6. 在**地理位置区域**下，选择要监控的地理位置区域。
7. 在**触发时机**下（参见[行为](#behavior-with-multiple-targets)），选择**每个**、**第一个**或**全部**。
8. 在**至少持续**下，您可以设置目标必须在区域内停留多长时间后触发器才触发。保持为零则立即触发。
9. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Zone:
  description: 要触发所在的地理位置区域。
  required: true
Trigger when:
  description: 选择**每个**表示任何所选目标每次进入该区域时都触发，**第一个**表示仅在第一个所选目标进入该区域时触发，或**全部**表示仅在所有所选目标都进入该区域后触发。默认为**每个**。
  required: false
For at least:
  description: 目标必须在区域内停留多长时间后触发器才触发。默认为零，即立即触发。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `zone.entered`。一个基本示例如下：

{% example %}
trigger: |
  trigger: zone.entered
  target:
    entity_id: person.nina
  options:
    zone: zone.work
{% endexample %}

当 `person.nina` 进入 `zone.work` 时触发。

### YAML 中的选项

{% options_yaml %}
zone:
  description: 要触发所在的地理位置区域。
  required: true
  type: string
behavior:
  description: 当指定了多个人员或设备追踪器时，控制触发器何时触发。接受 `each`、`first` 或 `all`。
  required: false
  type: string
  default: each
for:
  description: 目标必须在区域内停留多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟、秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

<a id="targets"></a>
<a id="targets-of-the-trigger"></a>

## 触发器的目标

此触发器需要一个目标。目标是 Home Assistant 将要监控的人员或设备追踪器。

- **实体**：某个特定的人员或设备追踪器实体，例如 `person.nina` 或 `device_tracker.phone`。
- **设备**：属于某个设备的所有匹配的人员或设备追踪器实体。
- **区域**：某个房间或区域中的所有匹配的人员或设备追踪器实体。
- **楼层**：某个楼层上的所有匹配的人员或设备追踪器实体。
- **标签**：共享某个标签的所有匹配的人员或设备追踪器实体。

您也可以在一个触发器中选择不同的目标类型。

{% include triggers/behavior.md %}

## 温馨提示

- 此触发器使用人员和设备追踪器实体报告的 `in_zones` 属性。
- 如果所选人员或设备追踪器的状态为 `unknown` 或 `unavailable`，Home Assistant 不会将该状态视为进入地理位置区域。
- 若要在目标离开同一地理位置区域时做出反应，请使用[离开地理位置区域](/home-assistant/triggers/zone.left/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：Nina 到达工作地点时通知

当 Nina 进入工作地理位置区域时，此自动化会向您的手机发送通知。

- **触发器**：进入地理位置区域
  - **目标**：Nina（`person.nina`）
  - **地理位置区域**：Work（`zone.work`）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a work arrival notification" %}

{% example %}
automation: |
  alias: "Notify when Nina arrives at work"
  triggers:
    - trigger: zone.entered
      target:
        entity_id: person.nina
      options:
        zone: zone.work
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Nina arrived at work."
{% endexample %}

{% enddetails %}

### 自动化：任何人到家时打开走廊灯

当日落后第一个所选人员进入家庭地理位置区域时，此自动化会打开走廊灯。

- **触发器**：进入地理位置区域
  - **目标**：Nina 和 Alex
  - **地理位置区域**：Home（`zone.home`）
  - **触发时机**：第一个
- **条件**：太阳位于地平线以下
- **动作**：打开灯
  - **目标**：走廊灯（`light.hallway`）

{% details "YAML example for turning on the hallway light when someone gets home" %}

{% example %}
automation: |
  alias: "Turn on the hallway light when someone gets home"
  triggers:
    - trigger: zone.entered
      target:
        entity_id:
          - person.nina
          - person.alex
      options:
        zone: zone.home
        behavior: first
  conditions:
    - condition: sun
      after: sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.hallway
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
