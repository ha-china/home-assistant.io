---
title: "地理位置区域无人占用"
trigger: zone.occupancy_cleared
domain: zone
description: "当一个或多个地理位置区域（zone）从有人占用变为无人占用时触发。"
related_triggers:
  - zone.occupancy_detected
  - zone.left
---

**地理区域无人占用**触发器在所选地理区域从有人占用变为空置时触发。当自动化需要在所有人都离开某个地方之后运行时，可以使用它，而无需在触发器中逐一列出每个人或每个设备跟踪器。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Zone occupancy cleared**。
5. 在 **Zone** 下，选择要监控的地理区域。
6. 在 **For at least** 下，可以设置该区域必须保持空置多长时间后触发器才触发。保持为零则立即触发。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Zone:
  description: 要监控的地理区域。
  required: true
For at least:
  description: 该区域必须保持空置多长时间后触发器才触发。默认为零，即立即触发。
  required: false
{% endoptions_ui %}

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `zone.occupancy_cleared`。一个基本示例如下：

{% example %}
trigger: |
  trigger: zone.occupancy_cleared
  options:
    zone: zone.home
{% endexample %}

当 `zone.home` 从有人占用变为空置时触发。

### YAML 中的选项

{% options_yaml %}
zone:
  description: 要监控的地理区域。
  required: true
  type: string
for:
  description: 该区域必须保持空置多长时间后触发器才触发。接受 `HH:MM:SS` 格式的时长字符串，或以小时、分钟、秒表示的时间段映射。有关所有可接受格式的列表，请参阅[自动化和脚本中的时长](/home-assistant/docs/automation/durations/)。
  required: false
  type: [string, integer, map]
  default: "00:00:00"
{% endoptions_yaml %}

## 了解更多

- 当地理区域的状态为 `0` 时，该区域为空置。
- 如果地理区域的状态为 `unknown` 或 `unavailable`，Home Assistant 不会将该区域视为空置。
- 此触发器在地理区域从有人占用变为空置时触发。区域保持空置期间不会再次触发。
- 若要在地理区域变为有人占用时做出反应，请使用[地理区域有人占用](/home-assistant/triggers/zone.occupancy_detected/)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：家中无人时关闭办公室风扇

当家庭地理区域空置 5 分钟后，此自动化会关闭办公室风扇。

- **触发器**：Zone occupancy cleared
  - **Zone**：Home（`zone.home`）
  - **For at least**：5 分钟
- **动作**：关闭风扇
  - **目标**：办公室风扇（`fan.office`）

{% details "YAML example for turning off the office fan when home is empty" %}

{% example %}
automation: |
  alias: "Turn off the office fan when home is empty"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
        for: "00:05:00"
  actions:
    - action: fan.turn_off
      target:
        entity_id: fan.office
{% endexample %}

{% enddetails %}

### 自动化：所有人离开后关闭门廊灯

当家庭地理区域在日出后变为空置时，此自动化会关闭门廊灯。

- **触发器**：Zone occupancy cleared
  - **Zone**：Home（`zone.home`）
- **条件**：太阳位于地平线之上
- **动作**：关闭灯
  - **目标**：门廊灯（`light.porch`）

{% details "YAML example for turning off the porch light after everyone leaves" %}

{% example %}
automation: |
  alias: "Turn off the porch light after everyone leaves"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
  conditions:
    - condition: sun
      before: sunset
      after: sunrise
  actions:
    - action: light.turn_off
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
