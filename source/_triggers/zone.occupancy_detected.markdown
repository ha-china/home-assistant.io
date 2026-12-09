---
title: "地理位置区域有人被检测到"
trigger: zone.occupancy_detected
domain: zone
description: "当一个或多个地理位置区域变为有人时触发。"
related_triggers:
  - zone.occupancy_cleared
  - zone.entered
---

**地理位置区域有人被检测到**（Zone occupancy detected）触发器在所选地理位置区域从无人变为有人时触发。当自动化只需要知道该区域中现在至少有一个人，而不需要对每个特定的人或设备跟踪器做出反应时，可以使用它。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **当**（When）部分，选择 **添加触发器**。
4. 在搜索框中搜索并选择 **地理区域有人被检测到**。
5. 在 **地理区域** 下，选择要监控的地理区域。
6. 在 **至少持续** 下，你可以设置该区域必须保持有人多长时间后触发器才会触发。保持为零则立即触发。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Zone:
  description: 要监控的地理区域。
  required: true
For at least:
  description: 该区域必须保持有人多长时间后触发器才会触发。默认为零，即立即触发。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `zone.occupancy_detected`。一个基本示例如下：

{% example %}
trigger: |
  trigger: zone.occupancy_detected
  options:
    zone: zone.home
{% endexample %}

当 `zone.home` 从无人变为有人时触发。

### YAML 中的选项

{% options_yaml %}
zone:
  description: 要监控的地理区域。
  required: true
  type: string
for:
  description: 该区域必须保持有人多长时间后触发器才会触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

## 了解更多

- 当地理区域的状态为数字 `1` 或更高时，该区域被视为有人。
- 如果地理区域的状态为 `unknown` 或 `unavailable`，Home Assistant 不会将该区域视为有人。
- 此触发器在地理区域从无人变为有人时触发。当该区域保持有人状态时，不会再次触发。
- 要在地理区域变为无人时做出反应，请使用[地理区域无人](/home-assistant/triggers/zone.occupancy_cleared/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：夜间有人回家时打开门廊灯

当日落之后家庭地理区域变为有人时，此自动化会打开门廊灯。

- **触发器**：地理区域有人被检测到
  - **地理区域**：Home（`zone.home`）
- **条件**：太阳位于地平线以下
- **动作**：打开灯
  - **目标**：门廊灯（`light.porch`）

{% details "夜间有人回家时打开门廊灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the porch light when someone gets home"
  triggers:
    - trigger: zone.occupancy_detected
      options:
        zone: zone.home
  conditions:
    - condition: sun
      after: sunset
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

### 自动化：有人到达小屋时发送通知

当小屋地理区域变为有人时，此自动化会发送一条通知。

- **触发器**：地理区域有人被检测到
  - **地理区域**：Cabin（`zone.cabin`）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "小屋到达通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when someone arrives at the cabin"
  triggers:
    - trigger: zone.occupancy_detected
      options:
        zone: zone.cabin
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Someone arrived at the cabin."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
