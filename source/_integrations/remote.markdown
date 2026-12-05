---
description: 关于如何在 Home Assistant 中设置遥控器的说明。
ha_release: 0.34
ha_domain: remote
---

**Remote**（遥控器）{% term integration %} 管理遥控器实体（entity），并允许您通过它们控制设备。

- 为您的每个遥控器维护一个状态（state）。
- 提供打开或关闭遥控器、切换它们、发送命令、学习命令以及删除命令的动作（action）。

{% include integrations/building_block_integration.md %}

## 遥控器状态

遥控器实体可以具有以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储该状态时的形式。如果您编写模板或在 YAML 中编辑自动化（automation），请使用存储的状态。

- **开启**（`on`）：遥控器已打开。
- **关闭**（`off`）：遥控器已关闭。

此外，该实体还可以具有以下状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

{% include integrations/triggers_conditions_actions.md %}

## 遥控器自动化示例

这些示例展示了在自动化中使用遥控器动作的常见方式。具体的命令名称和设备取决于您的遥控器集成。

{% include docs/paste_yaml_tip.md %}

### 自动化：电视打开后发送播放命令

当客厅遥控器打开时，稍等片刻，然后向电视发送播放命令。

- **触发器**：遥控器已打开
  - **目标**：客厅遥控器
- **动作**：发送遥控器命令
  - **目标**：客厅遥控器
  - **设备**：television
  - **命令**：play

{% details "发送播放命令的 YAML 示例" %}

{% example %}
automation: |
  alias: "Send play when the TV remote turns on"
  triggers:
    - trigger: remote.turned_on
      target:
        entity_id: remote.living_room
  actions:
    - delay: "00:00:05"
    - action: remote.send_command
      target:
        entity_id: remote.living_room
      data:
        device: television
        command: play
{% endexample %}

{% enddetails %}

### 自动化：日落时启动已保存的活动

在日落时，在支持活动的遥控器上启动已保存的晚间活动。

- **触发器**：日落
- **动作**：通过遥控器打开
  - **目标**：客厅遥控器
  - **活动**：Evening TV

{% details "启动晚间活动的 YAML 示例" %}

{% example %}
automation: |
  alias: "Start evening TV activity at sunset"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: remote.turn_on
      target:
        entity_id: remote.living_room
      data:
        activity: "Evening TV"
{% endexample %}

{% enddetails %}
