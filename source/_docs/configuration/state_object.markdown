---
title: "状态与状态对象"
description: "Home Assistant 中的每个实体都有一个状态，例如 on、off 或温度读数。本页介绍状态对象包含的内容以及如何使用它。"
related:
  - docs: /docs/configuration/entities_domains/
    title: 实体与域
  - docs: /docs/configuration/events/
    title: 事件
  - docs: /triggers/state/
    title: 状态变化触发器
---

Home Assistant 中的每个 {% term entity %}（实体）都有一个状态。状态告诉你实体当前正在做什么，例如灯是开着还是关着，或者当前温度是多少。实体还可以拥有包含更多详细信息的属性（attributes），例如灯的亮度和颜色。Home Assistant 将状态和属性一起保存在一个_状态对象_（state object）中。

你可以在仪表盘上看到状态，并可以用它们来启动自动化或检查条件。要查看所有实体的状态和属性，请前往 {% my tools_states title="**Settings** > **Tools** > **States**" %}。

<p class='img'>
  <img src='/home-assistant/images/integrations/light/state_light.png' alt='Screenshot of the States tab showing a light with the state on and its attributes, such as brightness and color'>
  <b>States</b> 标签页中的一盏灯。它的状态为 <code>on</code>，其属性包括亮度和颜色。
</p>

## 状态

状态保存着关于实体的主要信息。例如，灯的状态是 `on` 或 `off`，温度传感器的状态是 `21.5`，或者人的状态是 `home`。每个实体恰好有一个状态，并且状态一次只保存一个值。

有两个状态值表示实体当前没有实际值：

- `unavailable`：实体当前无法提供其状态。例如，Home Assistant 无法连接到设备或服务，或者实体的集成尚未设置。
- `unknown`：实体没有其状态的值。

## 属性

属性保存关于实体的额外信息。例如，灯的状态是 `on`，而其属性包括当前的亮度和颜色。实体只有一个状态，但可以有许多属性。

有些属性描述的是实体本身而不是其当前状态，例如它的名称或图标。每个集成都会添加自己的属性，例如灯的亮度和颜色。实体拥有哪些属性取决于集成，并且属性可以为空（`null`）。

根据实体的域，可能会存在以下这些常见属性：

- `friendly_name`: Full name of the entity. By default, if the entity belongs to a device, the name starts with the device name. Example: `Thermostat Temperature`. To get the entity name, device name, or area name separately in a template, use [`entity_name`](/home-assistant/template-functions/entity_name/), [`device_name`](/home-assistant/template-functions/device_name/), or [`area_name`](/home-assistant/template-functions/area_name/). For an entity without a [unique ID](/home-assistant/faq/unique_id/), `entity_name` returns the `friendly_name`.
- `icon`: Icon to use for the entity in the frontend. Example: `mdi:home`.
- `entity_picture`: URL to a picture that is shown instead of the domain icon. Example: `http://example.com/picture.jpg`.
- `assumed_state`: `true` if the current state is an assumption. Only present when this is the case. For more information, refer to [classifying the Internet of Things](/home-assistant/blog/2016/02/12/classifying-the-internet-of-things/#classifiers).
- `unit_of_measurement`: The unit the state is expressed in. Used for grouping graphs or understanding the entity. Example: `°C`.
- `attribution`: The provider of the data. Example: `Data provided by openSenseMap`.
- `device_class`: The type of device that an entity represents. Used to show device-specific information in the UI.
- `supported_features`: A number that stands for the features the entity supports. For covers, for example, these features include opening, closing, stopping, and setting a position. For media players, they include play, pause, stop, and volume control.
- `restored`: `true` if the integration of the entity has not set it up, for example, because the integration failed to load or was unloaded. The state is then `unavailable`, and the other attributes are taken from the entity registry. Only present when this is the case.

在模板中，你可以通过名称读取属性，例如 `states.light.kitchen.attributes.assumed_state`。当属性名包含空格时，请使用 [`state_attr`](/home-assistant/template-functions/state_attr/) 函数：`state_attr('sensor.livingroom', 'Battery numeric')`。

## 在自动化中使用状态

- 要在实体的状态或属性发生变化时启动自动化，请使用[**状态变化**](/home-assistant/triggers/state/)触发器。
- 要在自动化继续之前检查当前状态，请使用[状态条件](/home-assistant/conditions/state/)。

在幕后，状态或其属性的每次变化都会触发一个 [`state_changed` 事件](/home-assistant/docs/configuration/events/#state_changed)。

## 状态对象

状态对象是实体在特定时刻的快照。它包含状态、属性、实体 ID、三个时间戳以及上下文（context）。关于实体的其他信息，例如其设备和区域，不属于状态对象。模板、自动化和前端都会读取状态对象。

在此列表中，`state` 代表一个实体的状态对象。在模板中，你可以通过 `states.` 加上实体 ID 来获取状态对象。例如，`states.light.kitchen.state` 是灯的状态，而 `states.light.kitchen.attributes` 是它的属性。

- `state.state`: The current state of the entity, as text. Example: `off`.
- `state.entity_id`: Entity ID. Format: `<domain>.<object_id>`. Example: `light.kitchen`.
- `state.domain`: Domain of the entity. Example: `light`.
- `state.object_id`: Object ID of the entity. Example: `kitchen`.
- `state.name`: Full name of the entity. By default, it includes the device name if the entity belongs to a device. This is the `friendly_name` attribute. Example: `Thermostat Temperature`. If the entity has no `friendly_name`, it is the object ID with underscores replaced by spaces. For example, `light.kitchen_ceiling` becomes `kitchen ceiling`.
- `state.last_changed`: When the state last changed, in UTC. Not updated when only the attributes change. Example: `2013-09-17 07:32:51.715874+00:00`.
- `state.last_updated`: When the state or the attributes last changed, in UTC. Not updated when neither the state nor the attributes changed. Example: `2013-09-17 07:32:51.715874+00:00`.
- `state.last_reported`: When the entity last reported its state, in UTC. Updated even when neither the state nor the attributes changed. Example: `2013-09-17 07:32:51.715874+00:00`.
- `state.attributes`: A dictionary with the [attributes](#attributes) of the entity.
- `state.context`: The [context](#context) of the state. In templates, you read its fields directly, for example, `states.light.kitchen.context.id`.

有些实体会强制更新，例如开启了强制更新的 MQTT 传感器，或某些 KNX 传感器。对于这些实体，每次报告都算作一次变化。即使状态和属性与之前相同，`last_changed` 和 `last_updated` 也会更新，并且会触发一个 [`state_changed` 事件](/home-assistant/docs/configuration/events/#state_changed)。

`last_reported` 仅在集成重新写入状态时才会更新。有些集成（例如 MQTT）只有在发生变化时才写入状态，除非开启了强制更新。对于它们的实体，当设备再次发送相同的值时，`last_reported` 不会变化。更多信息请参阅 MQTT 集成页面上的[最后报告的状态属性](/home-assistant/integrations/mqtt/#the-last-reported-state-attribute)。

## 上下文

上下文将彼此关联的状态和 {% term events %}（事件）链接在一起。当你或一个 {% term automation %}（自动化）使某件事发生时，Home Assistant 会创建一个新的上下文。由它产生的事件和状态变化都带有这个上下文。这样，你就可以分辨是什么导致了变化，例如是一个人还是一个自动化打开了灯。

当自动化被触发时，它会获得一个属于自己的新上下文。此上下文的 `parent_id` 指向触发器的上下文。要追踪通过自动化产生的一系列变化，请追踪 `parent_id`，而不是只比较 `id`。

- `id`：上下文的唯一标识符。
- `user_id`：发起此次更改的用户的标识符。如果没有用户发起（例如由自动化发起），则为 `None`。
- `parent_id`：导致此上下文的上下文的标识符（如果存在）。例如，当自动化被触发时，触发器的上下文会成为它的父上下文。

## 示例

以下模板从开关的状态对象中读取字段。

- 开关状态上次变化的时间：

  ```jinja
  {{ states.switch.my_switch.last_changed }}
  ```

  结果：一个日期时间，例如 `2025-11-11 12:56:10.244125+00:00`。

- 开关上下文的 ID：

  ```jinja
  {{ states.switch.my_switch.context.id }}
  ```

  结果：一个文本字符串，例如 `01K9SF2R36KRV5N4PTC38S6KJ2`。

- 最后更改开关的用户的 ID：

  ```jinja
  {{ states.switch.my_switch.context.user_id }}
  ```

  结果：一个文本字符串，例如 `e5407786bcf34c84b04e6c02e11391db`。如果没有用户更改过开关，则为 `None`。
