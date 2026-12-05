---
description: 在 Home Assistant 中设置风扇设备的说明。
ha_release: 0.27
ha_domain: fan
---

**风扇**（Fan）{% term integration %} 允许您控制和监测风扇设备。

{% include integrations/building_block_integration.md %}

## 风扇状态

风扇实体（entity）可以具有以下状态。每一项都显示了您在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果您编写模板或在 YAML 中编辑自动化（automation），请使用存储的状态。

- **开启**（`on`）：风扇已打开。
- **关闭**（`off`）：风扇已关闭。

此外，该实体还可能具有以下状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

## 支持的功能

**风扇**集成为风扇实体提供了以下常见功能：

- 打开和关闭风扇。
- 以百分比设置风速。
- 设置预设模式。
- 打开或关闭摆动。
- 更改旋转方向。
- 按档位增加或降低风速。

并非每个风扇都支持所有操作。特定风扇可用的操作取决于该设备所暴露的功能。

{% include integrations/triggers_conditions_actions.md %}

## 风扇自动化示例

{% include docs/paste_yaml_tip.md %}

### 自动化：就寝时打开卧室风扇

在您通常就寝的时间自动打开卧室风扇。

```yaml
automation:
  - alias: "Turn on bedroom fan at bedtime"
    triggers:
      - trigger: time
        at: "22:00:00"
    actions:
      - action: fan.turn_on
        target:
          entity_id: fan.bedroom
```

### 自动化：浴室风扇未关闭时通知

如果浴室风扇已运行一段时间，在房间无人后发送提醒以将其关闭。

```yaml
automation:
  - alias: "Bathroom fan reminder"
    triggers:
      - trigger: fan.turned_on
        target:
          entity_id: fan.bathroom
        options:
          behavior: each
          for: "00:20:00"
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          message: "The bathroom fan has been on for 20 minutes."
```
