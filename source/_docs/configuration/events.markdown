---
title: "事件"
description: "事件是集成和 Home Assistant 的各个部分相互告知某事已发生的方式，也是您基于它们触发自动化的方式。"
related:
  - docs: /triggers/event/
    title: Manual event received trigger
  - docs: /integrations/event/
    title: Event integration
---

事件是 Home Assistant 宣告某事已发生的方式。例如，一盏灯被打开、一个自动化运行了，或者 Home Assistant 完成了启动。集成和 Home Assistant 的其他部分会在事件总线上触发这些事件，而 Home Assistant 的任何部分都可以监听它们。

您可以通过两种方式使用事件：

- 要在特定事件发生时启动自动化，请使用[**手动事件接收**](/home-assistant/triggers/event/)触发器。对于许多常见事件，使用更具体的触发器会更容易设置。例如，当灯打开时使用[**状态改变**](/home-assistant/triggers/state/)触发器，或者当 Home Assistant 启动时使用[**Home Assistant**](/home-assistant/triggers/homeassistant/)触发器。
- 要在事件发生时查看它们，或者自己触发一个事件，请前往 {% my tools_events title="**Settings** > **Tools** > **Events**" %}。详情请参阅[事件选项卡](/home-assistant/docs/tools/dev-tools/#events-tab)。

## 事件与动作

事件告诉您某事已经发生，例如一盏灯被打开了。{% term action %}（动作）则使某事发生，例如打开一盏灯。

在自动化中，事件可以作为{% term trigger %}（触发器），但不能作为{% term condition %}（条件）。条件检查某事当前是否为真，而事件在它发生的那一刻就结束了。由事件启动的自动化按以下顺序运行：

1. 触发器：一个事件发生。
2. 条件（可选）：自动化检查是否应该继续，例如，基于事件中的数据。
3. 动作：自动化使某事发生。

动作可以创建它们自己的事件。当执行诸如 `light.turn_on` 之类的动作时，Home Assistant 会触发一个 `call_service` 事件。如果灯随后打开，则会跟随一个 `state_changed` 事件。自动化中的其他步骤，例如延迟或条件，不会触发这些事件。要从自动化或脚本中触发事件，请使用[**触发手动事件**](/home-assistant/actions/event/)动作。

可视化自动化编辑器中的大多数触发器都建立在事件之上。例如，[**状态改变**](/home-assistant/triggers/state/)触发器会监听您所选实体的 `state_changed` 事件。当某物具有状态时，例如灯、门传感器或人的位置，请使用**状态改变**触发器。它比您自己监听事件更容易设置。

当没有可监听的状态时，请使用[**手动事件接收**](/home-assistant/triggers/event/)触发器：

- 发生了不改变状态的事情，例如按下按钮。许多集成将这些表示为[事件实体](#event-entities)，但有些集成会在事件总线上触发事件。例如，请参阅 [deCONZ 事件](/home-assistant/integrations/deconz/#finding-your-events)。
- 一个脚本或自动化使用**触发手动事件**动作触发您自己的事件，而另一个自动化对其做出反应。
- Home Assistant 本身发生了变化，例如添加了用户或集成完成加载。

## 状态改变事件

每当{% term entity %}（实体）的{% term state %}（状态）或属性发生变化时，Home Assistant 都会触发一个 `state_changed` 事件。此事件包含该实体之前的状态和新状态。

状态改变事件只是事件总线上的一种事件类型。其他类型，例如[核心事件](#core-events)，帮助集成协同工作。

### 事件实体

状态改变事件与[事件实体](/home-assistant/integrations/event/)不同。事件实体是一种表示已发生事情的实体，例如按下按钮。与所有其他实体一样，它也会产生状态改变事件。

两者各有自己的触发器：

- 要从事件总线上的事件启动自动化，请使用[**手动事件接收**](/home-assistant/triggers/event/)触发器。
- 要在事件实体（例如门铃）检测到特定类型的事件时启动自动化，请使用[**事件接收**](/home-assistant/triggers/event.received/)触发器。

## 每个事件中的字段

所有事件都共享以下基本字段：

- `event_type`：事件的类型。示例：`call_service`。
- `origin`：事件的来源。`REMOTE`（从 API 传入，例如 webhook）或 `LOCAL`（其他所有情况）。
- `time_fired`：事件触发的时间。示例：`2022-01-28T12:19:53.736380+00:00`。
- `context`：包含[上下文](https://contributors.home-assistant.io/data/reference/data-model/)的字典。示例：`{"id": "123", "parent_id": null, "user_id": "abc"}`。

此外，所有事件都包含一个带有事件特定信息的 `data` 字典。这些将在下面描述。

## 核心事件

### `area_registry_updated`

当区域被创建、更新或移除，或者区域被重新排序时，会触发此事件。

- `action`：发生了什么变化。`create`、`update`、`remove` 或 `reorder`。
- `area_id`：区域的标识符。当区域被重新排序时为 `null`。

### `call_service`

当服务动作被执行时会触发此事件。

- `domain`：动作的域。示例：`light`。
- `service`：被执行的服务动作。示例：`turn_on`。
- `service_data`：包含调用参数的字典。示例：`{"brightness": 120}`。

### `category_registry_updated`

当分类被创建、更新或移除时会触发此事件。

- `action`：发生了什么变化。`create`、`update` 或 `remove`。
- `scope`：分类的使用位置。示例：`automation`。
- `category_id`：分类的标识符。

### `component_loaded`

当新的集成被加载并初始化后会触发此事件。

在 Home Assistant 启动期间加载的每个集成都会触发此事件，但自动化引擎最后启动。这意味着您无法在启动期间使用此事件来运行自动化，因为自动化引擎会错过这些事件。

- `component`：刚刚完成初始化的集成的域。示例：`light`。

### `core_config_updated`

当核心配置被更新时会触发此事件，例如，当位置被更改时。在 Home Assistant 启动期间也会触发此事件。

当您更改配置时，事件数据包含已更改的设置，例如 `latitude` 和 `longitude`。当事件在启动期间触发时，它不包含额外的数据。

### `data_entry_flow_progressed`

当数据输入流程发生变化时会触发此事件。前端使用它来重新加载流程状态。

- `handler`：流程处理器。
- `flow_id`：流程的标识。
- `refresh`：始终为 `true`。告诉前端重新加载流程。

### `device_registry_updated`

当设备被添加、更新或移除时会触发此事件。

- `action`：发生了什么变化。`create`、`update` 或 `remove`。
- `device_id`：设备的标识符。
- `changes`：仅用于 `update`。包含已更改字段之前值的字典。
- `device`：仅用于 `remove`。包含被移除设备数据的字典。

### `entity_registry_updated`

当实体被添加到实体注册表、在其中更新或从中移除时会触发此事件。

- `action`：发生了什么变化。`create`、`update` 或 `remove`。
- `entity_id`：实体的标识符。示例：`light.kitchen`。
- `changes`：仅用于 `update`。包含已更改字段之前值的字典。
- `old_entity_id`：仅用于 `update`，且仅在实体 ID 已更改时。之前的实体 ID。

### `floor_registry_updated`

当楼层被创建、更新或移除，或者楼层被重新排序时会触发此事件。

- `action`：发生了什么变化。`create`、`update`、`remove` 或 `reorder`。
- `floor_id`：楼层的标识符。当楼层被重新排序时不包含。

### `homeassistant_start`, `homeassistant_started`

这些事件在 Home Assistant 启动期间按以下顺序触发：

1. `homeassistant_start`
2. `homeassistant_started`

这些事件不包含额外的数据。

要在 Home Assistant 启动时触发自动化，请使用 [Home Assistant 触发器](/home-assistant/triggers/homeassistant/)，而不是监听这些事件。

### `homeassistant_stop`, `homeassistant_final_write`, `homeassistant_close`

这些事件在 Home Assistant 关闭期间按以下顺序触发：

1. `homeassistant_stop`
2. `homeassistant_final_write`
3. `homeassistant_close`

这些事件不包含额外的数据。

您不能在自动化中使用 `homeassistant_final_write` 和 `homeassistant_close`，因为在它们触发时自动化引擎已经停止。

要在 Home Assistant 停止时触发自动化，请使用 [Home Assistant 触发器](/home-assistant/triggers/homeassistant/)，而不是监听这些事件。

### `label_registry_updated`

当标签被创建、更新或移除时会触发此事件。

- `action`：发生了什么变化。`create`、`update` 或 `remove`。
- `label_id`：标签的标识符。

### `logbook_entry`

当条目被添加到日志簿时会触发此事件。

- `name`：实体的名称。示例：`Kitchen light`。
- `message`：消息。示例：`was turned on`。
- `domain`：可选，条目的域。示例：`light`。
- `entity_id`：可选，被记录实体的标识符。

### `repairs_issue_registry_updated`

当修复问题被创建、更新或移除时会触发此事件。

- `action`：发生了什么变化。`create`、`update` 或 `remove`。
- `domain`：创建该问题的集成的域。示例：`homeassistant`。
- `issue_id`：问题的标识符。

### `service_registered`

当新的服务动作在 Home Assistant 中被注册后会触发此事件。

- `domain`：提供此动作的集成的域。示例：`light`。
- `service`：服务动作的名称。示例：`turn_on`。

### `service_removed`

当服务动作从 Home Assistant 中被移除后会触发此事件。

- `domain`：提供此动作的集成的域。示例：`light`。
- `service`：服务动作的名称。示例：`turn_on`。

### `state_changed`

当实体的状态或属性发生变化时会触发此事件。它包含实体标识符以及实体的 `new_state` 和 `old_state`，均为[状态对象](/home-assistant/topics/state_object/)。

- `entity_id`：已更改实体的标识符。示例：`light.kitchen`。
- `old_state`：实体更改之前的状态。如果状态是首次设置，则为 `null`。
- `new_state`：实体的新状态。如果状态已被移除，则为 `null`。

### `state_reported`

当实体再次报告其状态，但状态及其属性均未改变时会触发此事件。例如，传感器发送与之前相同的温度。

- `entity_id`：实体的标识符。示例：`sensor.outdoor_temperature`。
- `new_state`：实体的当前状态，作为[状态对象](/home-assistant/topics/state_object/)。
- `last_reported`：状态被报告的时间。
- `old_last_reported`：在此之前状态被报告的时间。

您不能在**手动事件接收**触发器中使用此事件。要在状态改变时启动自动化，请改用 `state_changed`。

### `themes_updated`

在主题被设置或重新加载后会触发此事件。它不包含额外的数据。

### `user_added`

当用户被添加后会触发此事件。

- `user_id`：新用户的标识。

### `user_updated`

当用户被更新后会触发此事件。

- `user_id`：被更新用户的标识。

### `user_removed`

当用户被移除后会触发此事件。

- `user_id`：被移除用户的标识。

## 自动化、脚本和场景事件

### `automation_reloaded`

集成：[`automation`](/home-assistant/integrations/automation/)

当自动化被重新加载并因此可能已更改时会触发此事件。

此事件不包含额外的数据。

### `automation_triggered`

集成：[`automation`](/home-assistant/integrations/automation/)

当自动化被触发时会触发此事件。

- `name`：自动化的名称。
- `entity_id`：自动化的标识符。
- `source`：可选，启动自动化的触发器的描述。
- `item_id`：可选，自动化的 `id`。在 UI 中创建的自动化始终具有 `id`。YAML 中的自动化只有在您设置了它时才有。
- `run_id`：可选，此次运行的 ID，由自动化的追踪使用。与 `item_id` 一起设置。

### `scene_reloaded`

集成：[`homeassistant`](/home-assistant/integrations/homeassistant/)

当场景被重新加载并因此可能已更改时会触发此事件。

此事件不包含额外的数据。

### `script_started`

集成：[`script`](/home-assistant/integrations/script/)

当脚本运行时会触发此事件。脚本可以由用户或自动化启动。由此产生的变化可以被追踪，因为所有相关的事件都将与此事件共享相同的上下文。

- `name`：被运行脚本的名称。
- `entity_id`：被运行脚本的标识符。
- `item_id`：脚本的 ID，由其追踪使用。例如，`script.morning_routine` 对应 `morning_routine`。
- `run_id`：此次运行的 ID，由脚本的追踪使用。
