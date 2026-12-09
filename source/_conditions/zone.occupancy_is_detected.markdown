---
title: "检测到地理区域有人"
condition: zone.occupancy_is_detected
domain: zone
description: "测试一个或多个地理区域是否有人。"
related_conditions:
  - zone.occupancy_is_not_detected
  - zone.in_zone
---

当所选地理区域有人时，**检测到地理区域有人**条件通过。使用它可以让自动化仅在某地理区域内至少有一个人时才继续执行。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **检测到地理区域有人**。
5. 在 **地理区域** 下，选择要检查的地理区域。
6. 在 **至少持续** 下，你可以设置该地理区域必须已有人多长时间条件才通过。保持为零则条件立即通过。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Zone:
  description: 要监控的地理区域。
  required: true
For at least:
  description: 该地理区域必须已有人多长时间条件才通过。默认为零，即立即通过。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `zone.occupancy_is_detected`。一个基本示例如下：

{% example %}
condition: |
  condition: zone.occupancy_is_detected
  options:
    zone: zone.home
{% endexample %}

当 `zone.home` 有人时，此条件通过。

### YAML 中的选项

{% options_yaml %}
zone:
  description: 要监控的地理区域。
  required: true
  type: string
for:
  description: 该地理区域必须已有人多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

## 了解更多

- 当地理区域的状态为数字 `1` 或更高时，表示该区域有人。
- 如果地理区域状态为 `unknown` 或 `unavailable`，条件不通过。
- 要检查相反的状态，请使用[未检测到地理区域有人](/home-assistant/conditions/zone.occupancy_is_not_detected/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当有人在家时打开入口灯

当日落之后前门门磁传感器打开时，此自动化仅在家地理区域有人时才打开入口灯。

- **触发器**：状态改变
  - **目标**：前门门磁传感器（`binary_sensor.front_door`）
  - **到**：On
- **条件**：检测到地理区域有人
  - **地理区域**：Home（`zone.home`）
- **条件**：太阳已落山
- **动作**：打开灯
  - **目标**：入口灯（`light.entry`）

{% details "仅当有人在家时打开入口灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the entry light if someone is home"
  triggers:
    - trigger: state
      entity_id: binary_sensor.front_door
      to: "on"
  conditions:
    - condition: zone.occupancy_is_detected
      options:
        zone: zone.home
    - condition: sun.is_set
  actions:
    - action: light.turn_on
      target:
        entity_id: light.entry
{% endexample %}

{% enddetails %}

### 自动化：下班后如果办公室有人则发送消息

在 18:00，如果办公室地理区域有人，此自动化会发送通知。

- **触发器**：时间
  - **在时间**：`18:00`
- **条件**：检测到地理区域有人
  - **地理区域**：Office（`zone.office`）
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "下班后办公室有人通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify if the office is occupied after hours"
  triggers:
    - trigger: time
      at: "18:00:00"
  conditions:
    - condition: zone.occupancy_is_detected
      options:
        zone: zone.office
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The office zone is occupied after hours."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
