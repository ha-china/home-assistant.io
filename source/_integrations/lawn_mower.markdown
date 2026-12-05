---
description: 在 Home Assistant 中设置和使用割草机的说明。
ha_release: 2023.9
ha_domain: lawn_mower
---

**割草机**（Lawn mower）{% term integration %} 让您可以将兼容的机器人割草机接入 Home Assistant。
使用它可以监控您的割草机是正在割草、已暂停、空闲、正在返回充电座、已停靠还是报告错误，并围绕这些状态构建自动化。

{% include integrations/building_block_integration.md %}

## 割草机状态

割草机实体（entity）可以具有以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。

- **正在割草**（`mowing`）：割草机当前正在割草。
- **已停靠**（`docked`）：割草机位于其充电座中。
- **已暂停**（`paused`）：割草机之前处于活动状态，现在已暂停。
- **空闲**（`idle`）：割草机已停止，但既未停靠也未暂停。
- **正在返回**（`returning`）：割草机正在返回充电座。
- **错误**（`error`）：割草机处于错误状态，需要协助。
- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

{% include integrations/triggers.md %}

{% include integrations/conditions.md %}

{% include integrations/actions.md %}

## 割草机自动化示例

您可以使用割草机触发器（trigger）和条件（condition）在割草开始、暂停或结束时做出反应。
您还可以将它们与天气、时间和通知相结合，让您的庭院日常维护更加简单。

{% include docs/paste_yaml_tip.md %}

### 自动化：割草完成后发送通知

当割草机返回充电座时，发送一条消息，这样您无需查看应用即可知道工作已完成。

- **触发器**：割草机已返回充电座
  - **目标**：后院割草机
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "YAML example for notifying when mowing is done" %}

{% example %}
automation: |
  alias: "Notify when the mower is done"
  triggers:
    - trigger: lawn_mower.returned_to_dock
      target:
        entity_id: lawn_mower.backyard
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The backyard mower is back at the dock."
{% endexample %}

{% enddetails %}

### 自动化：开始下雨时让割草机返回充电座

如果割草机工作时开始下雨，您可以提前结束运行并让它返回充电座。

- **触发器**：状态已改变：雨量传感器已开启
- **条件**：割草机正在割草
  - **目标**：后院割草机
- **动作**：让割草机返回充电座

{% details "YAML example for docking the mower when rain starts" %}

{% example %}
automation: |
  alias: "Dock the mower when it starts raining"
  triggers:
    - trigger: state
      entity_id: binary_sensor.rain_detected
      to: "on"
  conditions:
    - condition: lawn_mower.is_mowing
      target:
        entity_id: lawn_mower.backyard
  actions:
    - action: lawn_mower.dock
      target:
        entity_id: lawn_mower.backyard
{% endexample %}

{% enddetails %}
