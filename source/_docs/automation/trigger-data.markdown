---
title: "模板中的触发器数据"
description: "查看每种类型的触发器传递给自动化模板的数据，以及自动化的状态和运行上下文。"
---

当触发器启动自动化时，触发器会向自动化传递关于发生了什么的数据，例如哪个实体发生了变化，以及它的旧状态和新状态。你可以在条件和动作的[模板](/home-assistant/docs/templating/)中使用这些触发器数据。例如，你可以关闭触发自动化的那盏灯，或者在通知中放入触发它的传感器的名称。

## 模板变量

触发器数据位于 `trigger` 变量中。要在模板中使用触发器数据的某个属性，请写 `trigger.` 后跟属性名称，例如 `{{ trigger.to_state.state }}`。每种类型的触发器传递的属性不同。完整列表请参阅[触发器属性](#trigger-properties)。

自动化还有另外两个变量：

- `this`：自动化[自身的状态](#state-of-the-automation)。
- `context`：[运行的上下文](#context-of-the-run)。仅在动作中可用。

例如：

- `{{ trigger.platform }}` 是触发器的类型，例如 `state` 或 `calendar`
- `{{ trigger.to_state.name }}` 是触发状态触发器的实体的名称
- `{{ this.attributes.friendly_name }}` 是自动化的名称

## 查看某次运行的触发器数据

要了解触发器传递哪些属性，可以查看一次真实运行的触发器数据：

- 在自动化编辑器中，当触发器响应时，选择其所在行上的 **Triggered** 消息。**Triggering event detail** 对话框会显示触发器数据。详情请参阅[检查是什么触发了自动化](/home-assistant/docs/automation/testing/#checking-what-triggered-an-automation)。
- 在一次运行的[追踪](/home-assistant/docs/automation/testing/#traces)中，选择该触发器。在 **Step details** 下的 **Changed variables** 中会显示触发器数据。

当你使用 **Run actions** 运行自动化的动作，或使用 **Trigger automation** 动作启动自动化时，没有触发器数据。`trigger.platform` 为 `None`，使用其他触发器属性的模板会失败。要使用真实的触发器数据测试自动化，请[使用模拟触发器](/home-assistant/docs/automation/testing/#using-a-simulated-trigger-to-test-an-automation)。

## 触发器属性

模板变量 `trigger` 包含启动自动化的[触发器](/home-assistant/docs/automation/trigger/)的数据。所有触发器都包含一些共享属性，每种类型的触发器还会添加自己的属性。

### 所有触发器的属性

所有触发器都包含以下属性：

- `trigger.platform`：触发器的类型，例如 `state` 或 `calendar`。对于键中包含点的触发器，例如[实体触发器](#entity-triggers)，它是完整的触发器键，例如 `light.turned_on`。
- `trigger.alias`：触发器的别名，如果触发器没有别名则为 `None`。
- `trigger.id`：触发器的 [`id`](/home-assistant/docs/automation/trigger/#trigger-id)。如果你没有设置 `id`，则与 `trigger.idx` 相同。要根据哪个触发器启动了自动化而执行不同的操作，请使用 [**Triggered by**](/home-assistant/conditions/trigger/) 条件。
- `trigger.idx`：触发器在触发器列表中的位置，以字符串表示。第一个触发器是 `"0"`，因此要与字符串比较，例如 `trigger.idx == "0"`。

大多数触发器还包含 `trigger.description`，这是一段描述是什么触发了自动化的简短文本，例如 `state of light.kitchen`。[句子](#sentence-triggers)触发器和[持久通知](#persistent-notification-triggers)触发器不包含 `trigger.description`。

### 实体触发器

实体触发器对一个或多个实体的变化做出响应，例如 **Light turned on**。在 YAML 中，实体触发器使用实体的域名和触发器的名称，例如 `trigger: light.turned_on`。

以下是实体触发器可用的属性：

- `trigger.platform`：完整的触发器键，例如 `light.turned_on`。
- `trigger.entity_id`：发生变化的实体的实体 ID。
- `trigger.from_state`：实体的上一个[状态对象]。
- `trigger.to_state`：实体的新[状态对象]。
- `trigger.for`：实体必须在新状态下保持多长时间的 Timedelta 对象，如果触发器没有持续时间则为 `None`。
- `trigger.description`：`state of` 后跟实体 ID，例如 `state of light.kitchen`。

其他一些具有完整触发器键的触发器包含不同的属性：

- 本页描述的[日历](#calendar-triggers)、[月亮](#moon-triggers)和[太阳](#sun-triggers)触发器
- [**Timer remaining time reached**](/home-assistant/triggers/timer.remaining_time_reached/#trigger-variables)，在其自己的页面上描述
- 待办事项触发器，例如 [**To-do item added**](/home-assistant/triggers/todo.item_added/#trigger-variables)，在其自己的页面上描述

### 日历触发器

以下是[**Calendar** 触发器](/home-assistant/integrations/calendar/#automation)可用的属性。

- `trigger.platform`：`calendar`。对于 **Calendar event started** 和 **Calendar event ended** 触发器，它是完整的触发器键：`calendar.event_started` 或 `calendar.event_ended`。
- `trigger.event`：触发器事件类型，为 `start` 或 `end`。
- `trigger.entity_id`：日历的实体 ID。
- `trigger.offset`：包含事件偏移量的 Timedelta 对象。如果触发器没有偏移量，则偏移量为零。
- `trigger.calendar_event`：匹配到的日历事件对象。
- `trigger.calendar_event.summary`：日历事件的标题或摘要。
- `trigger.calendar_event.start`：日历事件的开始日期或日期和时间，为 ISO 8601 字符串，例如 `2026-10-17` 或 `2026-10-17T11:30:00-07:00`。
- `trigger.calendar_event.end`：日历事件的结束日期或日期和时间，为 ISO 8601 字符串，例如 `2026-10-18` 或 `2026-10-17T11:45:00-07:00`。对于全天事件，结束日期是事件最后一天的次日。
- `trigger.calendar_event.all_day`：如果事件跨越整天则为 `true`，否则为 `false`。
- `trigger.calendar_event.description`：日历事件的详细描述（如果有）。
- `trigger.calendar_event.location`：日历事件的位置信息（如果有）。
- `trigger.calendar_event.status`：日历事件的状态，为 `confirmed` 或 `tentative`（如果有）。这是事件本身的状态，而不是你对邀请的回复。
- `trigger.calendar_event.uid`：日历事件的唯一 ID（如果有）。
- `trigger.calendar_event.rrule`：重复日历事件的重复规则，例如 `FREQ=WEEKLY;BYDAY=MO`（如果有）。
- `trigger.calendar_event.recurrence_id`：重复日历事件中此次发生的 ID（如果有）。

`start` 和 `end` 中的时区取决于日历集成。

### 设备触发器

以下是[**Device** 触发器](/home-assistant/triggers/device/)可用的属性。

设备触发器建立在另一种类型的触发器之上，例如[状态](#state-triggers)、[数值状态](#numeric-state-triggers)、[事件](#event-triggers)或[地理位置区域](#zone-triggers)触发器。它包含该触发器的属性，但 `trigger.platform` 除外：

- `trigger.platform`：对于大多数设备触发器为 `device`。一些集成使用不同的值。例如，MQTT 设备触发器使用 `mqtt`。

### 事件触发器

当配置的事件类型的[事件](/home-assistant/docs/configuration/events/)触发时，事件触发器会做出响应。

以下是[**Manual event received** 触发器](/home-assistant/triggers/event/)可用的属性。

- `trigger.platform`：`event`。
- `trigger.event`：匹配到的事件对象。
- `trigger.event.event_type`：事件类型。
- `trigger.event.data`：可选的事件数据。
- `trigger.event.context`：事件的上下文。例如，`trigger.event.context.user_id` 是导致该事件的用户的 ID（如果有）。

### 地理位置触发器

以下是[**Geolocation** 触发器](/home-assistant/triggers/geo_location/)可用的属性。

- `trigger.platform`：`geo_location`。
- `trigger.entity_id`：地理位置实体的实体 ID。
- `trigger.from_state`：实体的上一个[状态对象]。如果实体刚刚创建则为 `None`。
- `trigger.to_state`：实体的新[状态对象]。如果实体已被移除则为 `None`。
- `trigger.event`：触发器事件类型，为 `enter` 或 `leave`。
- `trigger.source`：创建触发器事件的地理位置平台。
- `trigger.zone`：地理位置区域的状态对象。

### Home Assistant 触发器

对于自动化，推荐使用 Home Assistant 触发器，而不是 [homeassistant_start 或 homeassistant_stop 事件](/home-assistant/docs/configuration/events/#homeassistant_start-homeassistant_started)。

具有完整触发器键的 Home Assistant 触发器包含以下属性：

- [**Restart required**](/home-assistant/triggers/homeassistant.restart_required/)（`homeassistant.restart_required`）：`trigger.sources`，按域名列出请求重启的集成。`trigger.description` 为 `Home Assistant restart required`。
- [**Host reboot required**](/home-assistant/triggers/homeassistant.host_reboot_required/)（`homeassistant.host_reboot_required`）：没有更多属性。`trigger.description` 为 `host reboot required`。

以下是[**Home Assistant** 触发器](/home-assistant/triggers/homeassistant/)可用的属性。

- `trigger.platform`：`homeassistant`。
- `trigger.event`：触发器事件类型，为 `start` 或 `shutdown`。

### 月亮触发器

以下是[**Moon phase changed**](/home-assistant/triggers/moon.phase_changed/) 触发器可用的属性。

- `trigger.platform`：`moon.phase_changed`。
- `trigger.phase`：新的月相，例如 `full_moon`。
- `trigger.previous_phase`：上一个月相，例如 `waxing_gibbous`。
- `trigger.description`：`moon phase changed`。

### MQTT 触发器

以下是[**MQTT message received** 触发器](/home-assistant/triggers/mqtt/)可用的属性。

- `trigger.platform`：`mqtt`。
- `trigger.topic`：接收到载荷的主题。
- `trigger.payload`：载荷。
- `trigger.payload_json`：解析为 JSON 的载荷。仅在载荷是有效 JSON 时可用。它可以是字典、列表或单个值，例如数字。
- `trigger.qos`：载荷的 QoS。

### 数值状态触发器

以下是[**Numeric state crossed threshold** 触发器](/home-assistant/triggers/numeric_state/)可用的属性。

- `trigger.platform`：`numeric_state`。
- `trigger.entity_id`：触发器监视的实体 ID。
- `trigger.below`：低于阈值（如果有）。如果阈值由实体设置，则为该实体的实体 ID。
- `trigger.above`：高于阈值（如果有）。如果阈值由实体设置，则为该实体的实体 ID。
- `trigger.from_state`：实体的上一个[状态对象]。如果实体刚刚创建则为 `None`。
- `trigger.to_state`：触发触发器的新[状态对象]。
- `trigger.for`：状态满足高于/低于条件多长时间的 Timedelta 对象，如果触发器没有持续时间则为 `None`。

### 持久通知触发器

以下是[**Persistent notification** 触发器](/home-assistant/triggers/persistent_notification/)可用的属性。

- `trigger.platform`：`persistent_notification`。
- `trigger.update_type`：持久通知更新的类型：`added`、`removed` 或 `updated`。
- `trigger.notification`：触发持久通知触发器的通知对象。
- `trigger.notification.notification_id`：通知 ID。
- `trigger.notification.title`：通知的标题（如果有）。
- `trigger.notification.message`：通知的消息。
- `trigger.notification.created_at`：指示通知创建时间的 DateTime 对象，为 UTC 时间。

### 句子触发器

以下是[**Sentence** 触发器](/home-assistant/triggers/conversation/)可用的属性。

- `trigger.platform`：`conversation`。
- `trigger.sentence`：你所说或所输入的句子的文本。
- `trigger.slots`：包含匹配到的槽位值的对象。
- `trigger.details`：按名称包含匹配到的槽位详细信息的对象，例如[通配符](/home-assistant/triggers/conversation/#sentence-wildcards)。每个详细信息包含：
  - `name`：槽位的名称。
  - `text`：匹配到的文本。
  - `value`：输出值。更多信息请参阅[列表](https://contributors.home-assistant.io/translate/voice/template-syntax/#lists)。
- `trigger.device_id`：捕获命令的设备 ID（如果有）。
- `trigger.satellite_id`：捕获命令的卫星设备的实体 ID（如果有）。
- `trigger.user_input`：包含命令详细信息的对象，例如 `text`、`language`、`conversation_id`、`agent_id`、`device_id` 和 `satellite_id`。

### 状态触发器

以下是[**State changed** 触发器](/home-assistant/triggers/state/)可用的属性。

- `trigger.platform`：`state`。
- `trigger.entity_id`：触发器监视的实体 ID。
- `trigger.from_state`：实体的上一个[状态对象]。如果实体刚刚创建则为 `None`。
- `trigger.to_state`：触发触发器的新[状态对象]。如果实体已被移除则为 `None`。
- `trigger.for`：状态在新状态下保持多长时间的 Timedelta 对象，如果触发器没有持续时间则为 `None`。
- `trigger.attribute`：触发器监视的属性，如果触发器监视状态则为 `None`。

### 太阳触发器

以下是[**Sun** 触发器](/home-assistant/docs/automation/trigger/#sun-trigger)可用的属性。

- `trigger.platform`：`sun`。
- `trigger.event`：刚刚发生的事件：`sunset` 或 `sunrise`。
- `trigger.offset`：包含事件偏移量的 Timedelta 对象。如果触发器没有偏移量，则偏移量为零。

具有完整触发器键的太阳触发器，例如 **Sunrise**（`sun.sunrise`），则具有以下属性：

- `trigger.platform`：完整的触发器键，例如 `sun.sunrise`。
- `trigger.description`：`sun event` 后跟事件，例如 `sun event sunrise` 或 `sun event golden_hour_started`。
- `trigger.type`：仅用于 **Dawn**（`sun.dawn`）和 **Dusk**（`sun.dusk`）。你设置的暮光类型：`civil`、`nautical` 或 `astronomical`。
- `trigger.period`：仅用于黄金时刻和蓝色时刻触发器，例如 **Golden hour started**（`sun.golden_hour_started`）。你设置的时段：`any`、`morning` 或 `evening`。它是触发器的选项，而不是它响应时的时刻。

**Sun elevation changed**（`sun.elevation_changed`）和 **Sun elevation crossed threshold**（`sun.elevation_crossed_threshold`）具有不同的属性，因为它们是 `sun.sun` 的[实体触发器](#entity-triggers)。

### 标签触发器

以下是[**Tag** 触发器](/home-assistant/triggers/tag/)可用的属性。

- `trigger.platform`：`tag`。
- `trigger.event`：`tag_scanned` 事件对象。
- `trigger.event.data.tag_id`：捕获到的标签 ID。
- `trigger.event.data.name`：标签的名称，如果标签没有名称则为 `None`。
- `trigger.event.data.device_id`：捕获标签的设备 ID，如果未知则为 `None`。

### 模板触发器

以下是[**Template** 触发器](/home-assistant/triggers/template/)可用的属性。

- `trigger.platform`：`template`。
- `trigger.entity_id`：导致变化的实体 ID。
- `trigger.from_state`：导致变化的实体的上一个[状态对象]。
- `trigger.to_state`：导致模板发生变化的实体的新[状态对象]。
- `trigger.for`：模板为真多长时间的 Timedelta 对象，如果触发器没有持续时间则为 `None`。

如果模板因时间而变化，例如因为它使用了 `now()`，则 `trigger.entity_id`、`trigger.from_state` 和 `trigger.to_state` 为 `None`。

### 时间触发器

以下是[**Time** 触发器](/home-assistant/triggers/time/)可用的属性。

- `trigger.platform`：`time`。
- `trigger.now`：触发时间触发器的 DateTime 对象，为你所在的本地时区。
- `trigger.entity_id`：**Date and/or time** 辅助元素或设置时间的传感器的实体 ID，如果触发器使用固定时间则为 `None`。

### 时间模式触发器

以下是[**Time pattern** 触发器](/home-assistant/triggers/time_pattern/)可用的属性。

- `trigger.platform`：`time_pattern`。
- `trigger.now`：触发时间模式触发器的 DateTime 对象，为你所在的本地时区。如果触发器每秒响应一次，例如使用 `seconds: "*"`，则 `trigger.now` 为 UTC 时间。在这种情况下要获取本地时间，请使用 [`as_local(trigger.now)`](/home-assistant/template-functions/as_local/)。

### Webhook 触发器

以下是[**Webhook** 触发器](/home-assistant/triggers/webhook/)可用的属性。

- `trigger.platform`：`webhook`。
- `trigger.webhook_id`：被触发的 webhook ID。
- `trigger.json`：请求的 JSON 数据（如果请求具有 JSON 内容类型）。
- `trigger.data`：请求的表单数据（如果请求没有 JSON 内容类型）。
- `trigger.query`：请求的 URL 查询参数。如果请求没有查询参数则为空。

### 地理位置区域触发器

以下是[**Zone** 触发器](/home-assistant/docs/automation/trigger/#zone-trigger)可用的属性。

- `trigger.platform`：`zone`。
- `trigger.entity_id`：触发器监视的实体 ID。
- `trigger.from_state`：实体的上一个[状态对象]。如果实体刚刚创建则为 `None`。
- `trigger.to_state`：实体的新[状态对象]。如果实体已被移除则为 `None`。
- `trigger.zone`：地理位置区域的状态对象。
- `trigger.event`：触发器观察到的事件：`enter` 或 `leave`。

具有完整触发器键的地理位置区域触发器，例如 **Zone entered**（`zone.entered`），是[实体触发器](#entity-triggers)。

## 自动化的状态

模板变量 `this` 包含自动化被触发那一刻、新运行开始之前的自动化[状态对象]。你也可以在 [`trigger_variables`](/home-assistant/docs/automation/trigger/#trigger-variables) 中使用 `this`。在{% term actions %}运行期间，`this` 不会改变，即使自动化的状态发生了变化。要了解是谁或什么导致了这次运行，请参阅[运行的上下文](#context-of-the-run)。

以下是 `this` 最有用的属性：

- `this.attributes.last_triggered`：本次运行之前自动化上次运行的时间，如果自动化从未运行过则为 `None`。只有当自动化的条件满足时，运行才会被计入。可以用它来限制自动化执行操作的频率，例如，最多每小时发送一次通知。
- `this.entity_id`：自动化的实体 ID。用它来引用自动化本身，例如在{% term blueprint %}中，因为你事先不知道实体 ID。
- `this.attributes.friendly_name`：自动化的名称。
- `this.attributes.current`：已经存在的自动化运行的数量。在 **Queued** 模式下，这包括在队列中等待的运行。仅当自动化的[模式](/home-assistant/docs/automation/modes/)为 **Parallel** 或 **Queued** 时才有用。
- `this.attributes.id`：自动化的 ID（如果有）。

## 运行的上下文

模板变量 `context` 包含当前运行的上下文。你可以在自动化的动作和脚本中使用 `context`。`context` 在自动化或脚本的 `variables` 部分中不可用，在自动化的条件中也不可用。

`context` 具有以下属性：

- `context.id`：运行的 ID。
- `context.parent_id`：在自动化中，触发自动化的事件的上下文 ID。
- `context.user_id`：启动运行的用户的 ID（如果有）。在自动化中，`context.user_id` 始终为空。

要了解是哪个用户导致自动化运行，请改用触发器的上下文。例如，对于状态触发器使用 `trigger.to_state.context.user_id`，对于事件触发器使用 `trigger.event.context.user_id`。

## 示例

### 当一个人改变位置时通知

该通知使用实体的旧状态和新状态，以及触发器的 ID。

{% example %}
automation: |
  triggers:
    - trigger: state
      entity_id: device_tracker.paulus
      id: paulus_device
  actions:
    - action: notify.notify
      data:
        message: >
          Paulus just changed from {{ trigger.from_state.state }}
          to {{ trigger.to_state.state }}

          This was triggered by {{ trigger.id }}
{% endexample %}

### 向主题中指定的通知器发送 MQTT 消息

MQTT 主题的最后一部分选择通知器，载荷即为消息。

<!-- Disable terminology test, because the MQTT trigger key is lowercase. -->
<!-- textlint-disable terminology -->

{% example %}
automation: |
  triggers:
    - trigger: mqtt
      topic: "/notify/+"
  actions:
    - action: >
        notify.{{ trigger.topic.split('/')[-1] }}
      data:
        message: "{{ trigger.payload }}"
{% endexample %}

<!-- textlint-enable terminology -->

### 关闭忘记关掉的灯

一个触发器监视多盏灯。动作会关闭触发自动化的那盏灯。

{% example %}
automation: |
  triggers:
    # Multiple entities for which you want to perform the same action.
    - trigger: state
      entity_id:
        - light.bedroom_closet
        - light.kiddos_closet
        - light.linen_closet
      to: "on"
      # Trigger when someone leaves one of those lights on for 10 minutes.
      for: "00:10:00"
  actions:
    - action: light.turn_off
      target:
        # Turn off whichever entity triggered the automation.
        entity_id: "{{ trigger.entity_id }}"
{% endexample %}

### 当特定的人扫描标签时关灯

触发器只对特定用户的标签扫描做出响应。条件会检查事件数据中被扫描标签的 ID。

{% example %}
automation: |
  triggers:
    # When an NFC tag is scanned by Home Assistant...
    - trigger: event
      event_type: tag_scanned
      # ...By certain people
      context:
        user_id:
          - 06cbf6deafc54cf0b2ffa49552a396ba
          - 2df8a2a6e0be4d5d962aad2d39ed4c9c
  conditions:
    # Check NFC tag (ID) is the one by the front door
    - condition: template
      value_template: >
        {{ trigger.event.data.tag_id
           == '8b6d6755-b4d5-4c23-818b-cf224d221ab7' }}
  actions:
    # Turn off various lights
    - action: light.turn_off
      target:
        entity_id:
          - light.kitchen
          - light.bedroom
          - light.living_room
{% endexample %}

[state object]: /docs/configuration/state_object/
