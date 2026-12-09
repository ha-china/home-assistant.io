---
description: 关于如何在 Home Assistant 中创建模板实体的说明。
ha_release: 0.12
ha_domain: template
related:
  - docs: /docs/templating/
    title: 关于模板
  - docs: /docs/templating/patterns/
    title: 常见模板模式
  - docs: /docs/templating/debugging/
    title: 调试模板
  - docs: /template-functions/
    title: 模板函数参考
  - docs: /docs/configuration/
    title: 配置文件
  - docs: /docs/blueprint/
    title: 关于蓝图
---

**Template**（模板）{% term integration %} 允许创建从其他数据派生其值的实体。这是通过为实体的属性（如名称或状态）指定[模板](/home-assistant/docs/templating/)来实现的。

目前 Home Assistant 支持以下实体类型：

- [警报控制面板](#alarm-control-panel)
- [二进制传感器](#binary-sensor)
- [按钮](#button)
- [空调（Climate）](#climate)
- [卷帘（Cover）](#cover)
- [设备追踪器](#device-tracker)
- [事件](#event)
- [风扇](#fan)
- [图像](#image)
- [灯](#light)
- [锁](#lock)
- [媒体播放器](#media-player)
- [数字（Number）](#number)
- [选择（Select）](#select)
- [传感器](#sensor)
- [开关](#switch)
- [更新](#update)
- [吸尘器](#vacuum)
- [热水器](#water-heater)
- [天气](#weather)

{% include integrations/config_flow.md %}

{% important %}
要通过用户界面添加 **{% my helpers title="辅助元素" %}**，您的 {% term "`configuration.yaml`" %} 中应包含 `default_config:`。除非您删除了它，否则默认情况下它应该已经存在。
{% endimportant %}

{% note %}
使用用户界面进行配置提供的选项子集较为有限，使此集成更易于使用，同时覆盖了大多数使用场景。

如果您的使用场景需要更具体的功能，此集成的手动 [YAML 配置部分](#yaml-configuration)可能会提供这些功能。
{% endnote %}

### 从用户界面创建模板辅助元素

您可以从用户界面创建基于状态的模板实体。要创建基于状态的模板实体辅助元素：

1. 前往 {% my helpers title="**设置** > **设备与服务** > **辅助元素**" %}，然后选择 **创建辅助元素**。
2. 在列表中搜索并选择 **Template**。
3. 在 **模板辅助元素** 对话框中，选择您要创建的模板辅助元素的实体平台。
4. 输入 **名称** 和其他选项。有关详细信息，请参阅本页下方该平台的 **用户界面中的选项** 部分。
5. 选择 **提交** 以保存该辅助元素。

创建模板辅助元素后，您可以随时在 **{% my helpers title="设置 > 设备与服务 > 辅助元素" %}** 中更改其选项。选择该辅助元素，然后选择 **设置** {% icon "mdi:cog-outline" %}。

## YAML 配置

实体在您的 YAML 配置文件中的 `template:` 键下定义。您可以将多个配置块定义为列表。每个块可以定义任何受支持类型的实体，并且可以包含可选的更新触发器。

旧格式（在 `sensor:` 等平台键下使用 `platform: template`）已不再受支持。如果您的配置仍在使用它，Home Assistant 会显示一个修复提示。

### 基于状态的模板实体

默认情况下，模板实体会在模板中引用的任何数据更新时立即更新。

例如，您可以创建一个取两个传感器平均值的模板。只要任一源传感器更新，Home Assistant 就会更新您的模板传感器。

```yaml
template:
  - sensor:
      - name: "Average temperature"
        unit_of_measurement: "°C"
        state: >
          {% set bedroom = states('sensor.bedroom_temperature') | float %}
          {% set kitchen = states('sensor.kitchen_temperature') | float %}

          {{ ((bedroom + kitchen) / 2) | round(1, default=0) }}
```

### 基于触发器的模板实体

如果您想更好地控制实体何时更新，可以定义触发器。触发器遵循与[自动化中的触发器][trigger-doc]相同的格式，工作方式也完全相同。此功能是基于 webhook 数据创建实体（[示例](#trigger-based-sensor-and-binary-sensor-storing-webhook-information)）或按计划更新实体的绝佳方式。

每当触发器响应时，所有相关实体都会重新渲染，并且可以在模板中访问[触发器数据](/home-assistant/docs/automation/trigger-data/)。

当模板中引用的状态发生变化时，基于触发器的实体不会自动更新。可以通过为您希望触发更新的每个实体定义一个[状态改变触发器](/home-assistant/docs/automation/trigger/#state-trigger)来重新添加此功能。

没有 `from`、`to`、`not_from` 或 `not_to` 的**状态改变**触发器也会在仅实体的属性发生变化时触发。要仅在状态本身发生变化时触发，请添加 `to: null`。有关详细信息，请参阅[状态改变触发器](/home-assistant/triggers/state/#good-to-know)。

{% important %}
请小心针对此模板实体本身，或针对其状态或属性由它计算得出的实体的触发器。除非模板在更新后不再变化，否则每次更新都会再次触发该触发器，这种循环可能导致 Home Assistant 无响应。
{% endimportant %}

当 Home Assistant 重启时，基于触发器的模板实体的状态（包括属性）会被恢复。这不适用于按钮、图像和更新实体。

{% note %}
按钮不支持 `triggers`、`trigger_variables` 或 `actions` 选项。
{% endnote %}

```yaml
# Example configuration entry
template:
  - triggers:
      - trigger: time_pattern
        # This updates every night
        hours: 0
        minutes: 0
    sensor:
      # Keep track how many days have past since a date
      - name: "Not smoking"
        state: '{{ ( ( as_timestamp(now()) - as_timestamp(strptime("06.07.2018", "%d.%m.%Y")) ) / 86400 ) | round(default=0) }}'
        unit_of_measurement: "Days"
```

#### 触发器变量

某些触发器选项接受模板，例如事件触发器的事件类型。要在这些选项中使用您自己的值，请在 `trigger_variables` 下定义它们。其工作方式与[自动化中的触发器变量](/home-assistant/docs/automation/trigger/#trigger-variables)相同。

触发器变量使用[受限模板](/home-assistant/docs/templating/limited-templates/)，因此它们无法使用诸如 `states()` 之类的函数。Home Assistant 在配置加载或重新加载时渲染它们一次。如果触发器变量无法渲染，Home Assistant 会记录错误，并且不会为该条目设置触发器。

渲染后，触发器变量也可用于 `variables`、`conditions`、`actions` 以及所有实体模板。实体动作（例如开关的 `turn_on` 动作）甚至可以在触发器响应之前使用它们。

如果在多个位置定义了相同的名称，Home Assistant 将使用以下优先级顺序：

1. 实体动作接收到的变量，例如灯的 `turn_on` 动作中的 `brightness`
2. 触发器数据，例如 `trigger`
3. 在 `variables` 下定义的变量
4. 在 `trigger_variables` 下定义的变量

```yaml
# Example configuration entry
template:
  - trigger_variables:
      prefix: kitchen
    triggers:
      - trigger: event
        event_type: "{{ prefix }}_motion"
    variables:
      label: "{{ prefix }} motion"
    sensor:
      - name: "Kitchen motion"
        state: "{{ label }}"
```

### 配置参考

{% configuration trigger-based %}
actions:
  description: 定义当触发器响应时要运行的动作（仅适用于基于触发器的实体）。可选。动作脚本设置的变量在评估实体模板时可用。这可用于通过动作与任何内容交互，特别是带有[响应数据](/home-assistant/docs/automation/action/#action-response-data)的动作。[参见动作文档](/home-assistant/docs/automation/action)。
  required: false
  type: list
conditions:
  description: 定义在触发器响应之后、执行任何动作或执行传感器更新之前必须满足的条件（仅适用于基于触发器的实体）。可选。[参见条件文档](/home-assistant/docs/automation/condition)。
  required: false
  type: list
triggers:
  description: 定义一个或多个自动化触发器以更新实体。可选。如果省略，则基于引用的实体进行更新。[参见触发器文档](/home-assistant/docs/automation/trigger)。
  required: false
  type: list
trigger_variables:
  description: 变量定义的键值对，可用于接受模板的触发器选项中（仅适用于基于触发器的实体）。需要 `triggers`。值只能使用[受限模板](/home-assistant/docs/templating/limited-templates/)，并在配置加载或重新加载时渲染。渲染后的值也可用于 `variables`、`conditions`、`actions` 和实体模板。[参见触发器变量](#trigger-variables)。
  required: false
  type: map
  keys:
    "variable_name: value":
      description: 变量名称及对应的值。
      required: true
      type: string
unique_id:
  description: 此配置块的唯一 ID。它会作为此块中所有实体的所有唯一 ID 的前缀。
  required: false
  type: string
variables:
  description: 变量定义的键值对，可在下方的模板中引用和使用。主要由蓝图使用。对于基于状态的模板实体，变量仅在配置加载或重新加载时解析。基于触发器的模板实体则在触发器和动作之间解析变量。
  required: false
  type: map
  keys:
    "variable_name: value":
      description: 变量名称及对应的值。
      required: true
      type: string

{% endconfiguration %}

## 通用实体选项

每个实体平台都有自己的一组配置选项，但有一些通用选项可用于所有实体平台。

```yaml
# Example configuration.yaml entry
template:
  - binary_sensor:
      # Common configuration options
    - default_entity_id: binary_sensor.my_alert
      unique_id: my_unique_sensor_id
      variables:
        my_entity: sensor.watts
      availability: "{{ my_entity | has_value }}"
      icon: "{{ 'mdi:flash-alert' if states(my_entity) | float > 100 else 'mdi:flash' }}"
      name: "{{ states(my_entity) }} Alert"
      # Entity specific configuration options
      state: "{{ states(my_entity) | float > 100}}"
      device_class: problem
```

{% configuration device %}
  availability:
    description: 定义一个模板以获取实体的 `available` 状态。如果模板渲染失败或返回 `True`、`"1"`、`"true"`、`"yes"`、`"on"`、`"enable"` 或非零数字，则实体为 `available`。如果模板返回任何其他值，则实体为 `unavailable`。如果未配置，则实体始终为 `available`。请注意，字符串比较不区分大小写；允许使用 `"TrUe"` 和 `"yEs"`。
    required: false
    type: template
    default: true
  conditions:
    description: 定义在执行模板实体更新之前必须满足的条件（仅适用于基于触发器的实体）。可选。[参见条件文档](/home-assistant/docs/automation/condition)。
    required: false
    type: list
  default_entity_id:
    description: 使用 `default_entity_id` 而不是名称来自动生成实体 ID。例如，`sensor.my_awesome_sensor`。在不使用 `unique_id` 的情况下，如果该实体 ID 可用，则实体 ID 会在重启或重新加载期间更新。如果该实体 ID 已存在，则会在末尾创建一个带数字的实体 ID。在与 `unique_id` 一起使用时，`default_entity_id` 仅在实体首次添加时使用。域名必须与平台匹配，例如，传感器使用 `sensor.`。
    required: false
    type: string
  icon:
    description: 为实体的图标定义一个模板。
    required: false
    type: template
  picture:
    description: 为实体的实体图片定义一个模板。
    required: false
    type: template
  name:
    description: 定义一个模板以获取实体的名称。
    required: false
    type: template
  unique_id:
    description: 唯一标识此实体的 ID。如果可用，它会与配置块的唯一 ID 组合。这允许从 Web 界面更改 `name`、`icon` 和 `entity_id`。从 Web 界面更改 `entity_id` 会覆盖 `default_entity_id` 中的值。
    required: false
    type: string
  variables:
    description: 变量定义的键值对，可在下方的模板中引用和使用。主要由蓝图使用。对于基于状态的模板实体，变量仅在配置加载或重新加载时解析。基于触发器的模板实体则在触发器和动作之间解析变量。
    required: false
    type: map
    keys:
      "variable_name: value":
        description: 变量名称及对应的值。
        required: true
        type: string

{% endconfiguration %}

## 警报控制面板

模板警报控制面板平台允许您创建警报控制面板，使用模板定义状态，并使用脚本定义每个动作。

警报控制面板实体可以在前端的辅助元素部分或通过 YAML 创建。

### 用户界面中的选项

{% configuration_basic %}
Name:
  description: 警报控制面板的名称。
State:
  description: 面板状态的模板。仅识别 `armed_away`、`armed_custom_bypass`、`armed_home`、`armed_night`、`armed_vacation`、`arming`、`disarmed`、`disarming`、`pending` 和 `triggered`。
Actions on disarm:
  description: 面板撤防时运行的动作。
Actions on arm away:
  description: 面板布防为离家模式时运行的动作。
Actions on arm custom bypass:
  description: 面板布防为自定义绕过模式时运行的动作。
Actions on arm home:
  description: 面板布防为在家模式时运行的动作。
Actions on arm night:
  description: 面板布防为夜间模式时运行的动作。
Actions on arm vacation:
  description: 面板布防为度假模式时运行的动作。
Actions on trigger:
  description: 面板触发时运行的动作。
Code arm required:
  description: 布防面板时是否必须输入代码。
Code format:
  description: 是否需要代码以及代码类型。接受 **Number**、**Text** 或 **No code format**。
Device:
  description: 要将此辅助元素附加到的现有设备。
Availability:
  description: 获取实体可用状态的模板。您可以在 **Additional options** 下找到此选项。
{% endconfiguration_basic %}

### YAML 中的选项

{% configuration alarm_control_panel %}
alarm_control_panel:
  description: 警报控制面板列表
  required: true
  type: list
  keys:
    arm_away:
      description: 定义当警报布防为离家模式时运行的动作。接收变量 `code`。
      required: false
      type: action
    arm_custom_bypass:
      description: 定义当警报布防为自定义绕过模式时运行的动作。接收变量 `code`。
      required: false
      type: action
    arm_home:
      description: 定义当警报布防为在家模式时运行的动作。接收变量 `code`。
      required: false
      type: action
    arm_night:
      description: 定义当警报布防为夜间模式时运行的动作。接收变量 `code`。
      required: false
      type: action
    arm_vacation:
      description: 定义当警报布防为度假模式时运行的动作。接收变量 `code`。
      required: false
      type: action
    attributes:
      description: >
        为实体的属性定义模板。以下属性不允许在 attributes 映射中使用：`code_format`、`changed_by` 和 `code_arm_required`。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及对应的模板。
          required: true
          type: template
    code_arm_required:
      description: 如果为 true，则布防警报需要代码。
      required: false
      type: boolean
      default: true
    code_format:
      description: "`number`、`text` 或 `no_code` 之一。用于布防/撤防警报的代码格式。"
      required: false
      type: string
      default: number
    disarm:
      description: 定义当警报撤防时运行的动作。接收变量 `code`。
      required: false
      type: action
    optimistic:
      description: 定义警报控制面板是否以乐观模式工作的标志。启用后，当通过 UI 或动作布防、撤防或触发警报控制面板时，其状态会立即更新，而无需等待 `state` 中定义的模板更新。禁用时，警报控制面板仅在 `state` 模板返回新值时更新。如果您未设置 `optimistic` 且未定义 `state` 模板，则警报控制面板以乐观模式工作。
      required: false
      type: boolean
      default: "`true` without a `state` template, otherwise `false`"
    state:
      description: "定义一个模板以设置警报面板的状态。仅使用状态 `armed_away`、`armed_custom_bypass`、`armed_home`、`armed_night`、`armed_vacation`、`arming`、`disarmed`、`disarming`、`pending` 和 `triggered`。"
      required: false
      type: template
    trigger:
      description: 定义当警报触发时运行的动作。接收变量 `code`。
      required: false
      type: action
{% endconfiguration %}

### YAML 示例
```yaml
# Example state-based configuration.yaml entry
template:
  - alarm_control_panel:
      - name: "Alarm Control Panel 1"
        state: "{{ states('input_select.panel_1_state') }}"
        arm_away:
          action: script.arm_panel_away
        arm_home:
          action: script.arm_panel_home
        disarm:
          action: script.disarm_panel
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: input_select.panel_1_state
    alarm_control_panel:
      - name: "Alarm Control Panel 1"
        state: "{{ states('input_select.panel_1_state') }}"
        arm_away:
          action: script.arm_panel_away
        arm_home:
          action: script.arm_panel_home
        disarm:
          action: script.disarm_panel
```

## 二进制传感器（Binary Sensor）

模板二进制传感器平台允许您使用模板创建二进制传感器，以定义其状态和属性。

二进制传感器实体可以在前端的辅助元素（Helpers）部分创建，也可以通过 YAML 创建。

### UI 中的选项

{% configuration_basic %}
Name:
  description: 二进制传感器的名称。
State:
  description: 一个模板，通过判断值为 true 还是 false 来确定传感器的开/关状态。
Device class:
  description: 用于选择传感器开/关措辞和图标的[设备类别](/home-assistant/integrations/binary_sensor/#device-class)。
Device:
  description: 要将此辅助元素附加到的现有设备。
Availability:
  description: 获取实体可用状态的模板。您可以在**附加选项**下找到此选项。
Delay on:
  description: 在此传感器切换为 `on` 之前，模板状态必须持续满足的时间。您可以在**附加选项**下找到此选项。
Delay off:
  description: 在此传感器切换为 `off` 之前，模板状态必须持续不满足的时间。您可以在**附加选项**下找到此选项。
{% endconfiguration_basic %}

### YAML 中的选项

{% configuration binary-sensor %}
binary_sensor:
  description: 二进制传感器列表
  required: true
  type: list
  keys:
    attributes:
      description: 定义实体属性的模板。属性映射中不允许使用 `device_class` 属性。请改用 `device_class` 选项。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及其对应的模板。
          required: true
          type: template
    auto_off:
      description: "**需要触发器。** 实体渲染为 'on' 后经过多长时间应关闭。这也可以是一个模板。"
      required: false
      type: time
    delay_off:
      description: 在此传感器切换为 `off` 之前，模板状态必须持续***不满足***的时间。这也可以是一个模板。
      required: false
      type: time
    delay_on:
      description: 在此传感器切换为 `on` 之前，模板状态必须持续***满足***的时间（例如 `0:00:05`）。这也可以是一个模板。
      required: false
      type: time
    device_class:
      description: 设置[设备类别](/home-assistant/integrations/binary_sensor/#device-class)，改变 UI 中显示的设备状态和图标。
      required: false
      type: device_class
      default: None
    state:
      description: 如果模板计算结果为 `True`、`yes`、`on`、`enable` 或正数，则传感器为 `on`。如果模板计算结果为 `None`，则传感器为 `unknown`。任何其他值都会将其渲染为 `off`。在前端的实际显示（例如 `Open`/`Closed` 或 `Detected`/`Clear`）取决于传感器的 device_class 值。
      required: true
      type: template

{% endconfiguration %}

### YAML 示例

```yaml
# Example state-based configuration.yaml entry
template:
  - binary_sensor:
      - name: Sun Up
        state: >
          {{ is_state("sun.sun", "above_horizon") }}
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
    - trigger: state
      entity_id: sun.sun
    binary_sensor:
      - name: Sun Up
        state: >
          {{ is_state("sun.sun", "above_horizon") }}
```

### 基于状态的二进制传感器 - 洗衣机运行中

此示例通过监测连接到洗衣机的电能表来创建洗衣机“负载运行中”传感器。在洗衣机运行期间，电能表的读数波动剧烈，即使在洗涤完成之前也经常降到零。通过使用 `delay_off`，我们可以让此传感器仅在洗衣机 5 分钟内没有活动时才关闭。

```yaml
# Example configuration.yaml entry
# Determine when the washing machine has a load running.
template:
  - binary_sensor:
      - name: "Washing Machine"
        delay_off:
          minutes: 5
        state: >
          {{ states('sensor.washing_machine_power') | float > 0 }}
```

### 基于状态的二进制传感器 - 是否有人在家

此示例根据设备追踪和移动传感器的组合来判断是否有人在家。如果您家里有孩子/保姆/祖父母等可能仍在屋内、但在 Home Assistant 中没有可追踪设备的人，这会非常有用。它提供了基于 Wi-Fi 的设备追踪和 Z-Wave 多传感器存在传感器的组合。

```yaml
# Example configuration.yaml entry
template:
  - binary_sensor:
      - name: People home
        state: >
          {{ is_state('device_tracker.sean', 'home')
             or is_state('device_tracker.susan', 'home')
             or is_state('binary_sensor.office_124', 'on')
             or is_state('binary_sensor.hallway_134', 'on')
             or is_state('binary_sensor.living_room_139', 'on')
             or is_state('binary_sensor.porch_ms6_1_129', 'on')
             or is_state('binary_sensor.family_room_144', 'on') }}
```

### 基于状态的二进制传感器 - 带有经纬度属性的设备追踪器传感器

此示例展示了如何将非 GPS（例如 NMAP）设备追踪器与 GPS 设备追踪器组合，同时仍包含经度和纬度属性。

```yaml
# Example configuration.yaml entry
template:
  - binary_sensor:
      - name: My Device
        state: >
          {{ is_state('device_tracker.my_device_nmap', 'home') or is_state('device_tracker.my_device_gps', 'home') }}
        device_class: "presence"
        attributes:
          latitude: >
            {% if is_state('device_tracker.my_device_nmap', 'home') %}
              {{ state_attr('zone.home', 'latitude') }}
            {% else %}
              {{ state_attr('device_tracker.my_device_gps', 'latitude') }}
            {% endif %}
          longitude: >
            {% if is_state('device_tracker.my_device_nmap', 'home') %}
              {{ state_attr('zone.home', 'longitude') }}
            {% else %}
              {{ state_attr('device_tracker.my_device_gps', 'longitude') }}
            {% endif %}
```

### 基于状态的二进制传感器 - 状态变化时更改图标

此示例演示了如何使用模板在状态变化时更改图标。此图标引用了其自身的状态。

```yaml
# Example configuration.yaml entry
template:
  - binary_sensor:
      - name: Sun Up
        state: >
          {{ is_state("sun.sun", "above_horizon") }}
        icon: >
          {% if is_state("binary_sensor.sun_up", "on") %}
            mdi:weather-sunset-up
          {% else %}
            mdi:weather-sunset-down
          {% endif %}
```

### 基于触发器的二进制传感器 - 收到自定义事件时更改状态和图标

一个更高级的用例是像上面那样根据传感器自身的状态设置图标，但由事件触发。此示例演示了一个会短暂开启的二进制传感器，例如按下门铃按钮时。

当收到相应事件时，二进制传感器会开启并设置匹配的图标。5 秒后，二进制传感器会自动关闭。为确保图标得到更新，必须有一个在状态变为 off 时触发的触发器。

```yaml
# Example configuration.yaml entry
template:
  - triggers:
      - trigger: event
        event_type: YOUR_EVENT
      - trigger: state
        entity_id: binary_sensor.doorbell_rang
        to: "off"
    binary_sensor:
      name: doorbell_rang
      icon: "{{ (trigger.platform == 'event') | iif('mdi:bell-ring-outline', 'mdi:bell-outline') }}"
      state: "{{ trigger.platform == 'event' }}"
      auto_off:
        seconds: 5
```

## 按钮（Button）

模板按钮平台允许您使用脚本创建按钮实体，以定义每个动作。

按钮实体可以在前端的辅助元素（Helpers）部分创建，也可以通过 YAML 创建。

### UI 中的选项

{% configuration_basic %}
Name:
  description: 按钮的名称。
Actions on press:
  description: 按下按钮时运行的一个或多个动作。
Device class:
  description: 用于选择按钮措辞和图标的[设备类别](/home-assistant/integrations/button/#device-class)。
Device:
  description: 要将此辅助元素附加到的现有设备。
Availability:
  description: 获取实体可用状态的模板。您可以在**附加选项**下找到此选项。
{% endconfiguration_basic %}

### YAML 中的选项

{% configuration button %}
button:
  description: 按钮列表
  required: true
  type: list
  keys:
    attributes:
      description: 定义实体属性的模板。属性映射中不允许使用 `device_class` 属性。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及其对应的模板。
          required: true
          type: template
    device_class:
      description: 设置[设备类别](/home-assistant/integrations/button/#device-class)，改变 UI 中显示的图标。
      required: false
      type: device_class
    press:
      description: 定义按下按钮时要运行的动作。
      required: true
      type: action
{% endconfiguration %}

### YAML 示例

```yaml
# Example configuration.yaml entry
template:
  - button:
      - name: Fast Forward
        press:
          action: remote.send_command
          target:
            entity_id: remote.living_room
          data:
            command: fast_forward
```

## 空调（Climate）

模板空调平台允许您创建空调实体，使用模板定义状态，并使用脚本定义每个动作。

空调实体可以在前端的辅助元素（Helpers）部分创建，也可以通过 YAML 创建。

### UI 中的选项

{% configuration_basic %}
Name:
  description: 空调的名称。
  required: true
Current temperature:
  description: 空调当前温度的模板。
  required: false
Current action:
  description: 空调当前 HVAC 动作的模板。仅识别 `cooling`、`defrosting`、`drying`、`fan`、`heating`、`idle`、`off` 和 `preheating`。
  required: false
HVAC mode:
  description: 空调状态的模板。仅识别 `auto`、`cool`、`dry`、`fan_only`、`heat`、`heat_cool` 和 `off`。
  required: false
HVAC modes:
  description: 空调可用 HVAC 模式的模板。该模板需要一个 HVAC 模式列表。列表中仅识别 `auto`、`cool`、`dry`、`fan_only`、`heat`、`heat_cool` 和 `off`。
  required: true
Actions on set HVAC mode:
  description: 请求更改空调 HVAC 模式时运行的一个或多个动作。
  required: true
Actions on set temperature:
  description: 请求更改空调目标温度时运行的一个或多个动作。
  required: false
Target temperature:
  description: 空调目标温度的模板。
  required: false
Temperature unit:
  description: 目标温度模板输出所使用的单位。可选 **°C**、**°F** 或 **K**。
  required: false
Device:
  description: 要将此辅助元素附加到的现有设备。
  required: false
Availability:
  description: 获取实体可用状态的模板。您可以在**附加选项**下找到此选项。
  required: false
Min target temperature:
  description: 可设置的最高目标温度。您可以在**附加选项**下找到此选项。
  required: false
Max target temperature:
  description: 可设置的最低目标温度。您可以在**附加选项**下找到此选项。
  required: false
{% endconfiguration_basic %}

### YAML 中的选项

{% configuration climate %}
climate:
  description: 空调实体列表
  required: true
  type: list
  keys:
    attributes:
      description: >
        定义实体属性的模板。属性映射中不允许使用以下属性：`current_humidity`、`current_temperature`、`fan_mode`、`fan_modes`、`humidity`、`hvac_action`、`hvac_modes`、`max_humidity`、`max_temp`、`min_humidity`、`min_temp`、`preset_mode`、`preset_modes`、`swing_horizontal_mode`、`swing_horizontal_modes`、`swing_mode`、`swing_modes`、`target_humidity_step`、`target_temp_high`、`target_temp_low`、`target_temp_step` 和 `temperature`。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及其对应的模板。
          required: true
          type: template
    current_humidity:
      description: 定义获取空调当前湿度的模板。
      required: false
      type: template
    current_temperature:
      description: 定义获取空调当前温度的模板。
      required: false
      type: template
    fan_mode:
      description: 定义获取空调风扇模式的模板。必须渲染为 `fan_modes` 中的值。如果指定了 `fan_mode`，则还必须指定 `fan_modes` 和 `set_fan_mode`。
      required: false
      type: template
      default: optimistic
    fan_modes:
      description: 定义获取支持的风扇模式列表的模板。必须渲染为一个列表。如果指定了 `fan_modes`，则还必须指定 `set_fan_mode`。
      required: inclusive
      type: template
    hvac_action:
      description: 定义获取空调 HVAC 动作的模板。仅识别 `cooling`、`defrosting`、`drying`、`fan`、`heating`、`idle`、`off` 和 `preheating`。
      required: false
      type: template
    hvac_mode:
      description: 定义获取空调 HVAC 模式的模板。列表中仅识别 `auto`、`cool`、`dry`、`fan_only`、`heat`、`heat_cool` 和 `off`。结果必须是 `hvac_modes` 中的一个选项。
      required: false
      type: template
      default: optimistic
    hvac_modes:
      description: 定义获取支持的 HVAC 模式列表的模板。该模板需要一个 HVAC 模式列表。列表中仅识别 `auto`、`cool`、`dry`、`fan_only`、`heat`、`heat_cool` 和 `off`。
      required: true
      type: template
    max_humidity:
      description: 空调的最大湿度。
      required: false
      type: integer
    max_temperature:
      description: 空调的最高温度。单位由 `temperature_unit` 定义。
      required: false
      type: float
    min_humidity:
      description: 空调的最小湿度。
      required: false
      type: integer
    min_temperature:
      description: 空调的最低温度。单位由 `temperature_unit` 定义。
      required: false
      type: float
    precision:
      description: 空调的温度精度。仅识别 `0.5`、`0.1` 和 `1`。
      required: false
      type: float
    optimistic:
      description: 定义空调实体是否以乐观模式工作的标志。启用后，当通过 UI 或动作更改实体状态时，实体会立即更新，而无需等待其模板更新。禁用时，实体仅在其模板返回新值时更新。如果您未设置 `optimistic` 且未定义 `hvac_mode` 模板，则空调实体将以乐观模式工作。
      required: false
      type: boolean
      default: "`true` without an `hvac_mode` template, otherwise `false`"
    preset_mode:
      description: 定义获取空调预设模式的模板。必须渲染为 `preset_modes` 中的值。如果指定了 `preset_mode`，则还必须指定 `preset_modes` 和 `set_preset_mode`。
      required: false
      type: template
      default: optimistic
    preset_modes:
      description: 定义获取支持的预设模式列表的模板。必须渲染为一个列表。如果指定了 `preset_modes`，则还必须指定 `set_preset_mode`。
      required: inclusive
      type: template
    set_fan_mode:
      description: 定义设置风扇模式的一个或多个动作。接收变量 `fan_mode`。如果指定了 `set_fan_mode`，则还必须指定 `fan_modes`。
      required: inclusive
      type: action
    set_humidity:
      description: 定义设置目标湿度的一个或多个动作。接收变量 `humidity`。如果指定了 `target_humidity_step`，则 `humidity` 将四舍五入到最接近的 `target_humidity_step`。
      required: false
      type: action
    set_hvac_mode:
      description: 定义设置 HVAC 模式的一个或多个动作。接收变量 `hvac_mode`。
      required: true
      type: action
    set_preset_mode:
      description: 定义设置预设模式的一个或多个动作。接收变量 `preset_mode`。如果指定了 `set_preset_mode`，则还必须指定 `preset_modes`。
      required: inclusive
      type: action
    set_swing_horizontal_mode:
      description: 定义设置水平摆动模式的一个或多个动作。接收变量 `swing_horizontal_mode`。如果指定了 `set_swing_horizontal_mode`，则还必须指定 `swing_horizontal_modes`。
      required: inclusive
      type: action
    set_swing_mode:
      description: 定义设置摆动模式的一个或多个动作。接收变量 `swing_mode`。如果指定了 `set_swing_mode`，则还必须指定 `swing_modes`。
      required: inclusive
      type: action
    set_temperature:
      description: 定义设置目标温度的一个或多个动作。启用时接收变量 `hvac_mode`、`temperature`、`target_temp_high` 和 `target_temp_low`。如果接收到 `hvac_mode`，则先运行 `set_hvac_mode` 动作。如果指定了 `target_temperature_step`，则 `temperature`、`target_temp_high` 和 `target_temp_low` 将四舍五入到最接近的 `target_temperature_step`。
      required: false
      type: action
    swing_horizontal_mode:
      description: 定义获取空调水平摆动模式的模板。必须渲染为 `swing_horizontal_modes` 中的值。如果指定了 `swing_horizontal_mode`，则还必须指定 `swing_horizontal_modes` 和 `set_swing_horizontal_mode`。
      required: false
      type: template
      default: optimistic
    swing_horizontal_modes:
      description: 定义获取支持的水平摆动模式列表的模板。必须渲染为一个列表。如果指定了 `swing_horizontal_modes`，则还必须指定 `set_swing_horizontal_mode`。
      required: inclusive
      type: template
    swing_mode:
      description: 定义获取空调摆动模式的模板。必须渲染为 `swing_modes` 中的值。如果指定了 `swing_mode`，则还必须指定 `swing_modes` 和 `set_swing_mode`。
      required: false
      type: template
      default: optimistic
    swing_modes:
      description: 定义获取支持的摆动模式列表的模板。必须渲染为一个列表。如果指定了 `swing_modes`，则还必须指定 `set_swing_mode`。
      required: inclusive
      type: template
    target_humidity:
      description: 定义获取空调目标湿度的模板。如果指定了 `target_humidity`，则还必须指定 `set_humidity`。
      required: false
      type: template
    target_humidity_step:
      description: 将 `target_humidity` 四舍五入到最接近的 `target_humidity_step`。必须是 `1` 或更大的整数。
      required: false
      type: integer
    target_temperature:
      description: 定义获取空调目标温度的模板。如果指定了 `target_temperature`，则还必须指定 `set_temperature`。
      required: false
      type: template
    target_temperature_high:
      description: 定义获取空调高目标温度的模板。如果指定了 `target_temperature_high`，则还必须指定 `target_temperature_low` 和 `set_temperature`。
      required: inclusive
      type: template
    target_temperature_low:
      description: 定义获取空调低目标温度的模板。如果指定了 `target_temperature_low`，则还必须指定 `target_temperature_high` 和 `set_temperature`。
      required: inclusive
      type: template
    target_temperature_step:
      description: 将 `target_temperature`、`target_temperature_high` 和 `target_temperature_low` 四舍五入到最接近的 `target_temperature_step`。必须是大于 `0.1` 的数字。
      required: false
      type: float
    temperature_unit:
      description: "`current_temperature`、`target_temperature`、`target_temperature_high` 和 `target_temperature_low` 输出的单位。有效选项为 `°C`、`°F` 和 `K`。"
      required: false
      type: string
{% endconfiguration %}

### YAML 示例
```yaml
# Example state-based configuration.yaml entry
template:
  - climate:
      - name: Living Room Thermostat
        hvac_action: >
          {% if is_state('switch.living_room_heat', 'on') %}
            heating
          {% else %}
            off
          {% endif %}
        hvac_mode: >
          {% if is_state('switch.living_room_heat', 'on') %}
            heat
          {% else %}
            off
          {% endif %}
        hvac_modes: "{{ ['off', 'heat'] }}"
        current_temperature: "{{ states('sensor.living_room_temperature') }}"
        set_hvac_mode:
          - action: "switch.turn_{{ 'on' if hvac_mode == 'heat' else 'off' }}"
            target:
              entity_id: switch.living_room_heat
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: switch.living_room_heat
      - id: temperature
        trigger: state
        entity_id: sensor.living_room_temperature
        not_to:
          - unknown
          - unavailable
    actions:
      - if: "{{ trigger.id == 'temperature' }}" 
        then:
          - if: "{{ trigger.to_state.state | float < 20 }}"
            then:
              - action: switch.turn_on
                target:
                  entity_id: switch.living_room_heat
            else:
              - action: switch.turn_off
                target:
                  entity_id: switch.living_room_heat
    climate:
      - name: Living Room Thermostat
        hvac_action: >
          {% if is_state('switch.living_room_heat', 'on') %}
            heating
          {% else %}
            off
          {% endif %}
        hvac_mode: >
          {% if is_state('switch.living_room_heat', 'on') %}
            heat
          {% else %}
            off
          {% endif %}
        hvac_modes: "{{ ['off', 'heat'] }}"
        current_temperature: "{{ states('sensor.living_room_temperature') }}"
        set_hvac_mode:
          - action: "switch.turn_{{ 'on' if hvac_mode == 'heat' else 'off' }}"
            target:
              entity_id: switch.living_room_heat
```

## 卷帘（Cover）

模板卷帘平台允许您创建卷帘，使用模板定义状态，并使用脚本定义每个动作。

### UI 中的选项

{% configuration_basic %}
Name:
  description: 卷帘的名称。
State:
  description: 获取卷帘状态的模板。仅识别 `open`、`opening`、`closing` 和 `closed`。
Actions on open:
  description: 打开卷帘时运行的动作。
Actions on close:
  description: 关闭卷帘时运行的动作。
Actions on stop:
  description: 卷帘停止时运行的动作。
Position:
  description: 获取卷帘位置的模板。
Actions on set position:
  description: 设置位置时运行的动作。
Device class:
  description: 用于选择卷帘状态措辞和图标的[设备类别（device class）](/home-assistant/integrations/cover/#device-class)。
Device:
  description: 要将此辅助元素（helper）附加到的现有设备。
Availability:
  description: 获取实体可用状态的模板。您可以在**附加选项**下找到此选项。
{% endconfiguration_basic %}

### YAML 中的选项

{% configuration cover %}
cover:
  description: 卷帘列表
  required: true
  type: list
  keys:
    attributes:
      description: >
        定义实体属性的模板。以下属性不允许出现在 attributes 映射中：`is_closed`、`current_position`、`current_tilt_position`、`supported_speeds` 和 `device_class`。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及对应的模板。
          required: true
          type: template
    close_cover:
      description: 定义关闭卷帘的动作。
      required: inclusive
      type: action
    closed_tilt_positions:
      description: 定义叶片处于关闭状态的倾斜位置的模板。该模板必须返回包含 `0`、`100` 或两者的列表，例如 `"{{ [0, 100] }}"`。如果指定了 `closed_tilt_positions`，则还必须指定 `set_cover_tilt_position`。详情请参阅[卷帘倾斜位置](#cover-tilt-positions)。
      required: false
      type: template
      default: "[0]"
    device_class:
      description: 设置[设备类别（device class）](/home-assistant/integrations/cover/#device-class)，更改 UI 中显示的设备状态和图标。
      required: false
      type: string
    open_cover:
      description: 定义打开卷帘的动作。如果指定了 `open_cover`，则还必须指定 `close_cover`。`open_cover` 和 `set_cover_position` 中至少必须指定一个。
      required: inclusive
      type: action
    open_tilt_position:
      description: 定义叶片处于打开状态的倾斜位置的模板。合法值为 `0` 到 `100` 之间的数字。如果指定了 `open_tilt_position`，则还必须指定 `set_cover_tilt_position`。详情请参阅[卷帘倾斜位置](#cover-tilt-positions)。
      required: false
      type: template
      default: 100
    optimistic:
      description: 强制卷帘位置使用[乐观模式（optimistic mode）](#cover-optimistic-mode)。
      required: false
      type: boolean
      default: false
    position:
      description: 定义获取卷帘位置的模板。合法值为 `0`（关闭）到 `100`（打开）之间的数字。如果模板产生 `None` 值，则当前位置将被设置为 `unknown`。
      required: false
      type: template
    set_cover_position:
      description: 定义设置卷帘位置（`0` 到 `100` 之间）的动作。变量 `position` 包含实体设置的位置。如果指定了 `supported_speeds`，且请求的速度在 `supported_speeds` 中，则变量 `speed` 包含请求的速度。
      required: false
      type: action
    set_cover_tilt_position:
      description: 定义设置卷帘倾斜度（`0` 到 `100` 之间）的动作。变量 `tilt` 包含实体设置的倾斜位置。
      required: false
      type: action
    state:
      description: 定义获取卷帘状态的模板。模板的有效输出值为 `open`、`opening`、`closing` 和 `closed`，它们直接映射到相应的状态。此外，`1`、`true`、`yes`、`on` 和 `enable` 可作为 `open` 的同义词，`0`、`false`、`no`、`off` 和 `disable` 可作为 `closed` 的同义词。如果同时指定了 [`state` 和 `position` 模板](#combining-state-and-position-templates)，则只有 `opening` 和 `closing` 来自 `state` 模板。如果模板产生 `None` 值，则状态将被设置为 `unknown`。
      required: false
      type: template
    stop_cover:
      description: 定义停止卷帘的动作。
      required: false
      type: action
    supported_speeds:
      description: 卷帘支持的速度列表，例如 `normal` 和 `fast`。如果指定了此项，`open_cover`、`close_cover` 和 `set_cover_position` 动作将在变量 `speed` 中接收请求的速度。如果未请求速度或请求的速度不在 `supported_speeds` 中，则该变量为 `none`。
      required: false
      type: [string, list]
    tilt:
      description: 定义获取卷帘倾斜状态的模板。合法值为 `0` 到 `100` 之间的数字。默认情况下，`0` 为关闭，`100` 为打开。要更改此设置，请使用 `open_tilt_position` 和 `closed_tilt_positions`。如果模板产生 `None` 值，则当前倾斜状态将被设置为 `unknown`。如果指定了 `tilt`，则还必须指定 `set_cover_tilt_position`。
      required: false
      type: template
    tilt_end_angle:
      description: 定义倾斜位置为 `100` 时叶片角度的模板。合法值为 `-90` 到 `90` 度之间的数字。如果指定了 `tilt_end_angle`，则还必须指定 `tilt_start_angle` 和 `set_cover_tilt_position`。
      required: false
      type: template
    tilt_optimistic:
      description: 强制卷帘倾斜位置使用[乐观模式（optimistic mode）](#cover-optimistic-mode)。
      required: false
      type: boolean
      default: false
    tilt_start_angle:
      description: 定义倾斜位置为 `0` 时叶片角度的模板。合法值为 `-90` 到 `90` 度之间的数字。在 `0` 度时，叶片透过的光线最多。在 `-90` 和 `90` 度时，叶片平放。如果指定了 `tilt_start_angle`，则还必须指定 `tilt_end_angle` 和 `set_cover_tilt_position`。
      required: false
      type: template

{% endconfiguration %}

### YAML 示例

```yaml
# Example state-based configuration.yaml entry
template:
  - cover:
      - name: Garage Door
        state: "{{ states('sensor.garage_door') | float > 0 }}"
        device_class: garage
        open_cover:
          action: script.open_garage_door
        close_cover:
          action: script.close_garage_door
        stop_cover:
          action: script.stop_garage_door
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: sensor.garage_door
    cover:
      - name: Garage Door
        state: "{{ trigger.to_state.state | float(0) > 0 }}"
        device_class: garage
        open_cover:
          action: script.open_garage_door
        close_cover:
          action: script.close_garage_door
        stop_cover:
          action: script.stop_garage_door
```

```yaml
# Example configuration.yaml entry for a cover with two speeds
template:
  - cover:
      - name: "Living room shutter"
        state: "{{ states('cover.living_room_shutter_motor') }}"
        supported_speeds:
          - "normal"
          - "fast"
        open_cover:
          - action: script.open_living_room_shutter
            data:
              # Falls back to normal if no speed was requested
              speed: "{{ speed or 'normal' }}"
        close_cover:
          - action: script.close_living_room_shutter
            data:
              speed: "{{ speed or 'normal' }}"
        stop_cover:
          - action: cover.stop_cover
            target:
              entity_id: cover.living_room_shutter_motor
```

### 卷帘乐观模式

在乐观模式下，卷帘位置状态在内部维护。如果既未指定 `state` 也未指定 `position`，则会自动启用此模式。请注意，如果没有某种反馈机制，此模式不太可能非常可靠，因为否则无法知道卷帘是否正常移动。可以使用 `optimistic` 属性强制卷帘进入乐观模式。`tilt_position` 也有一个等效模式，当未指定 `tilt` 或使用 `tilt_optimistic` 属性时启用。

### 卷帘倾斜位置

默认情况下，模板卷帘的叶片在倾斜位置 `0` 时关闭，在 `100` 时打开。有些卷帘的工作方式不同。例如，许多百叶窗的叶片在中间打开，在两端关闭。要描述这种情况，请使用 `open_tilt_position` 和 `closed_tilt_positions` 选项。如果您知道叶片的角度，请改用 `tilt_start_angle` 和 `tilt_end_angle`。更多背景信息，请参阅[倾斜位置](/home-assistant/integrations/cover/#tilt-positions)。

这些选项会改变卷帘处理倾斜动作的方式：

- [打开卷帘倾斜](/home-assistant/actions/cover.open_cover_tilt/)将叶片移动到打开的倾斜位置。
- [关闭卷帘倾斜](/home-assistant/actions/cover.close_cover_tilt/)将叶片移动到关闭的倾斜位置。如果叶片在两端都关闭，卷帘会在与打开位置同一侧的末端关闭它们，与当前倾斜位置同侧。这样，叶片就不会经过打开位置转动。如果当前倾斜位置未知，叶片将在 `0` 处关闭。
- [切换卷帘倾斜](/home-assistant/actions/cover.toggle_cover_tilt/)和场景也使用这些位置。

如果这些值不能相互匹配，例如打开位置同时被列为关闭位置，Home Assistant 会记录错误并使用默认的倾斜位置。

由于这些选项是模板，包装另一个卷帘的模板卷帘可以传递该卷帘的倾斜位置：

```yaml
template:
  - cover:
      - name: "Living room blind"
        state: "{{ states('cover.blind_motor') }}"
        tilt: >
          {{ state_attr('cover.blind_motor', 'current_tilt_position') }}
        open_tilt_position: >
          {{ state_attr('cover.blind_motor', 'open_tilt_position') }}
        closed_tilt_positions: >
          {{ state_attr('cover.blind_motor', 'closed_tilt_positions') }}
        open_cover:
          - action: cover.open_cover
            target:
              entity_id: cover.blind_motor
        close_cover:
          - action: cover.close_cover
            target:
              entity_id: cover.blind_motor
        set_cover_tilt_position:
          - action: cover.set_cover_tilt_position
            target:
              entity_id: cover.blind_motor
            data:
              tilt_position: "{{ tilt }}"
```

### 组合 `state` 和 `position` 模板

如果同时指定了 `state` 和 `position`，则只有 `opening` 和 `closing` 状态直接来自 `state`。而 `open` 和 `closed` 状态则从卷帘位置派生。

| `state` 输出       | 结果                        |
| ------------------ | --------------------------- |
| open               | 由 `position` 定义的状态    |
| closed             | 由 `position` 定义的状态    |
| true               | 由 `position` 定义的状态    |
| false              | 由 `position` 定义的状态    |
| opening            | 状态设置为 `opening`        |
| closing            | 状态设置为 `closing`        |
| <任何其他输出>     | 状态或位置不变              |

### 基于状态的卷帘 - 车库门

此示例将带有可控开关和位置传感器的车库门转换为卷帘。条件检查是可选的，但如果您使用同一个开关来打开和关闭车库，则建议使用。

```yaml
template:
  - cover:
      - name: Garage Door
        device_class: garage
        position: "{{ states('sensor.garage_door') }}"
        open_cover:
          - condition: state
            entity_id: sensor.garage_door
            state: "off"
          - action: switch.turn_on
            target:
              entity_id: switch.garage_door
        close_cover:
          - condition: state
            entity_id: sensor.garage_door
            state: "on"
          - action: switch.turn_off
            target:
              entity_id: switch.garage_door
        stop_cover:
          action: switch.turn_on
          target:
            entity_id: switch.garage_door
        icon: >-
          {% if states('sensor.garage_door') | float > 0 %}
            mdi:garage-open
          {% else %}
            mdi:garage
          {% endif %}
```

### 基于状态的卷帘 - 带瞬时开关的乐观车库门

此示例将带有瞬时开关的车库门转换为卷帘。

```yaml
template:
  - cover:
      - name: Garage Door
        device_class: garage
        open_cover:
          - action: switch.turn_on
            target:
              entity_id: switch.garage_door
        close_cover:
          - action: switch.turn_on
            target:
              entity_id: switch.garage_door
        stop_cover:
          - action: switch.turn_on
            target:
              entity_id: switch.garage_door
```

## 设备追踪器（Device tracker）

模板设备追踪器平台允许您创建设备追踪器实体，使用 `latitude` 和 `longitude` 的模板，或 `in_zones` 中地理列表的模板来定义状态。设备追踪器的状态由位置（`latitude` 和 `longitude`）或地理列表决定。当位置在家庭（Home）地理列表内时，状态将为 `home`。当位置在任何其他地理列表内时，状态将为该地理列表的名称。当位置不在任何地理列表内时，状态将为 `not_home`。

### UI 中的选项

{% configuration_basic %}
Name:
  description: 设备追踪器的名称。
Zones:
  description: 返回设备追踪器当前所在地理列表的模板。
Latitude:
  description: 获取设备追踪器纬度的模板。
Longitude:
  description: 获取设备追踪器经度的模板。
Device:
  description: 要将此辅助元素（helper）附加到的现有设备。
Availability:
  description: 获取实体可用状态的模板。您可以在**附加选项**下找到此选项。
Location accuracy:
  description: 获取设备追踪器位置精度的模板，误差范围以米表示。您可以在**附加选项**下找到此选项。
{% endconfiguration_basic %}

### YAML 中的选项

{% configuration device_tracker %}
device_tracker:
  description: 设备追踪器列表
  required: true
  type: list
  keys:
    attributes:
      description: >
        定义实体属性的模板。以下属性不允许出现在 attributes 映射中：`tracking_type`、`source_type`、`in_zones`、`latitude`、`longitude` 和 `gps_accuracy`。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及对应的模板。
          required: true
          type: template
    in_zones:
      description: 定义设备追踪器地理列表的模板。该列表必须包含 `zone` 实体 ID。地理列表的优先级低于 `latitude` 和 `longitude`。如果省略 `in_zones` 模板，则必须提供 `latitude` 和 `longitude`。
      required: false
      type: template
    latitude:
      description: 定义设备追踪器纬度的模板。合法值为 `-90` 到 `90` 之间的数字。如果模板产生 `None` 值，则状态将被设置为 `unknown`。如果省略 `latitude` 和 `longitude`，则必须提供 `in_zones`。
      required: false
      type: template
    location_accuracy:
      description: 定义设备追踪器位置精度（以米为单位）的模板。
      required: false
      type: template
    longitude:
      description: 定义设备追踪器经度的模板。合法值为 `-180` 到 `180` 之间的数字。如果模板产生 `None` 值，则状态将被设置为 `unknown`。如果省略 `latitude` 和 `longitude`，则必须提供 `in_zones`。
      required: false
      type: template

{% endconfiguration %}

### YAML 示例

```yaml
# Example state-based configuration.yaml entry
template:
  - device_tracker:
      - name: Car Location
        latitude: "{{ states('sensor.latitude') }}"
        longitude: "{{ states('sensor.longitude') }}"
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
    - trigger: webhook
      webhook_id: my_car_location
    device_tracker:
      - name: Car Location
        latitude: "{{ trigger.json.latitude }}"
        longitude: "{{ trigger.json.longitude }}"
        location_accuracy: "{{ trigger.json.resolution }}"
```

### 基于状态的设备追踪器 - 来自路由器二进制传感器的在场状态

此示例使用 `in_zones` 从另一个实体（例如路由器二进制传感器）设置在场状态。

```yaml
# Example configuration.yaml entry
template:
  - device_tracker:
      - name: Phone on Wi-Fi
        unique_id: phone_on_wifi
        in_zones: >-
          {{ ['zone.home'] if is_state('binary_sensor.phone_home', 'on')
             else [] }}
```

`in_zones` 模板必须返回地理列表实体 ID 的列表，而不是 `home` 或 `not_home`。空列表会使状态为 `not_home`。这也是摆脱基于非 GPS 的在场检测的 `device_tracker.see` 动作的一种方法。

## 事件（Event）

模板事件平台允许您创建事件，使用模板定义状态。

### UI 中的选项

{% configuration_basic %}
Name:
  description: 事件的名称。
Last fired event type:
  description: 获取最近触发的事件类型的模板。
Event types:
  description: 获取可用事件类型列表的模板。
Device class:
  description: 用于选择事件措辞和图标的[设备类别（device class）](/home-assistant/integrations/event/#device-class)。可选 **Button**、**Doorbell** 或 **Motion**。只能在创建辅助元素时设置。
Device:
  description: 要将此辅助元素（helper）附加到的现有设备。
Availability:
  description: 获取实体可用状态的模板。您可以在**附加选项**下找到此选项。
{% endconfiguration_basic %}

### YAML 中的选项
{% configuration event %}
event:
  description: 事件列表
  required: true
  type: list
  keys:
    attributes:
      description: 定义实体属性（attribute）的模板。属性映射中不允许使用 `device_class`、`event_type` 和 `event_types` 属性。请改用同名的选项。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及其对应的模板。
          required: true
          type: template
    device_class:
      description: 设置[设备类别](/home-assistant/integrations/event/#device-class)，改变在用户界面中显示的设备状态和图标。
      required: false
      type: string
    event_type:
      description: 事件最近一次触发的事件类型模板。
      required: true
      type: template
    event_types:
      description: 事件可用事件类型的模板。
      required: true
      type: template

{% endconfiguration %}

### YAML 示例

```yaml
# Example state-based configuration.yaml entry
template:
  - event:
      - name: Scene Controller
        device_class: button
        event_type: "{{ states('input_select.scene_controller_button_press') }}"
        event_types: "{{ ['single', 'double', 'hold'] }}"
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: event
        event_type: zwave_js_notification
        event_data:
          node_id: 14
    event:
      - name: Lock Operation
        event_type: "{{ trigger.event.data.event_label }}"
        event_types: "{{ ['Keypad lock operation', 'Keypad unlock operation'] }}"
```

## 风扇

模板风扇平台允许您使用模板创建风扇以定义状态，并使用脚本定义每个动作。

风扇实体可以在前端“辅助元素”部分创建，也可以通过 YAML 创建。

### 用户界面中的选项

{% configuration_basic %}
Name:
  description: 风扇的名称。
State:
  description: 一个模板，通过判断值为 true 或 false 来确定风扇的开或关状态。
Actions on turn on:
  description: 风扇打开时运行的动作。
Actions on turn off:
  description: 风扇关闭时运行的动作。
Percentage:
  description: 获取风扇当前速度百分比的模板。
Actions on set percentage:
  description: 请求设置速度百分比时运行的动作。
Speed count:
  description: 风扇支持的离散速度数量，用于确定提高/降低速度时百分比的步长。
Device:
  description: 要将此辅助元素附加到的现有设备。
Availability:
  description: 获取实体可用状态的模板。您可以在**附加选项**下找到此选项。
{% endconfiguration_basic %}

### YAML 中的选项

{% configuration fan %}
fan:
  description: 风扇列表
  required: true
  type: list
  keys:
    attributes:
      description: >
        定义实体属性（attribute）的模板。属性映射中不允许使用以下属性：`preset_mode`、`preset_modes`、`direction`、`oscillating`、`percentage` 和 `percentage_step`。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及其对应的模板。
          required: true
          type: template
    direction:
      description: "定义获取风扇方向的模板。有效值：`forward`、`reverse`。"
      required: false
      type: template
    optimistic:
      description: 定义风扇是否以乐观模式工作的标志。启用后，当通过用户界面或动作更改风扇状态时，风扇状态会立即更新，而无需等待 `state` 中定义的模板更新。禁用时，风扇仅在 `state` 模板返回新值时才更新。如果您未设置 `optimistic` 且未定义 `state` 模板，风扇将以乐观模式工作。
      required: false
      type: boolean
      default: "`true` without a `state` template, otherwise `false`"
    oscillating:
      description: "定义获取风扇摆动状态的模板。如果模板计算结果为 `1`、`true`、`yes`、`on` 或 `enable`，则风扇正在摆动。如果模板计算结果为 `0`、`false`、`no`、`off` 或 `disable`，则风扇未摆动。"
      required: false
      type: template
    percentage:
      description: 定义获取风扇速度百分比的模板。
      required: false
      type: template
    preset_mode:
      description: 定义获取风扇预设模式的模板。必须渲染为 `preset_modes` 中的值。如果指定了 `preset_mode`，则还必须指定 `preset_modes` 和 `set_preset_mode`。
      required: false
      type: template
    preset_modes:
      description: 风扇支持的预设模式列表。这是一个任意的字符串列表。如果指定了 `preset_modes`，则还必须指定 `set_preset_mode`。
      required: false
      type: [string, list]
    set_percentage:
      description: 定义当风扇收到速度百分比命令时运行的动作。
      required: false
      type: action
    set_preset_mode:
      description: 定义当风扇收到预设命令时运行的动作。接收变量 `preset_mode`。如果指定了 `set_preset_mode`，则还必须指定 `preset_modes`。
      required: false
      type: action
    set_oscillating:
      description: 定义当风扇收到摆动状态命令时运行的动作。
      required: false
      type: action
    set_direction:
      description: 定义当风扇收到方向命令时运行的动作。
      required: false
      type: action
    speed_count:
      description: 风扇支持的速度数量。用于计算 `fan.increase_speed` 和 `fan.decrease_speed` 动作的百分比步长。
      required: false
      type: integer
      default: 100
    state:
      description: "定义获取风扇状态的模板。如果模板计算结果为 `1`、`true`、`yes`、`on` 或 `enable`，则风扇为 `on`。如果模板计算结果为 `0`、`false`、`no`、`off` 或 `disable`，则风扇为 `off`。如果模板计算结果为 `None`，则风扇为 `unknown`。如果未定义，且未设置 `optimistic`，风扇将以乐观模式工作。"
      required: false
      type: template
    turn_on:
      description: 定义风扇打开时运行的动作。
      required: true
      type: action
    turn_off:
      description: 定义风扇关闭时运行的动作。
      required: true
      type: action

{% endconfiguration %}

### YAML 示例

```yaml
# Example state-based configuration.yaml entry
template:
  - fan:
      - name: "Bedroom fan"
        state: "{{ states('input_boolean.state') }}"
        percentage: "{{ states('input_number.percentage') }}"
        preset_mode: "{{ states('input_select.preset_mode') }}"
        oscillating: "{{ states('input_select.osc') }}"
        direction: "{{ states('input_select.direction') }}"
        turn_on:
          action: script.fan_on
        turn_off:
          action: script.fan_off
        set_percentage:
          action: script.fans_set_speed
          data:
            percentage: "{{ percentage }}"
        set_preset_mode:
          action: script.fans_set_preset_mode
          data:
            preset_mode: "{{ preset_mode }}"
        set_oscillating:
          action: script.fan_oscillating
          data:
            oscillating: "{{ oscillating }}"
        set_direction:
          action: script.fan_direction
          data:
            direction: "{{ direction }}"
        speed_count: 6
        preset_modes:
          - 'auto'
          - 'smart'
          - 'whoosh'
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id:
          - input_boolean.state
          - input_number.percentage
          - input_select.preset_mode
          - input_select.osc
          - input_select.direction
    fan:
      - name: "Bedroom fan"
        state: "{{ states('input_boolean.state') }}"
        percentage: "{{ states('input_number.percentage') }}"
        preset_mode: "{{ states('input_select.preset_mode') }}"
        oscillating: "{{ states('input_select.osc') }}"
        direction: "{{ states('input_select.direction') }}"
        turn_on:
          action: script.fan_on
        turn_off:
          action: script.fan_off
        set_percentage:
          action: script.fans_set_speed
          data:
            percentage: "{{ percentage }}"
        set_preset_mode:
          action: script.fans_set_preset_mode
          data:
            preset_mode: "{{ preset_mode }}"
        set_oscillating:
          action: script.fan_oscillating
          data:
            oscillating: "{{ oscillating }}"
        set_direction:
          action: script.fan_direction
          data:
            direction: "{{ direction }}"
        speed_count: 6
        preset_modes:
          - 'auto'
          - 'smart'
          - 'whoosh'
```

### 将速度转换为百分比

将具有 3 个速度的旧风扇实体模型的风扇进行转换时，可以使用以下百分比：

0 - `off`
33 - `low`
66 - `medium`
100 - `high`

### 基于状态的风扇 - 辅助元素风扇

此示例使用 input_boolean 和 input_number 来模拟风扇，示例展示了 `set_percentage` 的多个动作。

```yaml
template:
  - fan:
      - name: "Helper Fan"
        state: "{{ states('input_boolean.state') }}"
        turn_on:
          - action: input_boolean.turn_on
            target:
              entity_id: input_boolean.state
        turn_off:
          - action: input_boolean.turn_off
            target:
              entity_id: input_boolean.state
        speed_count: 6
        percentage: >
          {{ states('input_number.percentage') if is_state('input_boolean.state', 'on') else 0 }}
        set_percentage:
          - action: input_boolean.turn_{{ 'on' if percentage > 0 else 'off' }}
            target:
              entity_id: input_boolean.state
          - action: input_number.set_value
            target:
              entity_id: input_number.percentage
            data:
              value: "{{ percentage }}"
```

### 基于状态的风扇 - 带预设模式的风扇

此示例使用一个仅有百分比的现有风扇。它将百分比值扩展为可用的预设模式，而无需辅助元素实体。

```yaml
template:
  - fan:
      - name: "Preset Mode Fan Example"
        state: "{{ states('fan.percentage_fan') }}"
        turn_on:
          - action: fan.turn_on
            target:
              entity_id: fan.percentage_fan
        turn_off:
          - action: fan.turn_off
            target:
              entity_id: fan.percentage_fan
        percentage: >
          {{ state_attr('fan.percentage_fan', 'percentage') }}
        speed_count: 3
        set_percentage:
          - action: fan.set_percentage
            target:
              entity_id: fan.percentage_fan
            data:
              percentage: "{{ percentage }}"
        preset_modes:
          - "off"
          - "low"
          - "medium"
          - "high"
        preset_mode: >
          {% if is_state('fan.percentage_fan', 'on') %}
            {% if state_attr('fan.percentage_fan', 'percentage') == 100  %}
              high
            {% elif state_attr('fan.percentage_fan', 'percentage') == 66 %}
              medium
            {% else %}
              low
            {% endif %}
          {% else %}
            off
          {% endif %}
        set_preset_mode:
          - action: fan.set_percentage
            target:
              entity_id: fan.percentage_fan
            data:
              percentage: >-
                {% if preset_mode == 'high' %}
                  100
                {% elif preset_mode == 'medium' %}
                  66
                {% elif preset_mode == 'low' %}
                  33
                {% else %}
                  0
                {% endif %}
```

## 图像

模板图像平台允许您使用模板创建图像实体以定义图像 URL。

图像实体可以在前端“辅助元素”部分创建，也可以通过 YAML 创建。

### 用户界面中的选项

{% configuration_basic %}
Name:
  description: 图像实体的名称。
URL:
  description: 获取图像提供来源 URL 的模板。
Verify SSL certificate:
  description: 是否验证该 URL 的 SSL 证书。
Device:
  description: 要将此辅助元素附加到的现有设备。
Availability:
  description: 获取实体可用状态的模板。您可以在**附加选项**下找到此选项。
{% endconfiguration_basic %}

### YAML 中的选项

{% configuration image %}
image:
  description: 图像列表
  required: true
  type: list
  keys:
    attributes:
      description: 定义实体属性（attribute）的模板。属性映射中不允许使用 `access_token` 属性。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及其对应的模板。
          required: true
          type: template
    url:
      description: 提供图像的 URL。
      required: true
      type: template
    verify_ssl:
      description: 启用或禁用 SSL 证书验证。设置为 false 以使用仅支持 http 的 URL，或者您拥有自签名的 SSL 证书且尚未安装 CA 证书以启用验证。
      required: false
      type: boolean
      default: true
{% endconfiguration %}

### YAML 示例

```yaml
# Example state-based configuration.yaml entry
template:
  - image:
      - name: "My Image"
        url: "http://example.com/image.jpg"
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id:
          - input_boolean.state
    image:
      - name: "My Image"
        url: >
          {% if is_state('input_boolean.state', 'on') %}
            http://example.com/image_on.jpg
          {% else %}
            http://example.com/image_off.jpg
          {% endif %}
```

### 使用本地托管的图像

您还可以使用托管在 `www` 文件夹中的本地图像（参见[托管文件](/home-assistant/integrations/http/#hosting-files)）。`url` 值必须是完整的 URL（需要以 `http://` 或 `https://` 开头），因此不支持单独使用 `/local/...`。例如，如果您的图像存储在 `/config/www/test.png`，请将 `url` 设置为 `http://homeassistant.local:8123/local/test.png` 或 `http://192.168.1.10:8123/local/test.png`，具体取决于 Home Assistant 的配置方式和本地 IP 地址。

## 灯

模板灯平台允许您使用模板创建灯以定义状态，并使用脚本定义每个动作。

灯实体可以在前端“辅助元素”部分创建，也可以通过 YAML 创建。

### 用户界面中的选项

{% configuration_basic %}
Name:
  description: 灯的名称。
State:
  description: 定义如何确定灯当前是开还是关的模板。
Actions on turn on:
  description: 灯打开时运行的动作。
Actions on turn off:
  description: 灯关闭时运行的动作。
Brightness level:
  description: 灯亮度的模板。需要**设置亮度的动作**。
Actions on set level:
  description: 请求更改亮度时运行的动作。
HS color:
  description: 获取灯颜色（色调和饱和度）的模板。需要**设置 HS 颜色的动作**。
Actions on set HS color:
  description: 请求更改灯颜色时运行的动作。
Color temperature:
  description: 获取灯色温（开尔文）的模板。需要**设置色温的动作**。
Actions on set color temperature:
  description: 请求更改色温时运行的动作。
Device:
  description: 要将此辅助元素附加到的现有设备。
Availability:
  description: 获取实体可用状态的模板。您可以在**附加选项**下找到此选项。
{% endconfiguration_basic %}

### YAML 中的选项

{% configuration light %}
light:
  description: 您的灯列表。
  required: true
  type: list
  keys:
    attributes:
      description: >
        定义实体属性（attribute）的模板。属性映射中不允许使用以下属性：`min_color_temp_kelvin`、`max_color_temp_kelvin`、`effect_list`、`effect`、`supported_color_modes`、`color_mode`、`brightness`、`color_temp_kelvin`、`hs_color`、`rgb_color`、`xy_color`、`rgbw_color` 和 `rgbww_color`。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及其对应的模板。
          required: true
          type: template
    effect:
      description: 定义获取灯效果的模板。
      required: inclusive
      type: template
      default: optimistic
    effect_list:
      description: 定义获取支持效果列表的模板。必须渲染为列表。
      required: inclusive
      type: template
      default: optimistic
    hs:
      description: 定义获取灯 HS 颜色的模板。必须渲染为元组（色调、饱和度）。如果指定了 `hs`，则还必须指定 `set_hs`。
      required: false
      type: template
      default: optimistic
    level:
      description: 定义获取灯亮度的模板。如果指定了 `level`，则还必须指定 `set_level`。
      required: false
      type: template
      default: optimistic
    min_kelvin:
      description: 定义获取灯支持的最低（最暖）色温（开尔文）的模板。必须渲染为至少为 `1` 的数字。如果模板未渲染出有效数字，灯将使用 2000 K 到 6535 K 的默认范围。如果 `min_kelvin` 高于 `max_kelvin`，灯也将使用默认范围。
      required: false
      type: template
      default: 2000
    max_kelvin:
      description: 定义获取灯支持的最高（最冷）色温（开尔文）的模板。必须渲染为至少为 `1` 的数字。如果模板未渲染出有效数字，灯将使用 2000 K 到 6535 K 的默认范围。
      required: false
      type: template
      default: 6535
    optimistic:
      description: 定义灯是否以乐观模式工作的标志。启用后，当通过用户界面或动作更改灯状态时，灯状态会立即更新，而无需等待 `state` 中定义的模板更新。禁用时，灯仅在 `state` 模板返回新值时才更新。如果您未设置 `optimistic` 且未定义 `state` 模板，灯将以乐观模式工作。
      required: false
      type: boolean
      default: "`true` without a `state` template, otherwise `false`"
    rgb:
      description: 定义获取灯 RGB 颜色的模板。必须渲染为元组或列表（红、绿、蓝）。如果指定了 `rgb`，则还必须指定 `set_rgb`。
      required: false
      type: template
      default: optimistic
    rgbw:
      description: 定义获取灯 RGBW 颜色的模板。必须渲染为元组或列表（红、绿、蓝、白）。如果指定了 `rgbw`，则还必须指定 `set_rgbw`。
      required: false
      type: template
      default: optimistic
    rgbww:
      description: 定义获取灯 RGBWW 颜色的模板。必须渲染为元组或列表（红、绿、蓝、冷白、暖白）。如果指定了 `rgbww`，则还必须指定 `set_rgbww`。
      required: false
      type: template
      default: optimistic
    set_effect:
      description: 定义当灯收到效果命令时运行的一组动作（脚本）。仅当灯以某个 `effect` 打开时才会执行该脚本。`set_effect` 脚本接收变量 `effect`。它还可能接收变量 `brightness`、`brightness_pct` 和/或 `transition`。
      required: inclusive
      type: action
    set_level:
      description: "定义当灯被要求更改亮度时运行的一组动作（脚本）。此脚本仅在调用 `light.turn_on` 时带有亮度值（`brightness` 或 `brightness_pct`）且不带颜色、色温或效果参数时运行。运行时，它接收变量 `brightness`（0 到 255 之间的值）、`brightness_pct`（0 到 100 之间的值），如果调用中包含 `transition` 且 `supports_transition` 为 `true`，还会接收 `transition`。如果亮度与颜色、色温或效果组合使用，则会运行相应的颜色、色温或效果脚本，并将亮度值作为变量传递给它。"
      required: false
      type: action
    set_temperature:
      description: 定义当灯收到色温命令时运行的一组动作（脚本）。仅当灯以 `color_temp` 或 `color_temp_kelvin` 打开时才会执行该脚本。脚本接收变量 `color_temp` 和 `color_temp_kelvin`，还可能接收变量 `brightness`、`brightness_pct` 和/或 `transition`。
      required: false
      type: action
    set_hs:
      description: 定义当灯收到 HS 颜色命令时运行的一组动作（脚本）。仅当灯以 `hs_color` 打开时才会执行该脚本。脚本接收元组形式的变量 `hs`、`h` 和 `s`，还可能接收变量 `brightness`、`brightness_pct` 和/或 `transition`。
      required: false
      type: action
    set_rgb:
      description: 定义当灯收到 RGB 颜色命令时运行的一组动作（脚本）。仅当灯以 `rgb_color` 打开时才会执行该脚本。脚本接收元组形式的变量 `rgb`、`r`、`g` 和 `b`，还可能接收 `brightness`、`brightness_pct` 和/或 `transition`。
      required: false
      type: action
    set_rgbw:
      description: 定义当灯收到 RGBW 颜色命令时运行的一组动作（脚本）。仅当灯以 `rgbw_color` 打开时才会执行该脚本。脚本接收元组形式的变量 `rgbw` 和 `rgb`、`r`、`g`、`b` 和 `w`，还可能接收 `brightness`、`brightness_pct` 和/或 `transition`。
      required: false
      type: action
    set_rgbww:
      description: 定义当灯收到 RGBWW 颜色命令时运行的一组动作（脚本）。仅当灯以 `rgbww_color` 打开时才会执行该脚本。脚本接收元组形式的变量 `rgbww` 和 `rgb`、`r`、`g`、`b`、`cw` 和 `ww`，还可能接收 `brightness`、`brightness_pct` 和/或 `transition`。
      required: false
      type: action
    set_xy:
      description: 定义当灯收到 XY 颜色命令时运行的一组动作（脚本）。仅当灯以 `xy_color` 打开时才会执行该脚本。脚本接收元组形式的变量 `xy`、`x` 和 `y`，还可能接收 `brightness`、`brightness_pct` 和/或 `transition`。
      required: false
      type: action
    state:
      description: 定义设置灯状态的模板。如果未定义，灯将乐观地假定所有命令都成功。如果模板计算结果为 `1`、`true`、`yes`、`on` 或 `enable`，则灯为 `on`。如果模板计算结果为 `0`、`false`、`no`、`off` 或 `disable`，则灯为 `off`。如果模板计算结果为 `None`，则灯为 `unknown`。
      required: false
      type: template
      default: optimistic
    supports_transition:
      description: 定义获取灯是否支持过渡的模板。应返回布尔值（True/False）。如果此值为 `True`，则在 `turn on` 或 `turn off` 调用中的过渡参数将作为命名参数 `transition` 传递给其中一个脚本。
      required: false
      type: template
      default: false
    temperature_kelvin:
      description: 定义获取灯色温（开尔文）的模板。必须渲染为介于 `min_kelvin` 和 `max_kelvin` 之间的数字。该值会四舍五入为整数。如果指定了 `temperature_kelvin`，则还必须指定 `set_temperature`。
      required: false
      type: template
      default: optimistic
    turn_on:
      description: 定义灯打开时运行的动作。可能接收变量 `brightness`、`brightness_pct` 和 `transition`。
      required: true
      type: action
    turn_off:
      description: 定义灯关闭时运行的动作。可能接收变量 `transition`。
      required: true
      type: action
    xy:
      description: 定义获取灯 XY 颜色的模板。必须渲染为元组或列表（X、Y）。如果指定了 `xy`，则还必须指定 `set_xy`。
      required: false
      type: template
      default: optimistic

{% endconfiguration %}

### YAML 示例
```yaml
# Example state-based configuration.yaml entry
template:
  - light:
      - name: "Theater Lights"
        level: "{{ state_attr('sensor.theater_brightness', 'lux') | int }}"
        state: "{{ state_attr('sensor.theater_brightness', 'lux') | int > 0 }}"
        temperature_kelvin: "{{ states('input_number.temperature_input') | int }}"
        hs: "({{states('input_number.h_input') | int}}, {{states('input_number.s_input') | int}})"
        effect_list: "{{ state_attr('light.led_strip', 'effect_list') }}"
        effect: "{{ state_attr('light.led_strip', 'effect') }}"
        turn_on:
          action: script.theater_lights_on
        turn_off:
          action: script.theater_lights_off
        set_level:
          action: script.theater_lights_level
          data:
            brightness: "{{ brightness }}"
        set_temperature:
          action: input_number.set_value
          target:
            entity_id: input_number.temperature_input
          data:
            value: "{{ color_temp_kelvin }}"
        set_hs:
          - action: input_number.set_value
            data:
              value: "{{ h }}"
              entity_id: input_number.h_input
          - action: input_number.set_value
            data:
              value: "{{ s }}"
              entity_id: input_number.s_input
          - action: light.turn_on
            data:
              entity_id:
                - light.led_strip
              transition: "{{ transition | float }}"
              hs_color:
                - "{{ hs[0] }}"
                - "{{ hs[1] }}"
        set_effect:
          - action: light.turn_on
            data:
              entity_id:
                - light.led_strip
              effect: "{{ effect }}"
        supports_transition: "{{ true }}"
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id:
        - sensor.theater_brightness
        - input_number.temperature_input
        - input_number.h_input
        - input_number.s_input
        - light.led_strip
    light:
      - name: "Theater Lights"
        level: "{{ state_attr('sensor.theater_brightness', 'lux') | int }}"
        state: "{{ state_attr('sensor.theater_brightness', 'lux') | int > 0 }}"
        temperature_kelvin: "{{ states('input_number.temperature_input') | int }}"
        hs: "({{states('input_number.h_input') | int}}, {{states('input_number.s_input') | int}})"
        effect_list: "{{ state_attr('light.led_strip', 'effect_list') }}"
        effect: "{{ state_attr('light.led_strip', 'effect') }}"
        turn_on:
          action: script.theater_lights_on
        turn_off:
          action: script.theater_lights_off
        set_level:
          action: script.theater_lights_level
          data:
            brightness: "{{ brightness }}"
        set_temperature:
          action: input_number.set_value
          target:
            entity_id: input_number.temperature_input
          data:
            value: "{{ color_temp_kelvin }}"
        set_hs:
          - action: input_number.set_value
            data:
              value: "{{ h }}"
              entity_id: input_number.h_input
          - action: input_number.set_value
            data:
              value: "{{ s }}"
              entity_id: input_number.s_input
          - action: light.turn_on
            data:
              entity_id:
                - light.led_strip
              transition: "{{ transition | float }}"
              hs_color:
                - "{{ hs[0] }}"
                - "{{ hs[1] }}"
        set_effect:
          - action: light.turn_on
            data:
              entity_id:
                - light.led_strip
              effect: "{{ effect }}"
        supports_transition: "{{ true }}"
```

### 将 WLED 预设封装为灯光效果

此示例创建一个模板灯（template light），用于封装一个 RGBW WLED 设备，并将其保存的预设（存储在设备上的效果、颜色和亮度的预定义组合）作为可选效果直接在灯光实体中公开。如果您更希望在仪表盘上灯光卡片的效果列表中选择预设，而不必使用单独的选择实体，这将非常有用。

模板灯会镜像底层 WLED 灯光实体的状态、亮度和 RGBW 颜色。选择一个效果会将对应的预设名称发送到 WLED 预设选择实体。

```yaml
template:
  - light:
      - name: "WLED bedroom with presets"
        unique_id: wled_preset_light
        state: "{{ states('light.wled_bedroom') }}"
        level: "{{ state_attr('light.wled_bedroom', 'brightness') | default(0, true) | int }}"
        rgbw: "{{ state_attr('light.wled_bedroom', 'rgbw_color') }}"
        effect_list: "{{ state_attr('select.wled_bedroom_preset', 'options') }}"
        effect: "{{ states('select.wled_bedroom_preset') }}"
        availability: "{{ not is_state('light.wled_bedroom', 'unavailable') }}"
        turn_on:
          action: light.turn_on
          target:
            entity_id: light.wled_bedroom
        turn_off:
          action: light.turn_off
          target:
            entity_id: light.wled_bedroom
        set_level:
          action: light.turn_on
          target:
            entity_id: light.wled_bedroom
          data:
            brightness: "{{ brightness }}"
        set_rgbw:
          action: light.turn_on
          target:
            entity_id: light.wled_bedroom
          data:
            rgbw_color: "{{ rgbw }}"
            effect: "Solid"
        set_effect:
          action: select.select_option
          target:
            entity_id: select.wled_bedroom_preset
          data:
            option: "{{ effect }}"
```

### 灯光注意事项

当调用 `light.turn_on` 时，Home Assistant 会根据调用中包含的参数，准确选择一个要运行的脚本。按以下顺序匹配，第一个匹配项生效：

1. 提供了 `color_temp_kelvin`（或 `color_temp`），且定义了 `set_temperature`。
2. 提供了 `effect`，且定义了 `set_effect`。
3. 提供了 `hs_color`，且定义了 `set_hs`。
4. 提供了 `rgbww_color`，且定义了 `set_rgbww`。
5. 提供了 `rgbw_color`，且定义了 `set_rgbw`。
6. 提供了 `rgb_color`，且定义了 `set_rgb`。
7. 提供了 `xy_color`，且定义了 `set_xy`。
8. 提供了 `brightness`（或 `brightness_pct`），且定义了 `set_level`。
9. 以上均不匹配，则调用 `turn_on`。

无论选中哪个脚本，当调用中包含亮度时，它还会接收 `brightness` 和 `brightness_pct` 作为变量；当调用中包含过渡且 `supports_transition` 为 `true` 时，它还会接收 `transition` 作为变量。例如，当您同时以颜色和亮度打开一盏灯时，会运行相应的颜色脚本（而不是 `set_level`），并且它仍然可以使用 `brightness` 变量。

没有单独用于过渡的脚本。`transition` 值会作为变量传递给选中的任何脚本，包括 `turn_off`。

### 基于状态的灯光 - 影院音量控制

此示例展示了一个实际上代表家庭影院音量的灯光。此集成让您可以灵活地提供任何您想要发送给接收方的数据，包括您可能需要进行的任何刻度转换；[媒体播放器集成](/home-assistant/integrations/media_player/)需要一个从 `0.0` 到 `1.0` 的浮点百分比值。

```yaml
# Example configuration.yaml entry
template:
  - light:
      - name: Receiver Volume
        state: >-
          {% if is_state('media_player.receiver', 'on') %}
            {% if state_attr('media_player.receiver', 'is_volume_muted') %}
              off
            {% else %}
              on
            {% endif %}
          {% else %}
            off
          {% endif %}
        turn_on:
          action: media_player.volume_mute
          target:
            entity_id: media_player.receiver
          data:
            is_volume_muted: false
        turn_off:
          action: media_player.volume_mute
          target:
            entity_id: media_player.receiver
          data:
            is_volume_muted: true
        set_level:
          action: media_player.volume_set
          target:
            entity_id: media_player.receiver
          data:
            volume_level: "{{ (brightness / 255 * 100) | int / 100 }}"
        level: >-
          {% if is_state('media_player.receiver', 'on') %}
            {{ (state_attr('media_player.receiver', 'volume_level') | float * 255) | int }}
          {% else %}
            0
          {% endif %}
```

### 基于状态的灯光 - 为多段 WLED 灯创建一个全局灯光实体

此示例展示了如何将同一个 WLED 控制器上的 2 个 RGBW 分段组合成一个可用的灯光。

```yaml
template:
  - light:
      - unique_id: 28208f257b54c44e50deb2d618d44710
        name: "Multi-segment WLED control"
        state: "{{ states('light.wled_master') }}"
        level: "{{ state_attr('light.wled_master', 'brightness') | d(0,true) | int }}"
        rgbw: >
          (
          {{ (state_attr('light.wled_segment_0', 'rgbw_color')[0] | d(0) + state_attr('light.wled_segment_1', 'rgbw_color')[0] | d(0))/2 }},
          {{ (state_attr('light.wled_segment_0', 'rgbw_color')[1] | d(0) + state_attr('light.wled_segment_1', 'rgbw_color')[1] | d(0))/2 }},
          {{ (state_attr('light.wled_segment_0', 'rgbw_color')[2] | d(0) + state_attr('light.wled_segment_1', 'rgbw_color')[2] | d(0))/2 }},
          {{ (state_attr('light.wled_segment_0', 'rgbw_color')[3] | d(0) + state_attr('light.wled_segment_1', 'rgbw_color')[3] | d(0))/2 }}
          )
        effect_list: "{{ state_attr('light.wled_segment_0', 'effect_list') }}"
        effect: "{{ state_attr('light.wled_segment_0', 'effect') if state_attr('light.wled_segment_0', 'effect') == state_attr('light.wled_segment_1', 'effect') else none }}"
        availability: "{{ not is_state('light.wled_master', 'unknown') }}"
        turn_on:
          action: light.turn_on
          target:
            entity_id:
              - light.wled_segment_0
              - light.wled_segment_1
              - light.wled_master
        turn_off:
          action: light.turn_off
          target:
            entity_id: light.wled_master
        set_level:
          action: light.turn_on
          target:
            entity_id: light.wled_master
          data:
            brightness: "{{ brightness }}"
        set_rgbw:
          action: light.turn_on
          target:
            entity_id:
              - light.wled_segment_0
              - light.wled_segment_1
          data:
            rgbw_color:
              - "{{ r }}"
              - "{{ g }}"
              - "{{ b }}"
              - "{{ w }}"
            effect: "Solid"
        set_effect:
          action: light.turn_on
          target:
            entity_id:
              - light.wled_segment_0
              - light.wled_segment_1
          data:
            effect: "{{ effect }}"
```

## 锁

模板锁平台允许您使用模板创建锁来定义状态，并使用脚本来定义每个动作。

锁实体可以在前端的辅助元素部分创建，也可以通过 YAML 创建。

### UI 中的选项

{% configuration_basic %}
Name:
  description: 锁的名称。
State:
  description: 用于定义如何判断锁是已上锁还是已解锁的模板。
Actions on lock:
  description: 锁被上锁时运行的动作。
Actions on unlock:
  description: 锁被解锁时运行的动作。
Code format:
  description: 获取锁的代码格式的模板。在 **Actions on lock**、**Actions on unlock** 或 **Actions on open** 运行之前，它必须以正则表达式的形式匹配任何输入的代码。
Actions on open:
  description: 锁被打开时运行的动作。
Device:
  description: 要将此辅助元素附加到的现有设备。
Availability:
  description: 获取实体可用状态的模板。您可以在 **Additional options** 下找到此选项。
{% endconfiguration_basic %}

### YAML 中的选项

{% configuration lock %}
lock:
  description: 锁列表
  required: true
  type: list
  keys:
    attributes:
      description: >
        定义实体属性的模板。以下属性不允许出现在 attributes 映射中：`changed_by` 和 `code_format`。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及其对应的模板。
          required: true
          type: template
    code_format:
      description: 定义一个模板，用于获取实体的 `code_format` 属性。此模板必须求值为一个有效的 [Python 正则表达式](https://docs.python.org/3/library/re.html#regular-expression-syntax) 或 `None`。如果求值结果不是 `None`，则在操作锁时会提示您输入代码。该代码会与正则表达式进行匹配，只有匹配时才会运行上锁、解锁和打开动作。输入代码的实际_有效性_必须在这些动作中进行验证。如果模板渲染失败，或正则表达式无效，则不会接受任何代码。此时上锁、解锁和打开动作会因错误而失败，并且永远不会运行。
      required: false
      type: template
      default: None
    lock:
      description: 定义锁被上锁时运行的动作。
      required: true
      type: action
    open:
      description: 定义锁被打开时运行的动作。
      required: false
      type: action
    optimistic:
      description: 定义锁是否以乐观模式工作的标志。启用后，当通过 UI 或动作上锁、解锁或打开锁时，锁的状态会立即更新，而无需等待 `state` 中定义的模板更新。禁用时，锁仅在 `state` 模板返回新值时才更新。如果您未设置 `optimistic` 且未定义 `state` 模板，则锁以乐观模式工作。
      required: false
      type: boolean
      default: "`true` without a `state` template, otherwise `false`"
    state:
      description: 定义一个模板，用于设置锁的状态。模板的有效输出值为 `locked`、`unlocked`、`open`、`locking`、`unlocking`、`opening` 和 `jammed`，它们会直接映射到相应的状态。此外，`1`、`true`、`yes`、`on` 和 `enable` 可作为 `locked` 的同义词，而 `0`、`false`、`no`、`off` 和 `disable` 可作为 `unlocked` 的同义词。如果模板产生 `None` 值，则状态被设置为 `unknown`。
      required: false
      default: optimistic
      type: template
    unlock:
      description: 定义锁被解锁时运行的动作。
      required: true
      type: action
{% endconfiguration %}

### YAML 示例

```yaml
# Example state-based configuration.yaml entry
template:
  - lock:
      - name: Garage door
        state: "{{ is_state('sensor.door', 'on') }}"
        lock:
          action: switch.turn_on
          target:
            entity_id: switch.door
        unlock:
          action: switch.turn_off
          target:
            entity_id: switch.door
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: sensor.door
    lock:
      - name: Garage door
        state: "{{ trigger.to_state.state == 'on' }}"
        lock:
          action: switch.turn_on
          target:
            entity_id: switch.door
        unlock:
          action: switch.turn_off
          target:
            entity_id: switch.door
```

### 基于状态的锁 - 从开关创建锁

此示例展示了一个从开关复制数据的锁。

```yaml
template:
  - lock:
      - name: Garage Door
        state: "{{ is_state('switch.source', 'on') }}"
        lock:
          action: switch.turn_on
          target:
            entity_id: switch.source
        unlock:
          action: switch.turn_off
          target:
            entity_id: switch.source
```

### 基于状态的锁 - 乐观模式

此示例展示了一个处于乐观模式的锁。此锁在收到命令后立即改变状态，而不会等待来自传感器的状态更新。

```yaml
template:
  - lock:
      - name: Garage Door
        state: "{{ is_state('sensor.skylight', 'on') }}"
        optimistic: true
        lock:
          action: switch.turn_on
          target:
            entity_id: switch.source
        unlock:
          action: switch.turn_off
          target:
            entity_id: switch.source
```

### 基于状态的锁 - 传感器和两个开关

此示例展示了一个从传感器获取状态，并使用两个瞬时开关来控制设备的锁。

```yaml
template:
  - lock:
      - name: Garage Door
        state: "{{ is_state('sensor.skylight', 'on') }}"
        lock:
          action: switch.turn_on
          target:
            entity_id: switch.skylight_open
        unlock:
          action: switch.turn_on
          target:
            entity_id: switch.skylight_close
```

### 基于状态的锁 - 密码

此示例展示了一个从开关复制数据的锁。它需要一个定义为[密钥](/home-assistant/docs/configuration/secrets)的 PIN 码才能解锁，上锁则无需代码。请注意，代码的实际有效性检查是 `unlock` 动作的一部分，应始终在该动作中或在这些动作调用的脚本中进行。这样，您不仅可以针对静态值进行代码校验，还可以针对动态值进行校验（例如 TOTP）。

```yaml
template:
  - lock:
      - name: Garage Door
        state: "{{ is_state('switch.source', 'on') }}"
        code_format: "{{ '\\d{4}' if is_state('switch.source', 'on') else None }}"
        lock:
          - action: switch.turn_on
            target:
              entity_id: switch.source
        unlock:
          - variables:
              pin: !secret garage_door_pin
          - condition: "{{ code | int == pin | int }}"
          - action: switch.turn_off
            target:
              entity_id: switch.source
```

在 `secrets.yaml` 中：

```yaml
garage_door_pin: "1234"
```

## 媒体播放器

模板媒体播放器平台允许您使用模板创建媒体播放器来定义状态和媒体信息，并使用脚本来定义每个动作。您可以用它将多个设备组合成一个媒体播放器，例如一台电视和一个回音壁，或者控制一个没有自己媒体播放器实体的设备。

媒体播放器只显示您定义的动作对应的控件。例如，如果您定义了播放和暂停的动作，但没有定义下一曲的动作，则媒体播放器会显示 **Play** 和 **Pause** 控件，但不会显示 **Next track** 控件。

媒体播放器实体可以在前端的辅助元素部分创建，也可以通过 YAML 创建。

### UI 中的选项

{% configuration_basic %}
Name:
  description: 媒体播放器的名称。
State:
  description: 获取媒体播放器状态的模板。有效值为 `off`、`on`、`idle`、`playing`、`paused` 和 `buffering`。如果留空，状态将跟随您运行的动作。详情请参阅[媒体播放器乐观模式](#media-player-optimistic-mode)。
Actions on turn on:
  description: 媒体播放器被打开时运行的动作。
Actions on turn off:
  description: 媒体播放器被关闭时运行的动作。
Volume level:
  description: 获取媒体播放器音量级别的模板。有效值为 `0` 到 `1` 之间的数字。
Muted:
  description: 获取媒体播放器是否静音的模板。
Actions on set volume:
  description: 设置音量时运行的动作。新的音量级别可在 `volume_level` 变量中获取。
Actions on volume up:
  description: 增大音量时运行的动作。如果设置了此项，则还必须设置 **Actions on volume down**。
Actions on volume down:
  description: 减小音量时运行的动作。如果设置了此项，则还必须设置 **Actions on volume up**。
Actions on mute:
  description: 媒体播放器被静音或取消静音时运行的动作。是静音还是取消静音可在 `is_volume_muted` 变量中获取。
Actions on play:
  description: 媒体播放器收到播放命令时运行的动作。
Actions on pause:
  description: 媒体播放器被暂停时运行的动作。
Actions on stop:
  description: 媒体播放器被停止时运行的动作。
Actions on next track:
  description: 媒体播放器收到下一曲命令时运行的动作。
Actions on previous track:
  description: 媒体播放器收到上一曲命令时运行的动作。
Source:
  description: 获取媒体播放器当前音源的模板，例如电视或功放的输入。音源必须是 **Source list** 中的音源之一。如果设置了此项，则还必须设置 **Source list**。
Source list:
  description: 获取媒体播放器支持的音源列表的模板。
Actions on select source:
  description: 选择音源时运行的动作。所选音源可在 `source` 变量中获取。如果设置了此项，则还必须设置 **Source list**。
Device class:
  description: "[媒体播放器的类型](/home-assistant/integrations/media_player/#device-class)，例如电视、扬声器、功放或投影仪。只能在创建辅助元素时设置此项。"
Device:
  description: 要将此辅助元素附加到的现有设备。
Availability:
  description: 获取实体可用状态的模板。您可以在 **Additional options** 下找到此选项。
{% endconfiguration_basic %}

### YAML 中的选项

在 YAML 中，您还可以定义媒体信息，例如正在播放内容的标题和艺术家，以及诸如快进、随机播放、重复和声音模式等功能的动作。

{% configuration media_player %}
media_player:
  description: 媒体播放器列表
  required: true
  type: list
  keys:
    app_id:
      description: 定义一个模板，用于获取当前正在播放的应用程序的 ID。
      required: false
      type: template
    app_name:
      description: 定义一个模板，用于获取当前正在播放的应用程序的名称。
      required: false
      type: template
    attributes:
      description: >
        定义实体属性的模板。以下属性不允许出现在 attributes 映射中：`app_id`、`app_name`、`device_class`、`entity_picture_local`、`group_members`、`is_volume_muted`、`media_album_artist`、`media_album_name`、`media_artist`、`media_channel`、`media_content_id`、`media_content_type`、`media_duration`、`media_episode`、`media_playlist`、`media_position`、`media_position_updated_at`、`media_season`、`media_series_title`、`media_title`、`media_track`、`repeat`、`shuffle`、`sound_mode`、`sound_mode_list`、`source`、`source_list` 和 `volume_level`。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及其对应的模板。
          required: true
          type: template
    clear_playlist:
      description: 定义媒体播放器收到清空播放列表命令时运行的动作。
      required: false
      type: action
    device_class:
      description: 设置[设备的类型](/home-assistant/integrations/media_player/#device-class)，从而改变 UI 上显示的设备状态和图标。有效值为 `tv`、`speaker`、`receiver` 和 `projector`。
      required: false
      type: string
    is_volume_muted:
      description: 定义一个模板，用于获取媒体播放器是否静音。模板必须返回布尔值。
      required: false
      type: template
    media_album_artist:
      description: 定义一个模板，用于获取当前媒体的专辑艺术家。
      required: false
      type: template
    media_album_name:
      description: 定义一个模板，用于获取当前媒体的专辑名称。
      required: false
      type: template
    media_artist:
      description: 定义一个模板，用于获取当前媒体的艺术家。
      required: false
      type: template
    media_channel:
      description: 定义一个模板，用于获取当前正在播放的频道。
      required: false
      type: template
    media_content_id:
      description: 定义一个模板，用于获取当前媒体的内容 ID。
      required: false
      type: template
    media_content_type:
      description: 定义一个模板，用于获取当前媒体的内容类型，例如 `music`、`tvshow` 或 `movie`。
      required: false
      type: template
    media_duration:
      description: 定义一个模板，用于获取当前媒体的时长（以秒为单位）。模板必须返回 `0` 或更大的整数。
      required: false
      type: template
    media_episode:
      description: 定义一个模板，用于获取当前电视节目的集数。
      required: false
      type: template
    media_image_url:
      description: 定义一个模板，用于获取当前媒体图像的 URL，例如专辑封面。当媒体播放器不处于 `off` 状态时，此图像将用作实体图片。否则，将使用 `picture` 中定义的图像。
      required: false
      type: template
    media_next_track:
      description: 定义媒体播放器收到下一曲命令时运行的动作。
      required: false
      type: action
    media_pause:
      description: 定义媒体播放器被暂停时运行的动作。
      required: false
      type: action
    media_play:
      description: 定义媒体播放器收到播放命令时运行的动作。
      required: false
      type: action
    media_playlist:
      description: 定义一个模板，用于获取当前正在播放的播放列表的标题。
      required: false
      type: template
    media_position:
      description: 定义一个模板，用于获取当前媒体的播放位置（以秒为单位）。模板必须返回 `0` 或更大的整数。当媒体播放器处于 `playing` 状态时，Home Assistant 会在模板更新之间估算播放位置。
      required: false
      type: template
    media_previous_track:
      description: 定义媒体播放器收到上一曲命令时运行的动作。
      required: false
      type: action
    media_season:
      description: 定义一个模板，用于获取当前电视节目的季数。
      required: false
      type: template
    media_seek:
      description: 定义媒体播放器收到跳转命令时运行的动作。要跳转到的位置（以秒为单位）可在 `seek_position` 变量中获取。
      required: false
      type: action
    media_series_title:
      description: 定义一个模板，用于获取当前电视节目的标题。
      required: false
      type: template
    media_stop:
      description: 定义媒体播放器被停止时运行的动作。
      required: false
      type: action
    media_title:
      description: 定义一个模板，用于获取当前媒体的标题。
      required: false
      type: template
    media_track:
      description: 定义一个模板，用于获取当前媒体的曲目编号。模板必须返回 `0` 或更大的整数。
      required: false
      type: template
    optimistic:
      description: 定义媒体播放器是否以乐观模式工作的标志。启用后，当通过 UI 或动作发送命令时，媒体播放器的状态会立即更新，而无需等待 `state` 中定义的模板更新。禁用时，媒体播放器仅在 `state` 模板返回新值时才更新。如果您未设置 `optimistic` 且未定义 `state` 模板，则媒体播放器以乐观模式工作。
      required: false
      type: boolean
      default: "`true` without a `state` template, otherwise `false`"
    play_media:
      description: 定义媒体播放器被要求播放特定媒体时运行的动作。媒体信息可在 `media_content_type` 和 `media_content_id` 变量中获取。随命令一起发送的任何其他选项（例如 `enqueue` 和 `announce`）将以同名变量的形式提供。
      required: false
      type: action
    repeat:
      description: 定义一个模板，用于获取媒体播放器的重复模式。有效值为 `off`、`all` 和 `one`。
      required: false
      type: template
    repeat_set:
      description: 定义重复模式改变时运行的动作。新的重复模式可在 `repeat` 变量中获取。
      required: false
      type: action
    select_sound_mode:
      description: 定义选择声音模式时运行的动作。所选声音模式可在 `sound_mode` 变量中获取。需要 `sound_mode_list`。
      required: false
      type: action
    select_source:
      description: 定义选择音源时运行的动作。所选音源可在 `source` 变量中获取。需要 `source_list`。
      required: false
      type: action
    shuffle:
      description: 定义一个模板，用于获取是否启用了随机播放。模板必须返回布尔值。
      required: false
      type: template
    shuffle_set:
      description: 定义随机播放被开启或关闭时运行的动作。新值可在 `shuffle` 变量中获取。
      required: false
      type: action
    sound_mode:
      description: 定义一个模板，用于获取媒体播放器当前的声音模式。声音模式必须是 `sound_mode_list` 返回的值之一。需要 `sound_mode_list`。
      required: false
      type: template
    sound_mode_list:
      description: 定义一个模板，用于获取媒体播放器支持的声音模式列表。模板必须返回字符串列表。
      required: false
      type: template
    source:
      description: 定义一个模板，用于获取媒体播放器当前的音源。音源必须是 `source_list` 返回的值之一。需要 `source_list`。
      required: false
      type: template
    source_list:
      description: 定义一个模板，用于获取媒体播放器支持的音源列表。模板必须返回字符串列表。
      required: false
      type: template
    state:
      description: 定义一个模板，用于设置媒体播放器的状态。模板的有效输出值为 `off`、`on`、`idle`、`playing`、`paused` 和 `buffering`，它们会直接映射到相应的状态。此外，`1`、`true`、`yes`、`on` 和 `enable` 可作为 `on` 的同义词，而 `0`、`false`、`no`、`off` 和 `disable` 可作为 `off` 的同义词。如果模板产生 `None` 值，则状态被设置为 `unknown`。
      required: false
      default: optimistic
      type: template
    turn_off:
      description: 定义媒体播放器被关闭时运行的动作。
      required: false
      type: action
    turn_on:
      description: 定义媒体播放器被打开时运行的动作。
      required: false
      type: action
    volume_down:
      description: 定义减小音量时运行的动作。需要 `volume_up`。
      required: inclusive
      type: action
    volume_level:
      description: 定义一个模板，用于获取媒体播放器的音量级别。模板必须返回 `0` 到 `1` 之间的数字。
      required: false
      type: template
    volume_mute:
      description: 定义媒体播放器被静音或取消静音时运行的动作。是静音还是取消静音可在 `is_volume_muted` 变量中获取。
      required: false
      type: action
    volume_set:
      description: 定义设置音量时运行的动作。新的音量级别（介于 `0` 和 `1` 之间）可在 `volume_level` 变量中获取。
      required: false
      type: action
    volume_up:
      description: 定义增大音量时运行的动作。需要 `volume_down`。
      required: inclusive
      type: action
{% endconfiguration %}
### YAML 示例

```yaml
# Example state-based configuration.yaml entry
template:
  - media_player:
      - name: "Living room TV"
        device_class: tv
        state: "{{ states('remote.living_room_tv') }}"
        turn_on:
          action: remote.turn_on
          target:
            entity_id: remote.living_room_tv
        turn_off:
          action: remote.turn_off
          target:
            entity_id: remote.living_room_tv
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: remote.living_room_tv
    media_player:
      - name: "Living room TV"
        device_class: tv
        state: "{{ trigger.to_state.state }}"
        turn_on:
          action: remote.turn_on
          target:
            entity_id: remote.living_room_tv
        turn_off:
          action: remote.turn_off
          target:
            entity_id: remote.living_room_tv
```

### 媒体播放器乐观模式（optimistic mode）

在乐观模式下，媒体播放器假定每条命令都成功，并立即更新其状态：

- **打开**将状态设置为 `on`。
- **关闭**将状态设置为 `off`。
- **播放**和**播放媒体**将状态设置为 `playing`。
- **暂停**将状态设置为 `paused`。
- **停止**将状态设置为 `idle`。

音量级别、静音、来源、声音模式、随机播放和重复等值的工作方式相同。如果你为其中某项定义了动作（action）但没有定义其模板，则该值会在动作运行时立即更新。例如，如果你定义了 `volume_set` 但没有定义 `volume_level`，那么一旦你设置音量，音量级别就会立即变为新值。

### 媒体播放器音量步进

如果你定义了 `volume_set` 和 `volume_level`，但没有定义 `volume_up` 和 `volume_down`，音量增大和音量减小命令仍然有效。它们会将音量级别改变 10%，并运行 `volume_set` 动作。

## Number

模板 number 平台允许你创建数字实体（number entity），使用模板定义状态，并使用脚本定义每个动作。

数字实体可以在前端的辅助元素（helper）部分创建，也可以通过 YAML 创建。

### UI 中的选项

{% configuration_basic %}
Name:
  description: 数字实体的名称。
Device class:
  description: 用于选择数字实体的措辞和图标的[设备类别（device class）](/home-assistant/integrations/number/#device-class)。
State:
  description: 获取数字实体当前值的模板。
Minimum value:
  description: 数字实体允许的最小值。
Maximum value:
  description: 数字实体允许的最大值。
Step value:
  description: 增量或减量的步长。
Unit of measurement:
  description: 与数值一起显示的单位。
Actions on set value:
  description: 数字实体被更改时运行的动作。
Device:
  description: 要将此辅助元素附加到的现有设备。
Availability:
  description: 获取实体可用状态的模板。你可以在**附加选项**下找到此选项。
{% endconfiguration_basic %}

### YAML 中的选项

{% configuration number %}
number:
  description: 数字实体列表
  required: true
  type: list
  keys:
    attributes:
      description: >
        定义实体属性的模板。以下属性不允许出现在 attributes 映射中：`min`、`max`、`step`、`mode` 和 `device_class`。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及其对应的模板。
          required: true
          type: template
    device_class:
      description: 设置[设备类别](/home-assistant/integrations/number/#device-class)，从而更改 UI 中显示的设备状态和图标。
      required: false
      type: device_class
    max:
      description: 数字实体最大值的模板。
      required: false
      type: template
      default: 100.0
    min:
      description: 数字实体最小值的模板。
      required: false
      type: template
      default: 0.0
    optimistic:
      description: 定义数字实体是否以乐观模式工作的标志。启用后，当通过 UI 或动作更改数字实体时，其状态会立即更新，而无需等待 `state` 中定义的模板更新。禁用后，数字实体仅在 `state` 模板返回新值时才更新。如果你未设置 `optimistic` 且未定义 `state` 模板，则数字实体以乐观模式工作。
      required: false
      type: boolean
      default: "`true` without a `state` template, otherwise `false`"
    set_value:
      description: 定义数字实体值更改时要运行的动作。变量 `value` 包含输入的数字。
      required: true
      type: action
    state:
      description: 数字实体当前值的模板。省略时，状态将被设置为 `set_value` 动作提供的 `value`。
      required: false
      type: template
      default: optimistic
    unit_of_measurement:
      description: 定义数字实体的测量单位（如有）。设置 `device_class` 后，单位必须是[该设备类别所列单位](/home-assistant/integrations/number/#list-of-available-device-classes)之一。
      required: false
      type: string
      default: None
    step:
      description: 数字实体增量/减量步长的模板。
      required: false
      type: template
      default: 1.0

{% endconfiguration %}

### YAML 示例

```yaml
# Example state-based configuration.yaml entry
template:
  - number:
      - name: Desk Height
        unit_of_measurement: "in"
        state: "{{ states('sensor.desk_height') }}"
        set_value:
          - action: script.set_desk_height
            data:
              value: "{{ value }}"
        step: 0.5
        min: 1
        max: 24
        icon: mdi:ruler
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: sensor.desk_height
    number:
      - name: Desk Height
        unit_of_measurement: "in"
        state: "{{ states('sensor.desk_height') }}"
        set_value:
          - action: script.set_desk_height
            data:
              value: "{{ value }}"
        step: 0.5
        min: 1
        max: 24
        icon: mdi:ruler
```

### 基于状态的数字实体 - 更改另一个数字实体的测量单位

此示例演示了如何使用设置了测量单位的模板数字实体来更改另一个无单位数字实体的值。

```yaml
template:
  - number:
      - name: "Cutting Height"
        unit_of_measurement: "cm"
        unique_id: automower_cutting_height
        state: "{{ states('number.automower_cutting_height_raw') | int(0) * 0.5 + 1.5 }}"
        set_value:
          - action: number.set_value
            target:
              entity_id: number.automower_cutting_height_raw
            data:
              value: "{{ (value - 1.5) * 2 }}"
        step: 0.5
        min: 2
        max: 6
        icon: mdi:ruler
```

## Select

模板 select 平台允许你创建选择实体（select entity），使用模板定义状态，并使用脚本定义每个动作。

选择实体可以在前端的辅助元素部分创建，也可以通过 YAML 创建。

### UI 中的选项

{% configuration_basic %}
Name:
  description: 选择实体的名称。
State:
  description: 获取当前所选选项的模板。
Available options:
  description: 生成选择实体所提供选项列表的模板。
Actions on select:
  description: 选择某个选项时运行的一个或多个动作。它会以 `option` 接收所选选项。
Device:
  description: 要将此辅助元素附加到的现有设备。
Availability:
  description: 获取实体可用状态的模板。你可以在**附加选项**下找到此选项。
{% endconfiguration_basic %}

### YAML 中的选项

{% configuration select %}
select:
  description: 选择实体列表
  required: true
  type: list
  keys:
    attributes:
      description: 定义实体属性的模板。`options` 属性不允许出现在 attributes 映射中。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及其对应的模板。
          required: true
          type: template
    optimistic:
      description: 定义选择实体是否以乐观模式工作的标志。启用后，当通过 UI 或动作选择新选项时，选择实体的状态会立即更新，而无需等待 `state` 中定义的模板更新。禁用后，选择实体仅在 `state` 模板返回新值时才更新。如果你未设置 `optimistic` 且未定义 `state` 模板，则选择实体以乐观模式工作。
      required: false
      type: boolean
      default: "`true` without a `state` template, otherwise `false`"
    options:
      description: 选择实体可用选项的模板。
      required: true
      type: template
    select_option:
      description: 定义从 `options` 列表中选择某个选项时要运行的动作。变量 `option` 包含所选选项。
      required: false
      type: action
    state:
      description: 选择实体当前值的模板。省略时，状态将被设置为 `select_option` 动作提供的 `option`。
      required: false
      type: template
      default: optimistic
{% endconfiguration %}

### YAML 示例

```yaml
# Example state-based configuration.yaml entry
template:
  - select:
      - name: Camera Day-Night Mode
        state: "{{ state_attr('camera.porch', 'day_night_mode') }}"
        options: "{{ ['off', 'on', 'auto'] }}"
        select_option:
          - action: script.porch_camera_day_night_mode
            data:
              day_night_mode: "{{ option }}"
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: camera.porch
        attribute: day_night_mode
    select:
      - name: Camera Day-Night Mode
        state: "{{ state_attr('camera.porch', 'day_night_mode') }}"
        options: "{{ ['off', 'on', 'auto'] }}"
        select_option:
          - action: script.porch_camera_day_night_mode
            data:
              day_night_mode: "{{ option }}"
```

### 基于状态的选择实体 - 控制摄像头的白天/夜间模式

此示例展示了如何使用基于状态的模板选择实体来执行动作。

```yaml
template:
  select:
    - name: "Porch Camera Day-Night Mode"
      unique_id: porch_camera_day_night_mode
      state: "{{ state_attr('camera.porch_camera_sd', 'day_night_mode') }}"
      options: "{{ ['off', 'on', 'auto'] }}"
      select_option:
        - action: tapo_control.set_day_night_mode
          data:
            day_night_mode: "{{ option }}"
          target:
            entity_id: camera.porch_camera_sd
```

## Sensor

模板 sensor 平台允许你创建传感器（sensor），使用模板定义状态和属性。

传感器实体可以在前端的辅助元素部分创建，也可以通过 YAML 创建。

### UI 中的选项

{% configuration_basic %}
Name:
  description: 传感器的名称。
State:
  description: 获取传感器值的模板。
Unit of measurement:
  description: 传感器的测量单位（如有）。
Device class:
  description: 用于选择显示格式和图标的[设备类别](/home-assistant/integrations/sensor/#device-class)。
State class:
  description: "[状态类别（state class）](/home-assistant/integrations/sensor/#state-class)，用于控制传感器的历史记录是否保存为长期统计数据。"
Device:
  description: 要将此辅助元素附加到的现有设备。
Availability:
  description: 获取实体可用状态的模板。你可以在**附加选项**下找到此选项。
{% endconfiguration_basic %}

### YAML 中的选项

{% configuration sensor %}
sensor:
  description: 传感器列表
  required: true
  type: list
  keys:
    attributes:
      description: 定义实体属性的模板。`device_class`、`state_class` 和 `last_reset` 属性不允许出现在 attributes 映射中。请改用同名选项。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及其对应的模板。
          required: true
          type: template
    device_class:
      description: 设置[设备类别](/home-assistant/integrations/sensor/#device-class)，用于选择 UI 中的显示格式和图标。它不会设置 `unit_of_measurement`。
      required: false
      type: string
      default: None
    last_reset:
      description: "定义一个模板，描述传感器状态上次重置的时间。必须渲染为有效的 `datetime`。仅在 `state_class` 设置为 `total` 时可用"
      required: false
      type: template
      default: None
    state:
      description: "定义获取传感器状态的模板。如果传感器是数值型的，即它具有 `state_class` 或 `unit_of_measurement`，则状态模板必须渲染为数字或 `none`。状态模板不得渲染为字符串，包括 `unknown` 或 `unavailable`。可以定义 `availability` 模板来抑制状态模板的渲染。"
      required: true
      type: template
    state_class:
      description: "传感器的[状态类别](/home-assistant/integrations/sensor/#state-class)。这还会根据用户配置文件的数字格式设置来显示值，并影响历史可视化中作为连续值的图形呈现。如果你希望将传感器包含在 {% term "Long-term statistics" %} 中，请包含此键并分配适当的值。"
      required: false
      type: string
      default: None
    unit_of_measurement:
      description: "定义传感器的测量单位（如有）。设置 `device_class` 后，单位必须是[该设备类别所列单位](/home-assistant/integrations/sensor/#list-of-available-device-classes)之一。这还会根据用户配置文件的数字格式设置来显示值，并影响历史可视化中作为连续值的图形呈现。"
      required: false
      type: string
      default: None

{% endconfiguration %}

### YAML 示例

```yaml
# Example state-based configuration.yaml entry
template:
  - sensor:
      - name: "Kettle"
        state: >
          {% if is_state('switch.kettle', 'off') %}
            off
          {% elif state_attr('switch.kettle', 'W') | float < 1000 %}
            standby
          {% elif is_state('switch.kettle', 'on') %}
            on
          {% else %}
            failed
          {% endif %}
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: sensor.outside_temperature
        not_to:
          - unknown
          - unavailable
    sensor:
      - name: Outside Temperature
        device_class: temperature
        unit_of_measurement: °C
        state: "{{ (states('sensor.outside_temperature') | float - 32) * 5/9 }}"
```

### 基于状态的传感器 - 显示太阳角度

此示例在前端显示太阳角度。

```yaml
template:
  - sensor:
      - name: Sun Angle
        unit_of_measurement: "°"
        state: "{{ '%+.1f' | format(state_attr('sun.sun', 'elevation')) }}"
```

### 基于状态的传感器 - 修改另一个传感器的输出

如果你不喜欢某个传感器输出的措辞，模板传感器（Template Sensor）也能帮上忙。作为一个简单的例子，让我们重命名 [Sun 集成](/home-assistant/integrations/sun/)的输出：

```yaml
template:
  - sensor:
      - name: "Sun State"
        state: >
          {% if is_state('sun.sun', 'above_horizon') %}
            up
          {% else %}
            down
          {% endif %}
```

### 基于状态的传感器 - 更改另一个传感器的测量单位

使用模板传感器，当测量单位不符合你的需求时，可以轻松地将给定值转换为其他值。
由于传感器会对源传感器的状态进行数学运算并需要渲染为数值，因此使用可用性模板
在源传感器没有有效的数值状态时抑制状态模板的渲染。

```yaml
template:
  - sensor:
      - name: "Transmission Down Speed"
        unit_of_measurement: "kB/s"
        state: "{{ states('sensor.transmission_down_speed') | float * 1024 }}"
        availability: "{{ is_number(states('sensor.transmission_down_speed')) }}"

      - name: "Transmission Up Speed"
        unit_of_measurement: "kB/s"
        state: "{{ states('sensor.transmission_up_speed') | float * 1024 }}"
        availability: "{{ is_number(states('sensor.transmission_up_speed')) }}"
```

### 基于状态的传感器 - 减少属性模板的重复

为避免在多个属性中重复相同的模板，你可以对整个 `attributes` 字段使用模板。

#### 之前

```yaml
template:
  - sensor:
      - name: "Light Diagnostics"
        state: "{{ states.light | count }}"
        attributes:
          outside_lights: >
            {{ states.light | map(attribute='entity_id') | match('search', '*outside') | list }}
          lights_on: >
            {{ states.light | map(attribute='entity_id') | match('search', '*outside') | select('is_state', 'on') | list }}
          lights_off: >
            {{ states.light | map(attribute='entity_id') | match('search', '*outside') | select('is_state', 'off') | list }}
```

#### 之后

```yaml
template:
  - sensor:
      - name: "Light Diagnostics"
        state: "{{ states.light | count }}"
        attributes: >
          {% set lights = states.light | map(attribute='entity_id') | match('search', '*outside') | list %}
          {{
            {
              "outside_lights": lights,
              "lights_on": lights | select('is_state', 'on') | list,
              "lights_off": lights | select('is_state', 'off') | list,
            }
          }}
```

### 基于触发器的传感器 - 使用条件控制更新

此示例展示如何存储温度传感器的最后一个有效值。只要源传感器具有有效（数值）状态，它就会更新。否则，模板传感器的状态保持不变。

```yaml
template:
  - triggers:
      trigger: state
      entity_id: sensor.outside_temperature
    conditions:
      - condition: template
        value_template: "{{ is_number(states('sensor.outside_temperature')) }}"
    sensor:
      - name: Outside Temperature last known value
        state: "{{ states('sensor.outside_temperature') }}"
```

此示例展示如何从现有传感器中过滤负值和正值。同一个触发器将有条件地更新一个包含正值的传感器和一个包含负值的传感器。

```yaml
template:
  - triggers:
      trigger: state
      entity_id: sensor.source_value
    sensor:
      - name: Positive values
        conditions:
          - condition: numeric_state
            entity_id: sensor.source_value
            above: 0
        state: "{{ states('sensor.source_value') }}"

      - name: Negative values
        conditions:
          - condition: numeric_state
            entity_id: sensor.source_value
            below: 0
        state: "{{ states('sensor.source_value') | float | abs }}"
```

## Switch

模板 switch 平台允许你创建开关（switch），使用模板定义状态，并使用脚本定义每个动作。

开关实体可以在前端的辅助元素部分创建，也可以通过 YAML 创建。

### UI 中的选项

{% configuration_basic %}
Name:
  description: 开关的名称。
State:
  description: 设置开关是开还是关的模板。如果留空，开关将假定命令成功（乐观模式）。
Actions on turn on:
  description: 开关被打开时运行的一个或多个动作。
Actions on turn off:
  description: 开关被关闭时运行的一个或多个动作。
Device:
  description: 要将此辅助元素附加到的现有设备。
Availability:
  description: 获取实体可用状态的模板。你可以在**附加选项**下找到此选项。
{% endconfiguration_basic %}

### YAML 中的选项

{% configuration switch %}
switch:
  description: 开关列表
  required: true
  type: list
  keys:
    attributes:
      description: 定义实体属性的模板。`device_class` 属性不允许出现在 attributes 映射中。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及其对应的模板。
          required: true
          type: template
    optimistic:
      description: 定义开关是否以乐观模式工作的标志。启用后，当通过 UI 或动作打开或关闭开关时，其状态会立即更新，而无需等待 `state` 中定义的模板更新。禁用后，开关仅在 `state` 模板返回新值时才更新。如果你未设置 `optimistic` 且未定义 `state` 模板，则开关以乐观模式工作。
      required: false
      type: boolean
      default: "`true` without a `state` template, otherwise `false`"
    state:
      description: 定义设置开关状态的模板。如果未定义，开关将乐观地假定所有命令都成功。如果模板计算结果为 `1`、`true`、`yes`、`on` 或 `enable`，则开关为 `on`。如果模板计算结果为 `0`、`false`、`no`、`off` 或 `disable`，则开关为 `off`。如果模板计算结果为 `None`，则开关为 `unknown`。
      required: false
      type: template
      default: optimistic
    turn_off:
      description: 定义开关被关闭时要运行的一个动作或动作列表。
      required: false
      type: action
    turn_on:
      description: 定义开关被打开时要运行的一个动作或动作列表。
      required: false
      type: action

{% endconfiguration %}

### YAML 示例
```yaml
# Example state-based configuration.yaml entry
template:
  - switch:
      - name: Skylight
        state: "{{ is_state('binary_sensor.skylight', 'on') }}"
        turn_on:
          action: switch.turn_on
          target:
            entity_id: switch.skylight_open
        turn_off:
          action: switch.turn_off
          target:
            entity_id: switch.skylight_close
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: binary_sensor.skylight
    switch:
      - name: Skylight
        state: "{{ is_state('binary_sensor.skylight', 'on') }}"
        turn_on:
          action: switch.turn_on
          target:
            entity_id: switch.skylight_open
        turn_off:
          action: switch.turn_off
          target:
            entity_id: switch.skylight_close
```

### 基于状态的开关 - 反转开关

此示例展示了一个作为另一个开关反向状态的开关。

```yaml
template:
  - switch:
      - state: "{{ not is_state('switch.target', 'on') }}"
        availability: "{{ has_value('switch.target') }}"
        turn_on:
          action: switch.turn_off
          target:
            entity_id: switch.target
        turn_off:
          action: switch.turn_on
          target:
            entity_id: switch.target
```

### 基于状态的开关 - 切换开关

此示例展示了一个从传感器获取状态并切换开关的开关。

```yaml
template:
  - switch:
      - name: "Blind"
        state: "{{ is_state_attr('switch.blind_toggle', 'sensor_state', 'on') }}"
        turn_on:
          action: switch.toggle
          target:
            entity_id: switch.blind_toggle
        turn_off:
          action: switch.toggle
          target:
            entity_id: switch.blind_toggle
```

### 基于状态的开关 - 传感器和两个开关

此示例展示了一个从传感器获取状态，并使用两个瞬时开关来控制设备的开关。

```yaml
template:
  - switch:
      - name: "Skylight"
        state: "{{ is_state('sensor.skylight', 'on') }}"
        turn_on:
          action: switch.turn_on
          target:
            entity_id: switch.skylight_open
        turn_off:
          action: switch.turn_on
          target:
            entity_id: switch.skylight_close
```

### 基于状态的开关 - 乐观模式开关

此示例展示了一个基于所执行操作来假定状态的开关。此开关在收到 `turn_on`/`turn_off` 命令后立即改变状态。

```yaml
template:
  - switch:
      - name: "Blind"
        turn_on:
          action: switch.toggle
          target:
            entity_id: switch.blind_toggle
        turn_off:
          action: switch.toggle
          target:
            entity_id: switch.blind_toggle
```

## 更新（Update）

模板更新平台允许您创建更新实体，使用模板定义状态，并使用脚本定义安装动作。

更新实体可以在前端“辅助元素”部分创建，也可以通过 YAML 创建。

### UI 中的选项

{% configuration_basic %}
Name:
  description: 更新实体的名称。
Installed version:
  description: 获取当前已安装版本的模板。
Latest version:
  description: 获取最新可用版本的模板。当它比已安装版本更新时，实体的状态会变为开启。
Actions on install:
  description: 安装更新时运行的一个或多个动作。当启用相应选项时会接收 `specific_version` 和 `backup`。
In progress:
  description: 获取进行中状态的模板。
Release summary:
  description: 获取发布摘要的模板。
Release URL:
  description: 获取发布 URL 的模板。
Title:
  description: 获取更新标题的模板。
Update percentage:
  description: 获取更新完成百分比的模板。
Backup:
  description: 启用或禁用更新前的自动备份。默认为禁用。
Specific version:
  description: 启用或禁用在安装动作 **Actions on install** 中使用特定版本（`specific_version`）。默认为禁用。
Device class:
  description: 更新的[设备类别](/home-assistant/integrations/update/#device-class)。
Device:
  description: 要将此辅助元素附加到的现有设备。
Availability:
  description: 获取实体可用状态的模板。您可以在 **Additional options** 下找到此选项。
{% endconfiguration_basic %}

### YAML 中的选项

{% configuration update %}
update:
  description: 更新实体列表
  required: true
  type: list
  keys:
    attributes:
      description: >
        定义实体属性的模板。以下属性不允许出现在 attributes 映射中：`auto_update`、`display_precision`、`installed_version`、`in_progress`、`latest_version`、`release_summary`、`release_url`、`skipped_version`、`title`、`update_percentage` 和 `device_class`。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及其对应的模板。
          required: true
          type: template
    backup:
      default: false
      description: 启用或禁用更新修复中的 `automatic backup before update` 选项。禁用时，`backup` 变量在 `install` 动作期间始终提供 `False`，并且不接受 `backup` 选项。
      required: false
      type: boolean
    device_class:
      description: 设置更新的[设备类别](/home-assistant/integrations/update/#device-class)。
      required: false
      type: device_class
      default: None
    in_progress:
      description: 定义获取进行中状态的模板。
      required: false
      type: template
    install:
      description: 定义安装更新时要运行的动作。启用时会接收变量 `specific_version` 和 `backup`。
      required: false
      type: action
    installed_version:
      description: 定义获取已安装版本的模板。当 `latest_version` 比 `installed_version` 更新时，更新实体状态为 `on`。
      required: true
      type: template
    latest_version:
      description: 定义获取最新版本的模板。当 `latest_version` 比 `installed_version` 更新时，更新实体状态为 `on`。
      required: true
      type: template
    release_summary:
      description: 定义获取发布摘要的模板。
      required: false
      type: template
    release_url:
      description: 定义获取发布 URL 的模板。
      required: false
      type: template
    specific_version:
      default: false
      description: 启用或禁用在 `install` 动作中使用 `version` 变量。禁用时，`specific_version` 变量在 `install` 动作中始终提供 `None`。
      required: false
      type: boolean
    title:
      description: 定义获取更新标题的模板。
      required: false
      type: template
    update_percentage:
      description: 定义获取更新完成百分比的模板。
      required: false
      type: template
{% endconfiguration %}

### YAML 示例

```yaml
# Example state-based configuration.yaml entry
template:
  - update:
      - name: Frigate
        installed_version: "{{ states('sensor.installed_version') }}"
        latest_version: "{{ states('sensor.latest_version') }}"
        install:
          action: script.update_frigate
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: time
        at: "00:00:00"
    update:
      - name: Frigate
        installed_version: "{{ states('sensor.installed_version') }}"
        latest_version: "{{ states('sensor.latest_version') }}"
        install:
          action: script.update_frigate
```

## 吸尘器（Vacuum）

模板吸尘器平台允许您创建吸尘器实体，使用模板定义状态，并使用脚本定义每个动作。

吸尘器实体可以在前端“辅助元素”部分创建，也可以通过 YAML 创建。

### UI 中的选项

{% configuration_basic %}
Name:
  description: 吸尘器的名称。
State:
  description: 获取吸尘器状态的模板。
Actions on start:
  description: 吸尘器启动时运行的一个或多个动作。
Fan speed:
  description: 获取吸尘器当前风速的模板。需要 **Fan speeds** 和 **Actions on set fan speed**。
Fan speeds:
  description: 吸尘器支持的风速列表。需要 **Actions on set fan speed**。
Actions on set fan speed:
  description: 风速改变时运行的一个或多个动作。需要 **Fan speeds**。
Actions on stop:
  description: 吸尘器停止时运行的一个或多个动作。
Actions on pause:
  description: 吸尘器暂停时运行的一个或多个动作。
Actions on return to dock:
  description: 吸尘器被送回充电座时运行的一个或多个动作。
Actions on clean spot:
  description: 执行定点清扫命令时运行的一个或多个动作。
Actions on locate:
  description: 执行定位命令时运行的一个或多个动作。
Device:
  description: 要将此辅助元素附加到的现有设备。
Availability:
  description: 获取实体可用状态的模板。您可以在 **Additional options** 下找到此选项。
{% endconfiguration_basic %}

### YAML 中的选项

{% configuration vacuum %}
vacuum:
  description: 吸尘器实体列表
  required: true
  type: list
  keys:
    attributes:
      description: 定义实体属性的模板。attributes 映射中不允许使用 `fan_speed` 和 `fan_speed_list` 属性。请改用 `fan_speed` 和 `fan_speeds` 选项。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及其对应的模板。
          required: true
          type: template
    clean_segments:
      description: 定义吸尘器收到清扫区域命令时运行的动作。该动作会接收 `segment_ids` 变量，其中包含所选区域段 ID 的列表。需要 `unique_id` 和 `segments`。
      required: inclusive
      type: action
    clean_spot:
      description: 定义吸尘器收到定点清扫命令时运行的动作。
      required: false
      type: action
    fan_speed:
      description: 定义获取吸尘器风速的模板。必须渲染为 `fan_speeds` 中的一个值。如果指定了 `fan_speed`，则还必须指定 `fan_speeds` 和 `set_fan_speed`。
      required: false
      type: template
      default: optimistic
    fan_speeds:
      description: 吸尘器支持的风速列表。如果指定了 `fan_speeds`，则还必须指定 `set_fan_speed`。
      required: false
      type: [string, list]
    locate:
      description: 定义吸尘器收到定位命令时运行的动作。
      required: false
      type: action
    optimistic:
      description: 定义吸尘器是否以乐观模式工作的标志。启用时，当通过 UI 或动作发送命令后，吸尘器状态会立即更新，而无需等待 `state` 中定义的模板更新。禁用时，吸尘器仅在 `state` 模板返回新值时才更新。如果您未设置 `optimistic` 且未定义 `state` 模板，则吸尘器以乐观模式工作。
      required: false
      type: boolean
      default: "`true` without a `state` template, otherwise `false`"
    pause:
      description: 定义吸尘器暂停时运行的动作。
      required: false
      type: action
    return_to_base:
      description: 定义吸尘器收到返回充电座命令时运行的动作。
      required: false
      type: action
    segments:
      description: 定义获取吸尘器区域段的模板。期望一个由字典组成的列表，字典包含键 `id`、`name` 和可选的 `group`。需要 `unique_id` 和 `clean_segments`。
      required: inclusive
      type: template
    set_fan_speed:
      description: 定义吸尘器收到设置风速命令时运行的动作。会接收变量 `fan_speed`。如果指定了 `set_fan_speed`，则还必须指定 `fan_speeds`。
      required: false
      type: action
    start:
      description: 定义吸尘器启动时运行的动作。
      required: true
      type: action
    state:
      description: "定义获取吸尘器状态的模板。有效值为 `cleaning`、`docked`、`idle`、`paused`、`returning` 和 `error`。"
      required: false
      default: optimistic
      type: template
    stop:
      description: 定义吸尘器停止时运行的动作。
      required: false
      type: action
{% endconfiguration %}

### YAML 示例

```yaml
# Example state-based configuration.yaml entry
template:
  - vacuum:
      - name: "Living Room Vacuum"
        start:
          action: script.vacuum_start
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id: sensor.living_room_vacuum_state
    vacuum:
      - name: "Living Room Vacuum"
        state: "{{ states('sensor.living_room_vacuum_state') }}"
        start:
          action: script.vacuum_start
```

```yaml
# Example state-based configuration.yaml entry with segment cleaning
template:
  - vacuum:
      - name: "Living Room Vacuum"
        clean_segments:
          action: script.vacuum_start
          data:
            segment_ids: "{{ segment_ids }}"
        segments: >-
          {{ [
            {'id': '1', 'name': 'Kitchen'},
            {'id': '2', 'name': 'Living room', 'group': 'Upstairs'},
          ] }}
        start:
          action: script.vacuum_start
        unique_id: living_room_vacuum

```

### 基于状态的吸尘器 - 使用 Harmony Hub 控制吸尘器

此示例展示了如何使用模板吸尘器，通过 [Harmony Hub Remote 集成](/home-assistant/integrations/harmony)来控制红外吸尘器。

```yaml
template:
  - vacuum:
      - name: "Living Room Vacuum"
        start:
          - action: remote.send_command
            target:
              entity_id: remote.harmony_hub
            data:
              command: Clean
              device: 52840686
        return_to_base:
          - action: remote.send_command
            target:
              entity_id: remote.harmony_hub
            data:
              command: Home
              device: 52840686
        clean_spot:
          - action: remote.send_command
            target:
              entity_id: remote.harmony_hub
            data:
              command: SpotCleaning
              device: 52840686
```

### 基于状态的吸尘器 - 自定义属性

此示例展示了如何添加自定义属性。

```yaml
template:
  - vacuum:
      - name: "Living Room Vacuum"
        state: "{{ states('sensor.vacuum_state') }}"
        start:
          action: script.vacuum_start
        attributes:
          status: >-
            {% if (states('sensor.robot_vacuum_robot_cleaner_movement') == "after" and states('sensor.robot_vacuum_robot_cleaner_cleaning_mode') == "stop")  %}
              Charging to Resume
            {% elif states('sensor.robot_vacuum_robot_cleaner_cleaning_mode') == "auto" %}
              Cleaning
            {% else %}
              Charging
            {% endif %}
```

## 热水器（Water heater）

模板热水器平台允许您创建热水器实体，使用模板定义状态，并使用脚本定义每个动作。

热水器实体可以在前端“辅助元素”部分创建，也可以通过 YAML 创建。

### UI 中的选项

{% configuration_basic %}
Name:
  description: 热水器的名称。
  required: true
Operation modes:
  description: 热水器支持的运行模式列表的模板，例如 `eco`、`electric` 或 `heat_pump`。
  required: true
Operation mode:
  description: 热水器当前运行模式的模板。结果必须是 **Operation modes** 之一。如果留空，热水器将假定为您上次选择的模式。
  required: false
Actions on set operation mode:
  description: 请求更改运行模式时运行的一个或多个动作。`operation_mode` 变量保存所请求的模式。
  required: true
Current temperature:
  description: 热水器当前水温的模板。
  required: false
Target temperature:
  description: 热水器目标温度的模板。需要 **Actions on set temperature**。
  required: false
Actions on set temperature:
  description: 请求更改目标温度时运行的一个或多个动作。`temperature` 变量保存所请求的温度，`operation_mode` 变量保存所请求的运行模式（如果提供了的话）。
  required: false
Away mode:
  description: 获取外出模式状态的模板。需要 **Actions on turn away mode on** 和 **Actions on turn away mode off**。您可以在 **Additional options** 下找到此选项。
  required: false
Actions on turn away mode on:
  description: 开启外出模式时运行的一个或多个动作。您可以在 **Additional options** 下找到此选项。
  required: false
Actions on turn away mode off:
  description: 关闭外出模式时运行的一个或多个动作。您可以在 **Additional options** 下找到此选项。
  required: false
Actions on turn on:
  description: 热水器开启时运行的一个或多个动作。
  required: false
Actions on turn off:
  description: 热水器关闭时运行的一个或多个动作。
  required: false
Temperature unit:
  description: 温度模板输出所使用的单位。可选 **°C**、**°F** 或 **K** 之一。
  required: false
Device:
  description: 要将此辅助元素附加到的现有设备。
  required: false
Availability:
  description: 获取实体可用状态的模板。您可以在 **Additional options** 下找到此选项。
  required: false
Minimum temperature:
  description: 可设置的最高目标温度中的最低值。您可以在 **Additional options** 下找到此选项。
  required: false
Maximum temperature:
  description: 可设置的最低目标温度中的最高值。您可以在 **Additional options** 下找到此选项。
  required: false
{% endconfiguration_basic %}

### YAML 中的选项

{% configuration water_heater %}
water_heater:
  description: 热水器实体列表
  required: true
  type: list
  keys:
    attributes:
      description: >
        定义实体属性的模板。以下属性不允许出现在 attributes 映射中：`away_mode`、`current_temperature`、`max_temp`、`min_temp`、`operation_list`、`operation_mode`、`target_temp_high`、`target_temp_low`、`target_temp_step`、`temperature` 和 `temperature_unit`。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及其对应的模板。
          required: true
          type: template
    away_mode:
      description: 定义获取热水器外出模式状态的模板。如果指定了 `away_mode`，则还必须指定 `turn_away_mode_on` 和 `turn_away_mode_off`。
      required: false
      type: template
      default: optimistic
    current_temperature:
      description: 定义获取当前水温的模板。
      required: false
      type: template
    max_temperature:
      description: 热水器的最高目标温度。单位由 `temperature_unit` 定义。
      required: false
      type: float
    min_temperature:
      description: 热水器的最低目标温度。单位由 `temperature_unit` 定义。
      required: false
      type: float
    operation_list:
      description: 定义获取支持的运行模式列表的模板。必须渲染为一个列表。
      required: true
      type: template
    operation_mode:
      description: 定义获取热水器当前运行模式的模板。必须渲染为 `operation_list` 中的一个值。
      required: false
      type: template
      default: optimistic
    optimistic:
      description: 定义热水器运行模式是否以乐观模式工作的标志。启用时，当通过 UI 或动作请求更改后，运行模式会立即更新，而无需等待 `operation_mode` 模板更新。禁用时，运行模式仅在该模板返回新值时才更新。
      required: false
      type: boolean
      default: "`true` if `operation_mode` is omitted, otherwise `false`."
    set_operation_mode:
      description: 定义设置运行模式的一个或多个动作。会接收变量 `operation_mode`。
      required: true
      type: action
    set_temperature:
      description: 定义设置目标温度的一个或多个动作。会接收变量 `temperature` 和 `operation_mode`。如果指定了 `target_temperature_step`，则 `temperature` 会四舍五入到最接近的 `target_temperature_step`。
      required: false
      type: action
    target_temperature:
      description: 定义获取热水器目标温度的模板。如果指定了 `target_temperature`，则还必须指定 `set_temperature`。
      required: false
      type: template
      default: optimistic
    target_temperature_step:
      description: 将 `target_temperature` 四舍五入到最接近的 `target_temperature_step`。必须是至少为 `0.1` 的数字。
      required: false
      type: float
    temperature_unit:
      description: "`current_temperature` 和 `target_temperature` 输出的单位。有效选项为 `°C`、`°F` 和 `K`。默认为您的 Home Assistant 安装所使用的单位制。"
      required: false
      type: string
    turn_away_mode_off:
      description: 定义关闭外出模式时运行的一个或多个动作。必须与 `turn_away_mode_on` 一起使用。
      required: inclusive
      type: action
    turn_away_mode_on:
      description: 定义开启外出模式时运行的一个或多个动作。必须与 `turn_away_mode_off` 一起使用。
      required: inclusive
      type: action
    turn_off:
      description: 定义热水器关闭时运行的一个或多个动作。必须与 `turn_on` 一起使用。
      required: inclusive
      type: action
    turn_on:
      description: 定义热水器开启时运行的一个或多个动作。必须与 `turn_off` 一起使用。
      required: inclusive
      type: action
{% endconfiguration %}

### YAML 示例
```yaml
# Example state-based configuration.yaml entry
template:
  - water_heater:
      - name: Boiler
        operation_list: "{{ ['eco', 'electric'] }}"
        operation_mode: "{{ states('input_select.boiler_mode') }}"
        set_operation_mode:
          - action: input_select.select_option
            target:
              entity_id: input_select.boiler_mode
            data:
              option: "{{ operation_mode }}"
        current_temperature: "{{ states('sensor.boiler_temperature') }}"
```

## 天气

模板天气平台允许您使用模板创建天气实体，以定义其状态和属性。

基于状态的天气实体模板可以在前端的辅助元素部分创建，也可以使用 YAML 创建。基于触发器的天气模板只能通过 YAML 创建。

### UI 中的选项

{% configuration_basic %}
Name:
  description: 天气实体的名称。
Condition:
  description: 获取当前天气状况的模板。它必须解析为 Home Assistant [可识别的天气状况](/home-assistant/integrations/weather/#condition-mapping)之一，否则状态将变为 `unknown`，并且不会显示在仪表盘上。
Humidity:
  description: 获取当前湿度的模板。
Temperature:
  description: 获取当前温度的模板。
Temperature unit:
  description: 温度模板输出所使用的单位。可选 **°C**、**°F** 或 **K**。
Forecast daily:
  description: 获取[每日预报数据](/home-assistant/integrations/template/#daily-weather-forecast)的模板。
Forecast hourly:
  description: 获取[每小时预报数据](/home-assistant/integrations/template/#hourly-weather-forecast)的模板。
Device:
  description: 要将此辅助元素附加到的现有设备。
Availability:
  description: 获取实体可用状态的模板。您可以在**附加选项**下找到此选项。
{% endconfiguration_basic %}

### YAML 中的选项

{% configuration weather %}
weather:
  description: 天气实体列表
  required: true
  type: list
  keys:
    apparent_temperature:
      description: 当前体感温度。
      required: false
      type: template
    attributes:
      description: >
        定义实体属性（attributes）的模板。以下属性不允许出现在 attributes 映射中：`temperature`、`apparent_temperature`、`dew_point`、`temperature_unit`、`humidity`、`ozone`、`cloud_coverage`、`uv_index`、`pressure`、`pressure_unit`、`wind_bearing`、`wind_gust_speed`、`wind_speed`、`wind_speed_unit`、`visibility`、`visibility_unit` 和 `precipitation_unit`。
      required: false
      type: [map, template]
      keys:
        "attribute: template":
          description: 属性及其对应的模板。
          required: true
          type: template
    attribution:
      description: 为天气数据的来源说明文本定义模板，例如数据提供方的名称。
      required: false
      type: template
    cloud_coverage:
      description: 当前云量。
      required: false
      type: template
    condition:
      description: 当前天气状况。它必须解析为 Home Assistant [可识别的天气状况](/home-assistant/integrations/weather/#condition-mapping)之一。
      required: true
      type: template
    dew_point:
      description: 当前露点。
      required: false
      type: template
    forecast_daily:
      description: 每日预报数据。
      required: false
      type: template
    forecast_hourly:
      description: 每小时预报数据。
      required: false
      type: template
    forecast_twice_daily:
      description: 每日两次预报数据。
      required: false
      type: template
    humidity:
      description: 当前湿度。
      required: true
      type: template
    ozone:
      description: 当前臭氧水平。
      required: false
      type: template
    precipitation_unit:
      description: 降水值的单位。有效选项为 km、mi、nmi、ft、m、cm、mm、in 和 yd。
      required: false
      type: string
    pressure:
      description: 当前气压。
      required: false
      type: template
    pressure_unit:
      description: "`pressure` 值的单位。有效选项为 mPa、Pa、hPa、kPa、bar、cbar、mbar、mmHg、inHg、inH₂O、psi 和 atm。"
      required: false
      type: string
    temperature:
      description: 当前温度。
      required: true
      type: template
    temperature_unit:
      description: "`temperature` 值的单位。有效选项为 °C、°F 和 K。"
      required: false
      type: string
    uv_index:
      description: 当前紫外线指数。
      required: false
      type: template
    visibility:
      description: 当前能见度。
      required: false
      type: template
    visibility_unit:
      description: "`visibility` 值的单位。有效选项为 km、mi、nmi、ft、m、cm、mm、in 和 yd。"
      required: false
      type: string
    wind_gust_speed:
      description: 当前阵风速度。
      required: false
      type: template
    wind_speed:
      description: 当前风速。
      required: false
      type: template
    wind_speed_unit:
      description: "`wind_speed` 值的单位。有效选项为 m/s、km/h、mph、kn、m/min、ft/s、in/s、mm/s、mm/d、mm/h、in/d、in/h 和蒲福风级（Beaufort）。"
      required: false
      type: string
    wind_bearing:
      description: 当前风向。
      required: false
      type: template

{% endconfiguration %}

### YAML 示例

```yaml
# Example state-based configuration.yaml entry
template:
  - weather:
      - name: "My Weather Station"
        condition: "{{ states('weather.my_region') }}"
        temperature: "{{ states('sensor.temperature') | float }}"
        temperature_unit: "°C"
        humidity: "{{ states('sensor.humidity') | float }}"
        forecast_daily: "{{ state_attr('weather.my_region', 'forecast_data') }}"
```

```yaml
# Example trigger-based configuration.yaml entry
template:
  - triggers:
      - trigger: state
        entity_id:
          - weather.my_region
          - sensor.temperature
          - sensor.humidity
    weather:
      - name: "My Weather Station"
        condition: "{{ states('weather.my_region') }}"
        temperature: "{{ states('sensor.temperature') | float }}"
        temperature_unit: "°C"
        humidity: "{{ states('sensor.humidity') | float }}"
        forecast_daily: "{{ state_attr('weather.my_region', 'forecast_data') }}"
```

### Condition

`condition` *必须*匹配 Home Assistant 定义的状况之一。请参阅[天气状况映射](/home-assistant/integrations/weather/#condition-mapping)。如果不匹配，状态将为 'unknown'，因此无法在仪表盘中使用。

### 天气预报数据

天气预报选项应返回一个字典列表，其中每个字典包含当前时间范围的[预报信息](/home-assistant/integrations/weather/#action-weatherget_forecasts)。每种预报类型的数据略有不同：`hourly`、`daily` 和 `twice_daily`。

#### 每小时天气预报

`hourly` 预报应包含 24 个字典，其中每个字典代表未来 24 小时内的特定一小时。`hourly` 数据应从当前小时开始，到该时刻 24 小时后结束。每个字典中的 `datetime` 应代表您本地时区中该小时的开始时间。

#### 每日天气预报

`daily` 预报应包含字典，其中每个字典代表所需时间范围内的特定一天。`daily` 数据应从今晚午夜开始，到所需时间范围的最后一天结束，每次递增 1 天。每个字典中的 `datetime` 应代表您本地时区中每晚的午夜时间。

#### 每日两次天气预报

`twice_daily` 预报应包含字典，其中每个字典代表所需时间范围内的特定 12 小时时段。`twice_daily` 应从最近的 12 小时时段开始，到所需时间范围的最后一个 12 小时时段结束。每个字典中的 `datetime` 应代表您本地时区中每天的午夜或正午。请注意，输出到 `twice_daily` 预报的每个字典中 `is_daytime` 是必需的。

### 基于触发器的天气 - 来自响应数据的天气预报

此示例演示了如何使用 `action` 调用[带响应数据的动作](/home-assistant/docs/automation/action/#action-response-data)，并在模板中使用该响应。

```yaml
template:
  - triggers:
      - trigger: time_pattern
        hours: /1
    actions:
      - action: weather.get_forecasts
        data:
          type: hourly
        target:
          entity_id: weather.home
        response_variable: hourly
    sensor:
      - name: Weather Forecast Hourly
        unique_id: weather_forecast_hourly
        state: "{{ now().isoformat() }}"
        attributes:
          forecast: "{{ hourly['weather.home'].forecast }}"
```

#### 视频教程

此视频教程讲解了如何设置一个基于触发器的模板，该模板使用动作来获取天气预报（降水量）。

<lite-youtube videoid="zrWqDjaRBf0" videotitle="How to create Action Template Sensors in Home Assistant" posterquality="maxresdefault"></lite-youtube>

## 合并多个模板实体

模板集成允许定义多个部分。

```yaml
# Example configuration.yaml entry with two sections
template:
  # Define state-based template entities
  - sensor:
      ...
  - binary_sensor:
      ...

  # Define trigger-based template entities
  - triggers:
      ...
    sensor:
      ...
    binary_sensor:
      ...
```

[trigger-doc]: /docs/automation/trigger

### 存储 webhook 信息的基于触发器的传感器和二进制传感器

模板实体可以使用任何自动化触发器来触发，包括 webhook 触发器。使用基于触发器的模板实体将此信息存储在模板实体中。

```yaml
template:
  - triggers:
      - trigger: webhook
        webhook_id: my-super-secret-webhook-id
    sensor:
      - name: "Webhook Temperature"
        state: "{{ trigger.json.temperature }}"
        unit_of_measurement: °C

      - name: "Webhook Humidity"
        state: "{{ trigger.json.humidity }}"
        unit_of_measurement: %

    binary_sensor:
      - name: "Motion"
        state: "{{ trigger.json.motion }}"
        device_class: motion
```

您可以使用以下 CURL 命令测试此触发器实体：

```bash
curl --header "Content-Type: application/json" \
  --request POST \
  --data '{"temperature": 5, "humidity": 34, "motion": true}' \
  http://homeassistant.local:8123/api/webhook/my-super-secret-webhook-id
```

## 模板和动作变量

基于状态和基于触发器的模板实体在其模板和动作中可以使用特殊的模板变量 `this`。`this` 变量是实体的当前[状态对象](/home-assistant/docs/configuration/state_object)，有助于在模板和动作中对实体的状态和属性进行[自引用](#self-referencing)。基于触发器的实体还提供[触发器数据](/home-assistant/docs/automation/trigger-data/)。

{% note %}
使用 `this` 进行自引用时，提供的是在渲染模板以计算新状态之前实体的状态和属性。换句话说，它包含的是先前的状态。
{% endnote %}

### 自引用

此示例演示了如何在模板中使用 `this` 变量进行自引用。

```yaml
template:
  - sensor:
      - name: test
        state: "{{ this.attributes.test | default('Value when missing') }}"
        # not: "{{ state_attr('sensor.test', 'test') }}"
        attributes:
          test: "{{ now() }}"
```

## 乐观模式

对于支持交互的模板实体，例如 `number`、`select`、`switch` 或 `light`，您可以通过将 `optimistic` 参数设置为 `true` 来启用乐观模式。如果您未设置 `optimistic`，当实体没有用于其状态的模板时，乐观模式会自动开启。对于大多数实体，这是 `state` 模板。对于气候（climate）实体，则是 `hvac_mode`。只有当窗帘（cover）既没有 `state` 也没有 `position` 时，才会自动进入乐观模式。这会影响您与实体交互时实体状态的更新方式：

- **禁用乐观模式时**：当您与实体交互（例如，在下拉菜单中选择新选项或设置新的数值）时，只有在 `state` 参数中定义的底层模板返回新值后，实体在 Home Assistant 中的状态才会更新。

- **启用乐观模式时**：当您与实体交互时，实体在 Home Assistant 中的状态会立即更新以反映您的更改，而无需等待 `state` 模板更新。这提供了更灵敏的 UI 体验，但如果底层动作失败或需要时间完成，则可能无法反映实际状态。

乐观模式在以下情况下特别有用：

- 底层系统不提供即时反馈
- 您想要更灵敏的 UI 体验
- 您确信动作会成功

禁用乐观模式时，您会获得更高的准确性，但 UI 可能不够灵敏，因为实体只有在底层系统确认后才会更新。

## 更新速率限制

当模板中存在实体且未定义触发器时，只要其中一个实体改变状态，模板就会重新渲染。为避免在 Home Assistant 中占用过多资源，如果观察到过多状态，则会自动应用速率限制。

{% tip %}
[定义一个触发器](#trigger-based-template-entities)可以避免速率限制，并更好地控制实体更新。
{% endtip %}

当 [`states`](/home-assistant/template-functions/states/) 在模板中单独使用以遍历系统上的所有状态时，只要访问了状态的任何部分，每次发生任何状态改变事件时模板都会重新渲染。当仅统计状态数量时，只有在系统中添加或移除状态时模板才会重新渲染。在拥有大量实体或每天有数十万次状态改变事件的繁忙系统上，模板的重新渲染次数可能会超出预期。

在下面的示例中，由于我们遍历所有可用实体，重新渲染被限制为每分钟一次：

```yaml
template:
  - binary_sensor:
      - name: "Has Unavailable States"
        state: "{{ states | selectattr('state', 'in', ['unavailable', 'unknown', 'none']) | list | count }}"
```

在下面的示例中，由于我们遍历单个域（sensor）中的所有实体，重新渲染被限制为每秒一次：

```yaml
template:
  - binary_sensor:
      - name: "Has Unavailable States"
        state: "{{ states.sensor | selectattr('state', 'in', ['unavailable', 'unknown', 'none']) | list | count }}"
```

如果模板访问系统上的每个状态，则会应用每分钟一次更新的速率限制。如果模板访问特定域下的所有状态，则会应用每秒一次更新的速率限制。如果模板仅访问特定状态、接收特定引用实体的更新事件，或使用了 `homeassistant.update_entity` 动作，则不会应用速率限制。

## 自动化模板触发器

自动化模板触发器在模板从 false 变为 true 时运行自动化。当您所需的条件无法用状态、数值状态或设备触发器表达时，它会很有用。

当模板渲染为 `true`、`yes`、`on`、`enable` 或非零数字时，它被视为 true。当它渲染为任何其他值时，则被视为 false。

{% example %}
trigger: |
  trigger: template
  value_template: "{{ is_state('device_tracker.paulus', 'home') }}"
  for:
    minutes: 5
{% endexample %}

Home Assistant 会跟踪模板中引用的实体，并在其中任一实体改变状态时重新评估模板。如果模板使用了时间，例如 `now()`，它也会在每分钟开始时进行评估。既不引用实体也不引用时间的模板不会被再次评估。

您可以使用 `for` 来要求模板在设定的时间内保持为 true。`for` 中的模板会在 `value_template` 变为 true 时进行评估。

{% note %}
`for` 选项在 Home Assistant 重启或自动化重新加载后不会保留。要在重启后保持时间目标，请将目标时间存储在 `input_datetime` 辅助元素中，并在您的自动化中使用该辅助元素。
{% endnote %}

## 注意事项

### 启动

如果您使用的平台状态在启动期间可能不可用，模板传感器（Template Sensor）可能会获得 `unknown` 状态。为避免这种情况，请在模板中使用 [`states()`](/home-assistant/template-functions/states/) 函数。例如，您应该将 {% raw %}`{{ states.sensor.moon.state }}`{% endraw %} 替换为以下等效写法，它在实体尚不可用时不会导致错误：{% raw %}`{{ states('sensor.moon') }}` {% endraw %}。在实体存在之前，它会返回 `unknown`。

[`is_state()`](/home-assistant/template-functions/is_state/) 函数也是如此。您应该将 {% raw %}`{{ states.switch.source.state == 'on' }}`{% endraw %} 替换为以下等效写法，它返回 `true` 或 `false` 而不是错误：

```yaml
{{ is_state('switch.source', 'on') }}
```

## 使用蓝图
如果您刚刚入门，对模板还不太熟悉，我们建议您从 {% term blueprint %} 模板实体开始。这些是由社区预先制作好的模板实体，您只需进行配置即可。

每个蓝图都包含创建单个模板实体的“配方”，但您可以基于同一个蓝图创建多个模板实体。

要基于蓝图创建您的第一个模板实体，请打开 `configuration.yaml` 文件并添加：

```yaml
# Example configuration.yaml template entity based on a blueprint located in config/blueprints/template/homeassistant/inverted_binary_sensor.yaml
template:
  - use_blueprint:
      path: homeassistant/inverted_binary_sensor.yaml # relative to config/blueprints/template/
      input:
        reference_entity: binary_sensor.foo
    name: Inverted foo
    unique_id: inverted_foo
```

如果您查看蓝图定义，会注意到它定义了一个输入（`reference_entity`），该输入需要一个 `binary_sensor` 实体 ID。当您基于该蓝图创建模板实体时，必须告诉它应使用您的哪个 `binary_sensor` 实体来填充该位置。

### 导入蓝图

Home Assistant 可以从 Home Assistant 论坛、GitHub 和 GitHub gist 导入蓝图。

1. 要导入蓝图，首先[找到一个您想导入的蓝图][blueprint-forums]。
   - 如果您只是想练习导入，可以使用这个 URL：

      ```text
      https://github.com/home-assistant/core/blob/dev/homeassistant/components/template/blueprints/inverted_binary_sensor.yaml
      ```

2. 下载该文件并将其放置在 `config/blueprints/template/<source or author>/<blueprint name>.yaml` 下
3. 使用与上面类似的配置，基于您刚导入的蓝图创建一个新的模板实体。
4. 确保填写所有必填的输入项。

现在该蓝图就可以用于创建模板实体了。

[blueprint-forums]: /get-blueprints

{% include integrations/actions.md %}

## 事件 `event_template_reloaded`

当模板实体被重新加载、实体因此可能发生变化时，会触发事件 `event_template_reloaded`。

此事件没有额外的数据。
