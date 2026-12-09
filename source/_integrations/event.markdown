---
description: 关于如何在 Home Assistant 中使用事件（event）实体的说明。
ha_release: 2023.8
ha_domain: event
related:
  - docs: /triggers/event.received/
    title: 事件接收触发器
  - docs: /docs/configuration/customizing-entities/
    title: 自定义设备
  - docs: /dashboards/
    title: 仪表盘
---

事件是当某件事情发生时发出的信号，例如，当用户按下门铃这样的物理按钮，或者按下遥控器上的按钮时。

**Event** {% term integration %} 提供用于表示来自物理设备的这些瞬时信号的 {% term entities %}。

这些事件并不以传统方式捕获状态。例如，门铃没有“开”或“关”这样的状态，而是被短暂按下。某些事件在发出的事件类型上可能有变化。例如，遥控器可能会发出单击、双击或长按事件。

事件实体捕获这些来自物理世界的事件，并将它们作为实体在 Home Assistant 中提供。

{% include integrations/building_block_integration.md %}

## 事件状态

事件实体的 {% term state %} 是一个时间戳，显示检测到最后一个事件的日期和时间。Home Assistant 以 UTC 存储该时间戳，例如 `2026-01-01T12:00:00.123+00:00`。Home Assistant 界面会以您本地的日期和时间格式显示它。

此外，该实体还可能具有以下状态。每一项显示界面标签，其后是存储的状态：

- **不可用**（`unavailable`）：实体当前不可用。
- **未知**（`unknown`）：状态尚不清楚。

## 事件类型

除了最后一个事件的时间戳之外，事件实体还会记录最后发出的事件类型。这使您可以根据事件类型触发不同的自动化动作。

例如，如果您的遥控器能够发出这些不同的事件类型，您可以在遥控器按钮被按一次与按两次时触发不同的动作。如果按钮使用按钮设备类别并支持标准的**多次按压**事件类型，您还可以使用[按钮按下](/home-assistant/triggers/button.pressed/)触发器，并将**按压次数**设置为**双击**。

在 UI 中创建自动化时，事件类型会以下拉列表的形式提供，具体取决于您使用的事件实体。这意味着您不必记住或查找不同的事件类型。

对于按钮和门铃，Home Assistant 有标准的事件类型。如果集成使用标准事件类型并设置了匹配的设备类别，界面会以易读的名称显示它们，例如按钮的**长按开始**或门铃的**响铃**。

## 设备类别

设备类别告诉 Home Assistant 事件实体报告的是哪种信号，例如门铃按压。Home Assistant 使用设备类别来选择图标、默认名称，以及[事件类型](#event-types)的易读名称，例如**响铃**。Google Home、Alexa 和 Apple Home 使用设备类别来识别门铃。

提供事件实体的集成会设置设备类别。当您使用[模板辅助元素](/home-assistant/integrations/template/)自行创建事件实体时，由您选择设备类别。

### 自动化和模板中的设备类别

- 自动化：按钮设备类别有自己的[按钮按下](/home-assistant/triggers/button.pressed/)、[按钮按住](/home-assistant/triggers/button.held/)和[按钮按住结束](/home-assistant/triggers/button.hold_ended/)触发器，门铃设备类别有[门铃响起](/home-assistant/triggers/doorbell.rang/)触发器。每个触发器只对其设备类别的事件实体作出反应。按钮设备类别还有自己的[按钮正被按住](/home-assistant/conditions/button.is_being_held/)条件。运动设备类别不会改变事件实体在自动化中的工作方式。
- 模板：设备类别是实体的 `device_class` 属性。使用存储的值，例如 `doorbell`。例如，您可以[按设备类别查找实体](/home-assistant/docs/templating/patterns/#finding-entities-by-device-class)。

### 可用设备类别列表

没有设备类别的事件实体是通用事件，显示 {% icon "mdi:eye-check" %}。

每一项显示您在 Home Assistant 界面中看到的名称，其后是 Home Assistant 存储的设备类别。如果该设备类别有自己的触发器或条件，它们会列在该项下方。

- {% icon "mdi:gesture-tap-button" %} **按钮**（`button`）：用于按钮，例如遥控器上的按钮。
  - 触发器：[按钮按下](/home-assistant/triggers/button.pressed/)
  - 触发器：[按钮按住](/home-assistant/triggers/button.held/)
  - 触发器：[按钮按住结束](/home-assistant/triggers/button.hold_ended/)
  - 条件：[按钮正被按住](/home-assistant/conditions/button.is_being_held/)
- {% icon "mdi:doorbell" %} **门铃**（`doorbell`）：用作门铃的按钮。
  - 触发器：[门铃响起](/home-assistant/triggers/doorbell.rang/)
- {% icon "mdi:motion-sensor" %} **运动**（`motion`）：用于运动传感器检测到的运动。

{% include integrations/triggers.md %}

## 事件自动化示例

### 自动化：门铃响起时发送通知

使用此自动化，每当有人按门铃时，您的手机上就会收到一条消息。

- **触发器**：事件接收
  - **目标**：前门门铃（`event.front_door_doorbell`）
  - **事件类型**：响铃
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "门铃响铃通知的 YAML 示例" %}

{% example %}
automation: |
  - alias: "Notify me when the doorbell rings"
    triggers:
      - trigger: event.received
        target:
          entity_id: event.front_door_doorbell
        options:
          event_type:
            - ring
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          message: "Someone is at the front door."
{% endexample %}

{% enddetails %}

### 自动化：遥控器被双击时打开场景

使用此自动化，当遥控器按钮被按两次时激活一个场景。

- **触发器**：事件接收
  - **目标**：客厅遥控器（`event.living_room_remote_on_button`）
  - **事件类型**：双击
- **动作**：激活场景

{% details "遥控器双击时激活场景的 YAML 示例" %}

{% example %}
automation: |
  - alias: "Activate movie scene on remote double press"
    triggers:
      - trigger: event.received
        target:
          entity_id: event.living_room_remote_on_button
        options:
          event_type:
            - double_short_release
    actions:
      - action: scene.turn_on
        target:
          entity_id: scene.living_room_movie
{% endexample %}

{% enddetails %}
