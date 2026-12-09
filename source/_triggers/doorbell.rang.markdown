---
title: "门铃响铃"
trigger: doorbell.rang
domain: doorbell
description: "当一个或多个门铃响铃时触发。"
related_triggers:
  - event.received
---

**门铃响铃**（Doorbell rang）触发器会在有人按门铃时作出反应。它适用于具有门铃设备类别的[事件实体（event entity）](/home-assistant/integrations/event/)，例如可视门铃的门铃按钮。

您可以用它在有人到门口时收到通知，或者在有人按门铃时打开前门的灯。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Doorbell rang**。
5. 选择您要监控的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要监控的门铃，或其所在的区域，例如您的走廊或入口。您也可以选择楼层、设备、特定实体或标签。
6. 选择 **Save**。

### 界面中的选项

除目标之外，此触发器没有其他附加选项。

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `doorbell.rang`。一个基本示例如下：

{% example %}
trigger: |
  trigger: doorbell.rang
  target:
    entity_id: event.front_door_doorbell
{% endexample %}

每当有人按响 `event.front_door_doorbell` 的门铃时，它都会作出反应。

### YAML 中的选项

除目标之外，此触发器没有其他 YAML 选项。

{% include triggers/targets.md entity_type="doorbell event entity" example="event.front_door_doorbell" %}

## 了解更多

- 如果您选择的是设备、区域、楼层或标签，Home Assistant 只会监控该目标背后的门铃事件实体，并跳过被标记为配置或诊断实体的实体。
- 此触发器只对 **Ring** 事件类型作出反应。同一实体的其他事件类型不会启动自动化。
- 如果您选择了多个门铃，则只要其中任何一个响铃，触发器都会作出反应。
- Home Assistant 启动后的第一次响铃也会被计入，即使门铃之前显示为 **Unknown**。如果门铃从 **Unavailable** 恢复，该恢复不会被计为一次响铃。
- 要对您的集成提供的其他事件类型作出反应，请改用[事件接收（Event received）](/home-assistant/triggers/event.received/)触发器。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：有人按门铃时发送通知

当有人按前门门铃时，在您的手机上收到通知，这样即使您听不到门铃声，也能知道有人来了。

- **触发器**：门铃响铃
  - **目标**：前门门铃
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "门铃通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Notify when someone rings the doorbell"
  triggers:
    - trigger: doorbell.rang
      target:
        entity_id: event.front_door_doorbell
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Someone rang the front door doorbell."
{% endexample %}

{% enddetails %}

### 自动化：日落后有人按门铃时打开门廊灯

当日落后有人按门铃时，打开门廊灯，这样您就能看清门口是谁。

- **触发器**：门铃响铃
  - **目标**：前门门铃
- **条件**：状态
  - **实体**：Sun
  - **状态**：Below horizon
- **动作**：打开灯
  - **目标**：门廊灯

{% details "打开门廊灯的 YAML 示例" %}

{% example %}
automation: |
  alias: "Turn on the porch light when someone rings after sunset"
  triggers:
    - trigger: doorbell.rang
      target:
        entity_id: event.front_door_doorbell
  conditions:
    - condition: state
      entity_id: sun.sun
      state: "below_horizon"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.porch
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
