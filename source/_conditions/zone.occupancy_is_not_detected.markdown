---
title: "地理区域（zone）未检测到有人占用"
condition: zone.occupancy_is_not_detected
domain: zone
description: "测试一个或多个地理区域是否无人。"
related_conditions:
  - zone.occupancy_is_detected
  - zone.not_in_zone
---

当所选地理区域为空时，**地理区域（zone）未检测到有人占用**条件通过。使用它可以让自动化仅在没有人在某个地理区域内时继续执行。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **并且如果** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **地理区域（zone）未检测到有人占用**。
5. 在 **地理区域** 下，选择要检查的地理区域。
6. 在 **至少持续** 下，你可以设置该地理区域必须已空置多长时间条件才通过。保持为零则条件立即通过。
7. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Zone:
  description: 要监控的地理区域。
  required: true
For at least:
  description: 该地理区域必须已空置多长时间条件才通过。默认为零，即立即通过。
  required: false
{% endoptions_ui %}

{% include conditions/yaml_header.md %}

在 YAML 中，此条件写作 `zone.occupancy_is_not_detected`。一个基本示例如下：

{% example %}
condition: |
  condition: zone.occupancy_is_not_detected
  options:
    zone: zone.home
{% endexample %}

当 `zone.home` 为空时通过。

### YAML 中的选项

{% options_yaml %}
zone:
  description: 要监控的地理区域。
  required: true
  type: string
for:
  description: 该地理区域必须已空置多长时间条件才通过。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟和秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

## 了解更多

- 当地理区域的状态为 `0` 时，该区域为空。
- 如果地理区域状态为 `unknown` 或 `unavailable`，条件不通过。
- 要检查相反的状态，请使用[地理区域（zone）检测到有人占用](/home-assistant/conditions/zone.occupancy_is_detected/)。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：仅当家中无人时运行扫地机器人

在 10:00，如果家庭地理区域为空，此自动化启动机器人吸尘器。

- **触发器**：时间
  - **时间**：`10:00`
- **条件**：地理区域（zone）未检测到有人占用
  - **地理区域**：Home（`zone.home`）
- **动作**：启动吸尘器
  - **目标**：楼下吸尘器（`vacuum.downstairs`）

{% details "仅当家中无人时运行吸尘器的 YAML 示例" %}

{% example %}
automation: |
  alias: "Run the vacuum when home is empty"
  triggers:
    - trigger: time
      at: "10:00:00"
  conditions:
    - condition: zone.occupancy_is_not_detected
      options:
        zone: zone.home
  actions:
    - action: vacuum.start
      target:
        entity_id: vacuum.downstairs
{% endexample %}

{% enddetails %}

### 自动化：日出后如果家中无人则关闭门廊灯

在日出时，如果家庭地理区域为空，此自动化关闭门廊灯。

- **触发器**：日出
- **条件**：地理区域（zone）未检测到有人占用
  - **地理区域**：Home（`zone.home`）
- **动作**：关闭灯
  - **目标**：门廊灯（`light.porch`）

{% details "日出后如果家中无人则关闭门廊灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn off the porch light after sunrise if home is empty"
  triggers:
    - trigger: sun.sunrise
  conditions:
    - condition: zone.occupancy_is_not_detected
      options:
        zone: zone.home
  actions:
    - action: light.turn_off
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
