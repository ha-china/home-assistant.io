---
description: 有关如何在 Home Assistant 中设置组的说明。
ha_release: pre 0.7
ha_domain: group
---

**组** {% term integration %} 允许您将多个实体合并为一个实体。作为组成员的实体可以作为整体进行控制和监控。

例如，当您希望将灯具中的多个灯泡作为 Home Assistant 中的单个灯进行控制时，这会很有用。您还可以选择在组中隐藏各个成员实体。

以下实体可以分组：

- [二进制传感器（binary sensors）](/home-assistant/integrations/binary_sensor/)
- [按钮（buttons）](/home-assistant/integrations/button/)
- [日历（calendars）](/home-assistant/integrations/calendar/)
- [覆盖物（covers）](/home-assistant/integrations/cover/)
- [事件（events）](/home-assistant/integrations/event/)
- [风扇（fans）](/home-assistant/integrations/fan/)
- [输入数字（input_numbers）](/home-assistant/integrations/input_number/)
- [灯（lights）](/home-assistant/integrations/light/)
- [锁（locks）](/home-assistant/integrations/lock/)
- [媒体播放器（media players）](/home-assistant/integrations/media_player/)
- [通知（notifications）](/home-assistant/integrations/notify/)
- [数字（numbers）](/home-assistant/integrations/number/)
- [传感器（sensors）](/home-assistant/integrations/sensor/)
- [开关（switches）](/home-assistant/integrations/switch/)
- [阀门（valves）](/home-assistant/integrations/valve/)

{% include integrations/config_flow.md %}

{% note %}
通知实体只能通过 UI 进行分组。
旧版通知动作只能通过 YAML 配置进行分组。
{% endnote %}

## 组行为

### 二进制传感器、灯和开关组

简而言之，当任一组成员实体为 `on` 时，组也将为 `on`。组行为的完整概述：

- 如果所有组成员均为 `unavailable`，则组状态为 `unavailable`。
- 否则，如果所有组成员均为 `unknown` 或 `unavailable`，则组状态为 `unknown`。
- 否则，如果至少有一个组成员为 `on`，则组状态为 `on`。
- 否则，组状态为 `off`。

二进制传感器、灯和开关组允许您设置“所有实体”选项。启用后，组行为会反转，组的所有成员都必须为 `on`，组才会也变为 `on`。启用“所有实体”选项时组行为的完整概述：

- 如果所有组成员均为 `unavailable`，则组状态为 `unavailable`。
- 否则，如果至少有一个组成员为 `unknown` 或 `unavailable`，则组状态为 `unknown`。
- 否则，如果至少有一个组成员为 `off`，则组状态为 `off`。
- 否则，组状态为 `on`。

{% note %}
对于使用 HS 颜色模式的灯组：当灯组包含两个或更多颜色均匀间隔的灯时（两个灯相隔 180°，三个灯相隔 120°，依此类推），灯组的平均颜色*可能*会默认为 0°（红色）或 180°（浅蓝色）。这是因为在色轮上对相反色相取平均，由于色相值的环绕方式，在数学上可能会导致意外的颜色。为避免此问题，请考虑为您的灯使用 RGB 颜色模式，或避免将颜色完全相反的灯分到一组。
{% endnote %}

### 按钮组

组状态是分组按钮上次被按下的时间。

- 如果所有组成员均为 `unavailable`，则组状态为 `unavailable`。
- 否则，组状态是分组按钮上次被按下的时间。

### 日历组

日历组会一起显示其所有成员日历的事件。

- 如果所有组成员均为 `unavailable`，则组状态为 `unavailable`。
- 否则，如果至少有一个组成员有正在进行的事件，则组状态为 `on`。
- 否则，组状态为 `off`。
- 组属性显示所有组成员中的当前事件或下一个即将发生的事件。
- 无法通过日历组创建、编辑或删除事件。请在成员日历中进行这些更改。

### 覆盖物和阀门组
简而言之，当任一组成员实体为 `open` 时，组也将为 `open`。覆盖物和阀门组行为的完整概述：

- 如果所有组成员均为 `unavailable`，则组状态为 `unavailable`。
- 否则，如果所有组成员均为 `unknown` 或 `unavailable`，则组状态为 `unknown`。
- 否则，如果至少有一个组成员为 `opening`，则组状态为 `opening`。
- 否则，如果至少有一个组成员为 `closing`，则组状态为 `closing`。
- 否则，如果至少有一个组成员为 `open`，则组状态为 `open`。
- 否则，组状态为 `closed`。

覆盖物组提供其至少一个成员提供的每一种速度。
当您使用 **打开覆盖物**、**关闭覆盖物** 或 **设置覆盖物位置** 动作并指定速度时，提供该速度的成员会以该速度移动。
所有其他成员会以其自身的默认速度移动，并且该动作不会失败。
速度名称特定于每个集成，因此对类似速度使用不同名称的成员也会以其默认速度移动。

### 事件组

- 如果所有组成员均为 `unavailable`，则组状态为 `unavailable`。
- 否则，组状态是从任一组成员收到的最后一个事件。

### 风扇组
简而言之，当任一组成员实体为 `on` 时，组也将为 `on`。风扇组行为的完整概述：

- 如果所有组成员均为 `unavailable`，则组状态为 `unavailable`。
- 否则，如果所有组成员均为 `unknown` 或 `unavailable`，则组状态为 `unknown`。
- 否则，如果至少有一个组成员为 `on`，则组状态为 `on`。
- 否则，组状态为 `off`。

### 锁组
简而言之，当任一组成员实体为 `unlocked` 时，组也将为 `unlocked`。锁组行为的完整概述：

- 如果所有组成员均为 `unavailable`，则组状态为 `unavailable`。
- 否则，如果所有组成员均为 `unknown` 或 `unavailable`，则组状态为 `unknown`。
- 否则，如果至少有一个组成员为 `jammed`，则组状态为 `jammed`。
- 否则，如果至少有一个组成员为 `opening`，则组状态为 `opening`。
- 否则，如果至少有一个组成员为 `locking`，则组状态为 `locking`。
- 否则，如果至少有一个组成员为 `open`，则组状态为 `open`。
- 否则，如果至少有一个组成员为 `unlocking`，则组状态为 `unlocking`。
- 否则，如果所有组成员均为 `locked`，则组状态为 `locked`。
- 否则，组状态为 `unlocked`。

### 通知实体组

- 如果所有组成员均为 `unavailable`，则组状态为 `unavailable`。
- 否则，组状态是发送到该组的最后一条通知。

### 媒体播放器组

- 如果所有组成员均为 `unavailable`，则组状态为 `unavailable`。
- 否则，如果所有组成员均为 `unknown` 或 `unavailable`，则组状态为 `unknown`。
- 否则，如果所有组成员均为 `buffering`，则组状态为 `buffering`。
- 否则，如果所有组成员均为 `idle`，则组状态为 `idle`。
- 否则，如果所有组成员均为 `paused`，则组状态为 `paused`。
- 否则，如果所有组成员均为 `playing`，则组状态为 `playing`。
- 否则，如果至少有一个组成员不为 `off`、`unavailable` 或 `unknown`，则组状态为 `on`。
- 否则，组状态为 `off`。

### 传感器、数字和输入数字组

- 组状态根据所选的 `type` 进行合并/计算，以确定所收集状态的最小值、最大值、最新值（最后一个）、首个可用值、平均值、中位数、范围、乘积、标准差或总和。
- 成员可以是任何具有数值状态的 `sensor`、`number` 或 `input_number`。
- 如果所有组成员均为 `unavailable` 或缺失，则组状态为 `unavailable`
- 配置变量 `ignore_non_numeric` 控制组在组不为 `unavailable` 时的行为：
   - 当设置为 `false`（默认值）时，组状态按如下方式计算：
      - 如果所有成员都在状态机中并具有数值状态：根据 `type` 计算
      - 否则：设置为 `unknown`
   - 当设置为 `true` 时，组状态按如下方式计算：
      - 如果至少有一个成员具有数值状态：根据 `type` 计算
      - 否则：设置为 `unknown`
- 变量 `ignore_non_numeric` 可以与类型 `first_available` 结合使用，以始终从组中获取首个可用的数值状态。
- 类型 `stdev` 计算样本标准差，这需要至少两个数值状态。如果少于两个，则不为 `unavailable` 的组将具有状态 `unknown`，无论 `ignore_non_numeric` 设置为何。

## 管理组

要编辑组，请转到 **{% my helpers title="**Settings** > **Devices & services** > **Helpers**" %}**。在列表中找到并选择该组。

![组成员](/home-assistant/images/integrations/group/Group_settings.png)

### 组选项

要向现有组添加或移除实体，请点击 `Group options`，所有现有实体都列在 `members` 部分中，您可以在其中添加和移除实体。

![组成员](/home-assistant/images/integrations/group/Group_members.png)

要隐藏组的成员，以便只显示组，请打开 **隐藏成员**。保存时，Home Assistant 会隐藏成员实体；关闭该选项时，会再次显示它们。有关隐藏的作用，请参阅 [隐藏实体](/home-assistant/docs/configuration/customizing-entities/#hidden-entities)。

### 组属性

以下是组可用的属性。

| 属性                            | 数据                                                                                                                            |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------- |
| `entity_id`                          | 组中所有 `entity_id` 的列表。                                                                                     |

## YAML 配置

或者，也可以通过 YAML 手动配置和设置此集成。以下是使用 {% term "`configuration.yaml`" %} 文件时如何配置组的示例。

二进制传感器组的 YAML 配置示例：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: group
    name: "Patio Doors"
    device_class: opening
    entities:
      - binary_sensor.door_left_contact
      - binary_sensor.door_right_contact
```

按钮组的 YAML 配置示例：

```yaml
# Example configuration.yaml entry
button:
  - platform: group
    name: "Restart all ESPHome devices"
    entities:
      - button.device_1_restart
      - button.device_2_restart
```

日历组的 YAML 配置示例：

```yaml
# Example configuration.yaml entry
calendar:
  - platform: group
    name: "Family"
    entities:
      - calendar.work
      - calendar.school
```

覆盖物组的 YAML 配置示例：

```yaml
# Example configuration.yaml entry
cover:
  - platform: group
    name: "Window Covers"
    device_class: window
    entities:
      - cover.hall_window
      - cover.living_room_window
```

事件组的 YAML 配置示例：

```yaml
# Example configuration.yaml entry
event:
  - platform: group
    name: "Remote events"
    entities:
      - event.remote_button_1
      - event.remote_button_2
      - event.remote_button_3
      - event.remote_button_4
```

风扇组的 YAML 配置示例：

```yaml
# Example configuration.yaml entry
fan:
  - platform: group
    name: "Downstairs Fans"
    entities:
      - fan.lanai_west
      - fan.lanai_south
      - fan.lanai_east
```

灯组的 YAML 配置示例：

```yaml
# Example configuration.yaml entry
light:
  - platform: group
    name: "Kitchen Lights"
    entities:
      - light.kitchen_ceiling_lights
      - light.kitchen_under_cabinet_lights
      - light.kitchen_spot_lights
      - light.pendant_lights
```

锁组的 YAML 配置示例：

```yaml
# Example configuration.yaml entry
lock:
  - platform: group
    name: "House Locks"
    entities:
      - lock.front_door
      - lock.back_door
```

媒体播放器组的 YAML 配置示例：

```yaml
# Example configuration.yaml entry
media_player:
  - platform: group
    entities:
      - media_player.kitchen_tv
      - media_player.living_room_tv
```

传感器组的 YAML 配置示例：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: group
    type: mean
    entities:
      - sensor.temperature_kitchen
      - sensor.temperature_hallway
```

开关组的 YAML 配置示例：

```yaml
# Example configuration.yaml entry
switch:
  - platform: group
    entities:
      - switch.tv
      - switch.soundbar
```

阀门组的 YAML 配置示例：

```yaml
# Example configuration.yaml entry
valve:
  - platform: group
    name: "Garden Valves"
    entities:
      - valve.front_garden
      - valve.back_garden
```

{% configuration %}
entities:
  description: 要包含在组中的实体列表。
  required: true
  type: [string, list]
name:
  description: 组的名称。
  required: false
  type: string
unique_id:
  description: 唯一标识此组的 ID。如果两个组具有相同的唯一 ID，Home Assistant 将引发错误。为组提供唯一 ID 后，可以通过 UI 自定义组名称、图标和区域。
  required: false
  type: string
all:
  description: 仅适用于 `binary_sensor`、`light` 和 `switch` 组。如果只有当**所有**分组实体都为 *on* 时组状态才应变为 *on*，请将此设置为 `true`。
  required: false
  type: boolean
  default: false
type:
  description: "仅适用于 `sensor` 组。传感器类型：`min`、`max`、`last`、`first_available`、`mean`、`median`、`range`、`product`、`stdev` 或 `sum`。"
  type: string
  required: true
ignore_non_numeric:
  description: 仅适用于 `sensor` 组。控制[当组成员具有非数值状态时如何计算状态](#sensor-number-and-input_number-groups)。
  type: boolean
  required: false
  default: false
unit_of_measurement:
  description: 仅适用于 `sensor` 组。设置传感器的测量单位。当设置了 `device_class` 时，单位必须是[该设备类别所列单位](/home-assistant/integrations/sensor/#list-of-available-device-classes)之一。
  type: string
  required: false
device_class:
  description: 仅适用于 `binary_sensor`、`cover` 和 `sensor` 组。根据[二进制传感器](/home-assistant/integrations/binary_sensor/#device-class)、[覆盖物](/home-assistant/integrations/cover/#list-of-available-device-classes)或[传感器](/home-assistant/integrations/sensor/#device-class)的可用选项设置设备类别。覆盖物组不会从其成员获取设备类别。如果未设置，则覆盖物组没有设备类别。对于在 UI 中创建的覆盖物组，您可以在实体设置中[更改设备类别](/home-assistant/integrations/cover/#changing-the-device-class-of-a-cover)。
  type: string
  required: false
state_class:
  description: 仅适用于 `sensor` 组。根据[可用选项](/home-assistant/integrations/sensor/#state-class)设置传感器的状态类别。
  type: string
  required: false
{% endconfiguration %}

## 通知动作组

通知动作组用于将多个通知动作合并为一个。这样，您可以通过执行单个动作向多个设备发送通知。

不要将通知动作组与[通知实体组](/home-assistant/integrations/group/#notify-entity-groups)混淆。通知实体组可以通过 UI 使用 **通知组** {% term helper %} 创建，而通知动作组目前只能通过 YAML 配置使用。

```yaml
# Example configuration.yaml entry
notify:
  - platform: group
    name: "My notification group"
    services:
      - action: html5
        data:
          target: "macbook"
      - action: mobile_app_pauluus
```

{% configuration %}
name:
  description: 设置参数 `name` 可设置组的名称。
  required: true
  type: string
services:
  description: 要包含在组中的所有动作的列表。
  required: true
  type: list
  keys:
    action:
      description: 实体 ID 的名称部分。例如，如果您通常使用 `notify.html5`，只需填写 `html5`。请注意，这里必须全部使用小写。尽管实际的通知动作中可能包含大写字母！
      required: true
      type: string
    data:
      description: 一个字典，包含要添加到所有通知负载中的参数。这可以是负载中有效的任何内容，例如 `data`、`message`、`target` 或 `title`。由动作指定的参数将覆盖此处配置的值。
      required: false
      type: string
{% endconfiguration %}

## 旧式组

这种组是组的一种特殊情况，只能通过 YAML 配置使用。

**我们不再建议使用这些旧式组。** 它们仍受支持，但我们建议使用上文所述的组。

过去，Home Assistant 使用组在 Home Assistant UI 中对实体进行视觉分组；这是判断哪些实体会显示在仪表盘单张卡片上的唯一方式。现在情况已不再如此，因为我们现在有了出色的 UI 编辑器和仪表盘功能。

然而，旧式组仍然存在于 Home Assistant 的核心中。
一方面，它们更灵活（目前可以使用更多实体类型）；但另一方面，它们使用起来也更受限且更复杂。

其使用受限之处在于，这些旧式组被编写为通用形式，而上述新式组旨在完全替代其成员（例如，如上所述的灯组具有所有灯的功能）。除了只能通过手动 YAML 配置使用外，它们在自定义方面的 UI 支持也有限。

旧式组的 YAML 配置示例：

```yaml
# Example configuration.yaml entry
group:
  kitchen:
    name: "Kitchen Group"
    entities:
      - switch.kitchen_pin_3
  climate:
    name: "Climate Group"
    entities:
      - sensor.bedroom_temp
      - sensor.porch_temp
  awesome_people:
    name: "Awesome People"
    entities:
      - device_tracker.dad_smith
      - device_tracker.mom_smith
```

{% configuration %}
name:
  description: 组的名称。
  required: false
  type: string
entities:
  description: 要分组的实体列表。
  required: true
  type: list
all:
  description: 如果只有当**所有**分组实体都为 *on* 时组状态才应变为 *on*，请将此设置为 `true`。
  required: false
  type: boolean
  default: false
icon:
  description: 在前端显示的图标。
  required: false
  type: string
{% endconfiguration %}

旧式组可以使用以下域的实体来计算组状态：

- `alert`
- `alarm_control_panel`
- `automation`
- `binary_sensor`
- `calendar`
- `climate`
- `cover`
- `device_tracker`
- `fan`
- `humidifier`
- `input_boolean`
- `light`
- `lock`
- `media_player`
- `person`
- `plant`
- `remote`
- `script`
- `switch`
- `vacuum`
- `water_heater`

{% note %}
除这些之外的平台域不支持与旧式组一起使用，将来也不会支持其他域。
{% endnote %}

当成员实体都具有单一的 `on` 和 `off` 状态时，组状态将按如下方式计算：

| 域         | on       | off      |
| -------------- | -------- | -------- |
| device_tracker | home     | not_home |
| cover          | open     | closed   |
| lock           | unlocked | locked   |
| person         | home     | not_home |
| media_player   | ok       | problem  |

当组包含来自具有多个 `on` 状态的域或仅使用 `on` 和 `off` 的域的实体时，组状态将为 `on` 或 `off`。

可以创建系统无法计算组状态的组。包含来自不支持域的实体的组将始终具有未知状态。

这些组仍可以在模板中通过 [`expand()`](/home-assistant/template-functions/expand/) 函数使用，并使用 `homeassistant.turn_on` 和 `homeassistant.turn_off` 动作调用，等等。

### 属性

以下是旧式组可用的属性。

| 属性                            | 数据                                                                                                         |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `entity_id`                          | 组中所有 `entity_id` 的列表。                                                                  |
| `order`                              | 表示实体创建顺序的整数，从 `0` 开始。                           |
| `auto`                               | 始终设置为 `true` 的布尔值。仅出现在使用 `set` 动作创建的组中。   |

{% include integrations/actions.md %}
