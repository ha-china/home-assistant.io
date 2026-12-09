---
title: "选择器"
description: "关于可用选择器的文档。"
---

选择器可用于指定蓝图（blueprint）输入接受哪些值。选择器还定义了该输入在用户界面中的显示方式。

例如，某些选择器可以显示一个开关按钮来打开或关闭某项功能，而另一些选择器可以筛选设备列表，只显示具有运动感应能力的设备。

为蓝图自动化输入设置合适的选择器，可以让蓝图在 UI 中更易于使用。

目前可用的选择器如下：

- [动作选择器](#action-selector)
- [应用选择器](#app-selector)
- [区域选择器](#area-selector)
- [属性选择器](#attribute-selector)
- [Assist 管道选择器](#assist-pipeline-selector)
- [备份位置选择器](#backup-location-selector)
- [布尔选择器](#boolean-selector)
- [Choose 选择器](#choose-selector)
- [色温选择器](#color-temperature-selector)
- [条件选择器](#condition-selector)
- [配置条目选择器](#config-entry-selector)
- [常量选择器](#constant-selector)
- [对话代理选择器](#conversation-agent-selector)
- [国家选择器](#country-selector)
- [日期选择器](#date-selector)
- [日期和时间选择器](#date--time-selector)
- [设备选择器](#device-selector)
- [设备类别选择器](#device-class-selector)
- [时长选择器](#duration-selector)
- [实体选择器](#entity-selector)
- [楼层选择器](#floor-selector)
- [图标选择器](#icon-selector)
- [标签选择器](#label-selector)
- [语言选择器](#language-selector)
- [位置选择器](#location-selector)
- [媒体选择器](#media-selector)
- [数字选择器](#number-selector)
- [对象选择器](#object-selector)
- [二维码选择器](#qr-code-selector)
- [RGB 颜色选择器](#rgb-color-selector)
- [Select 选择器](#select-selector)
- [状态选择器](#state-selector)
- [状态类别选择器](#state-class-selector)
- [统计选择器](#statistic-selector)
- [目标选择器](#target-selector)
- [模板选择器](#template-selector)
- [文本选择器](#text-selector)
- [主题选择器](#theme-selector)
- [时间选择器](#time-selector)
- [触发器选择器](#trigger-selector)
  - [示例 - 与现有触发器合并](#example---merging-with-existing-triggers)
- [计量单位选择器](#unit-of-measurement-selector)

每个选择器的交互式演示可以在 [Home Assistant 贡献者网站](https://contributors.home-assistant.io/design/components/selector/)上找到。

如果未定义选择器，则会显示一个单行文本输入框。

## 动作选择器

动作选择器允许你输入一个或多个动作序列。在用户界面上，将显示可视化自动化编辑器中的动作部分。输入的值将包含要执行的动作列表。

![动作选择器截图](/home-assistant/images/blueprints/selector-action.png)

此选择器没有其他选项；因此，它只有其键名。

```yaml
action:
```

此选择器的输出是一个动作列表。例如：

```yaml
# Example action selector output result
- action: scene.turn_on
  target:
    entity_id: scene.watching_movies
  metadata: {}
```

## 应用选择器

此选择器只能在 {% term "Home Assistant Operating System" %} 安装上使用。对于 {% term "Home Assistant Container" %} 安装，将显示错误。

应用选择器（以前称为加载项选择器）允许你输入应用的 slug。在用户界面上，它将列出所有已安装的 Home Assistant 应用，并使用所选应用的 slug。

![应用选择器截图](/home-assistant/images/blueprints/selector-apps.png)

此选择器没有其他选项；因此，它只有其键名。

```yaml
# Example app selector
app:
```

此选择器的输出是所选应用的 slug。
例如：`core_ssh`。

## 区域选择器

区域选择器显示一个区域查找器，可以根据选择器配置选择单个或多个区域。输入的值将是区域 ID，或区域 ID 列表，具体取决于 `multiple` 是否设置为 `true`。

区域选择器可以根据分配给这些区域的设备和实体的属性来筛选区域列表。例如，区域列表可以限制为具有由 [ZHA](/home-assistant/integrations/zha) 集成提供的实体的区域。

在其最基本的形式中，此选择器不需要任何选项，这将显示所有区域。

![区域选择器截图](/home-assistant/images/blueprints/selector-area.png)

```yaml
area:
```

{% configuration area %}
device:
  description: >
    当提供设备选项时，区域列表将被筛选为至少提供一个符合给定条件的设备的区域。可以是对象或对象列表。
  type: list
  required: false
  keys:
    integration:
      description: >
        可以设置为集成域名。将提供设备的区域列表限制为所设置的集成域名，例如
        [`zha`](/home-assistant/integrations/zha)。
      type: string
      required: false
    manufacturer:
      description: >
        设置后，它将提供设备的区域列表限制为所设置的制造商名称。
      type: string
      required: false
    model:
      description: >
        设置后，它将提供设备的区域列表限制为具有所设置型号的设备。
      type: string
      required: false
    model_id:
      description: >
        设置后，区域列表将限制为具有所设置型号 ID 的设备的区域。
      type: string
      required: false
entity:
  description: >
    当提供实体选项时，区域列表将被筛选为至少提供一个符合给定条件的实体的区域。可以是对象或对象列表。
  type: list
  required: false
  keys:
    integration:
      description: >
        可以设置为集成域名。将提供实体的区域列表限制为所设置的集成域名，例如
        [`zha`](/home-assistant/integrations/zha)。
      type: string
      required: false
    domain:
      description: >
        将提供特定[域名](/home-assistant/docs/configuration/entities_domains/#domains)实体的区域列表进行限制，
        例如 [`light`](/home-assistant/integrations/light) 或
        [`binary_sensor`](/home-assistant/integrations/binary_sensor)。可以是包含单个域名的字符串，或字符串域名列表，以限制选择范围。
      type: [string, list]
      required: false
    device_class:
      description: >
        将区域列表限制为具有特定[设备类别](/home-assistant/integrations/homeassistant/#device-class)实体的区域，例如 `motion` 或 `window`。可以是包含单个 device_class 的字符串，或字符串 device_class 列表，以限制选择范围。
      type: [device_class, list]
      required: false
    supported_features:
      description: >
        将区域列表限制为具有特定支持功能的实体的区域，例如 `light.LightEntityFeature.TRANSITION` 或 `climate.ClimateEntityFeature.TARGET_TEMPERATURE`。应为功能列表。
        有关每种实体类型支持的功能列表，请参阅[实体文档](https://contributors.home-assistant.io/core/entities/entity-class/)。
      type: list
      required: false
multiple:
  description: >
    允许选择多个区域。如果设置为 `true`，此选择器的结果值将是一个列表而不是单个字符串值。
  type: boolean
  default: false
  required: false
reorder:
  description: >
    允许对区域进行重新排序（仅在 `multiple` 设置为 `true` 时适用）。
  type: boolean
  default: false
  required: false
{% endconfiguration %}

此选择器的输出是区域 ID，或（当 `multiple` 设置为 `true` 时）区域 ID 列表。

```yaml
# Example area selector output result, when multiple is set to false
living_room

# Example area selector output result, when multiple is set to true
- living_room
- kitchen
```

### 区域选择器示例 <!-- omit from toc -->

一个区域选择器示例，仅显示提供一个或多个由 [ZHA](/home-assistant/integrations/zha) 集成提供的灯或开关的区域。

```yaml
area:
  entity:
    integration: zha
    domain:
      - light
      - switch
```

另一个示例使用区域选择器，仅显示提供一个或多个由 [deCONZ](/home-assistant/integrations/deconz) 集成提供的遥控器的区域。可以选择多个区域。

```yaml
area:
  multiple: true
  device:
    - integration: deconz
      manufacturer: IKEA of Sweden
      model: TRADFRI remote control
```

## 属性选择器

属性选择器显示来自所提供实体的状态属性列表，可以从中选择一个。

例如，这允许从灯实体中选择“Effect”（效果）属性，或从 `sun` 实体中选择“Next dawn”（下次黎明）属性。

![属性选择器截图](/home-assistant/images/blueprints/selector-attribute.png)

{% configuration attribute %}
entity_id:
  description: 可从中选择状态属性的实体 ID。
  type: string
  required: true
{% endconfiguration %}

此选择器的输出是所选属性的键（而不是前端显示的翻译后或美化的名称）。
例如：`next_dawn`。

## Assist 管道选择器

Assist 管道选择器显示所有可用的 Assist 管道（助手），可以从中选择一个。

![Assist 管道选择器截图](/home-assistant/images/blueprints/selector-assist-pipeline.png)

此选择器没有其他选项；因此，它只有其键名。

```yaml
assist_pipeline:
```

## 备份位置选择器

此选择器只能在带有 {% term "Home Assistant Operating System" %} 的安装上使用。对于 {% term "Home Assistant Container" %} 安装，将显示错误。

备份位置选择器显示备份可以存放的位置列表，具体取决于你在[存储](https://my.home-assistant.io/redirect/storage/)中配置的内容。

![Assist 管道选择器截图](/home-assistant/images/blueprints/selector-backup-location.png)

此选择器的输出是所选网络存储的名称。如果用户选择使用本地数据磁盘选项而不是已配置的网络存储位置之一，也可能是值 `/backup`。

```yaml
backup_location:
```

## 布尔选择器

布尔选择器显示一个开关，允许你打开或关闭所选选项。

![布尔选择器截图](/home-assistant/images/blueprints/selector-boolean.png)

布尔选择器适合为例如蓝图添加功能开关。

此选择器没有其他选项；因此，它只有其键名。

```yaml
boolean:
```

此选择器的输出在开关打开时为 `true`，否则为 `false`。

## Choose 选择器

Choose 选择器允许你为单个字段向用户呈现多个选择器，用户可以选择所需的选择器并使用该选择输入值。

![Choose 选择器截图](/home-assistant/images/blueprints/selector-choose.png)

```yaml
choose:
```
{% configuration choose %}
choices:
  description: >
    用于 choose 选项的选项字典。字典中的每个键代表一个选择器选项，键的字符串值将显示在选择器选择器中。每个条目本身又是另一个字典，包含一个必需的键 "selector"，该键的值是任何其他有效的选择器定义。
  type: map
  required: true
{% endconfiguration %}

Choose 选择器的输出是一个对象，其中包含一个名为 'active_choice' 的键，表示选择了哪个选择器，以及每个选择器选项对应的一个键，表示为该选项输入的值。

### Choose 选择器示例 <!-- omit from toc -->

一个 Choose 选择器示例，允许用户从下拉列表中选择图标，或输入任意模板。

```yaml
choose:
  choices:
    Icon:
      selector:
        icon: {}
    Template:
      selector:
        template: {}
```

按照此示例，如果用户在两个选择器中都输入了值，但在选中 'Icon' 选项的情况下提交，则输出可能是：

```yaml
active_choice: Icon
Icon: mdi:light
Template: "{{ something else }}"
```

## 色温选择器

色温选择器允许你使用滑块从渐变中选择色温。

![色温选择器截图](/home-assistant/images/blueprints/selector-color-temp.png)

```yaml
color_temp:
```

{% configuration color_temp %}
unit:
  description: 色温所选的单位。可以是 `kelvin` 或 `mired`。由于历史原因，默认为 `mired`。
  type: string
  required: false
  default: mired
min:
  description: 所选单位下的最小色温。
  type: integer
  default: 2700 for kelvin 153 for mired
  required: false
max:
  description: 所选单位下的最大色温。
  type: integer
  default: 6500 for kelvin 500 for mired
  required: false
{% endconfiguration %}

当 `unit` 为 `kelvin` 时，`min` 和 `max` 是默认的滑块边界。当没有目标实体报告 `min_color_temp_kelvin` 和 `max_color_temp_kelvin` 时，它们将生效。否则，滑块将使用这些实体报告的范围。

此选择器的输出是表示所选单位下所选色温的数字。

## 条件选择器

条件选择器允许你输入一个或多个条件。在用户界面上，将显示自动化编辑器中的条件部分。输入的值将包含一个条件列表。

![条件选择器截图](/home-assistant/images/blueprints/selector-condition.png)

此选择器没有其他选项；因此，它只有其键名。

```yaml
condition:
```

此选择器的输出是一个条件列表。例如：

```yaml
# Example condition selector output result
- condition: numeric_state
  entity_id: "sensor.outside_temperature"
  below: 20
```

## 配置条目选择器

配置条目选择器允许你选择一个集成配置条目。该选择器返回所选集成配置条目的条目 ID。

![配置条目选择器截图](/home-assistant/images/blueprints/selector-config-entry.png)

```yaml
config_entry:
```

{% configuration config_entry %}
integration:
  description: 将可选配置条目的列表限制为单个集成域名。
  type: string
  required: false
{% endconfiguration %}

此选择器的输出是配置条目的条目 ID，例如 `6b68b250388cbe0d620c92dd3acc93ec`。

## 常量选择器
常量选择器（constant selector）在用于可选设置时，会显示一个开关，允许您启用所选选项。
这类似于[布尔选择器](#boolean-selector)，区别在于常量选择器在未启用时没有值。

{% note %}
常量选择器仅在可以选择器设为可选的上下文中才有用，例如动作（action）模式或脚本字段。不建议在蓝图中使用，因为蓝图没有可选输入，因此该选择器无法切换。
{% endnote %}

![常量选择器截图](/home-assistant/images/blueprints/selector-constant.png)

必须配置该选择器的值，还可以选择配置一个标签。

```yaml
constant:
  value: true
  label: Enabled
```

该选择器的输出在开关打开时为配置的值，否则没有输出。

## 对话代理选择器

对话代理选择器允许选择一个对话代理（conversation agent）。

![对话代理选择器截图](/home-assistant/images/blueprints/selector-conversation-agent.png)

该选择器有 1 个选项：`language`。它会根据语言筛选显示的对话代理。

```yaml
conversation_agent:
  language: en
```

{% configuration conversation_agent %}
language:
  description: 将对话代理列表限制为支持指定语言的对话代理。
  type: string
  required: false
{% endconfiguration %}

该选择器的输出是对话代理的 ID。


## 国家选择器

国家选择器允许用户从国家列表中选择一个国家。

![国家选择器截图](/home-assistant/images/blueprints/country_selector.png)

```yaml
country:
```

{% configuration entity %}
countries:
  description: 可供选择的国家列表，应为 ISO 3166 国家代码。
  type: list
  default: Home Assistant 前端中可用的国家
  required: false
no_sort:
  description: >
    是否按名称对选项排序；如果设置为 true，则保持所提供国家的顺序。
  type: boolean
  default: false
  required: false
{% endconfiguration %}

该选择器的输出是一个 ISO 3166 国家代码。

## 日期选择器

日期选择器显示一个日期输入，允许您指定一个日期。

![日期选择器截图](/home-assistant/images/blueprints/selector-date.png)

该选择器没有其他选项；因此它只有其键。

```yaml
date:
```

该选择器的输出将包含“年-月-日”（`YYYY-MM-DD`）格式的日期，例如 `2022-02-22`。

## 日期和时间选择器

日期选择器显示一个日期和时间输入，允许您指定一个带有具体时间的日期。

![日期和时间选择器截图](/home-assistant/images/blueprints/selector-datetime.png)

该选择器没有其他选项；因此它只有其键。

```yaml
datetime:
```

该选择器的输出将包含“年-月-日”（`YYYY-MM-DD`）格式的日期和 24 小时制的时间，例如：`2022-02-22 13:30:00`。

## 设备选择器

设备选择器显示一个设备查找器，可以根据选择器配置选择单个或多个设备。输入的值将包含设备 ID 或设备 ID 列表，具体取决于 `multiple` 是否设置为 `true`。

设备选择器可以根据设备的制造商、型号或型号 ID、设备提供的实体，或提供设备的集成域（domain）来筛选设备列表。

![设备选择器截图](/home-assistant/images/blueprints/selector-device.png)

在其最基本的形式中，该选择器不需要任何选项，此时将显示所有设备。

```yaml
device:
```

{% configuration device %}
entity:
  description: >
    当提供实体选项时，设备列表将被筛选为至少提供一个符合给定条件的实体的设备。
    可以是对象或对象列表。
  type: list
  required: false
  keys:
    integration:
      description: >
        可以设置为集成域。将提供实体的设备列表限制为所设置集成域的设备，例如
        [`zha`](/home-assistant/integrations/zha)。
      type: string
      required: false
    domain:
      description: >
        将提供某种[域](/home-assistant/docs/configuration/entities_domains/#domains)实体的设备列表进行限制，例如
        [`light`](/home-assistant/integrations/light) 或
        [`binary_sensor`](/home-assistant/integrations/binary_sensor)。可以是包含单个域的字符串，
        或用于限制选择的字符串域列表。
      type: string
      required: false
    device_class:
      description: >
        将设备列表限制为具有某种[设备类别](/home-assistant/integrations/homeassistant/#device-class)实体的设备，例如 `motion` 或 `window`。可以是包含单个 device_class 的字符串，
        或用于限制选择的字符串 device_class 列表。
      type: [device_class, list]
      required: false
    supported_features:
      description: >
        将设备列表限制为具有某种受支持功能实体的设备，例如 `light.LightEntityFeature.TRANSITION` 或 `climate.ClimateEntityFeature.TARGET_TEMPERATURE`。应为功能列表。
        有关每种实体类型受支持功能的列表，请参阅[实体文档](https://contributors.home-assistant.io/core/entities/entity-class/)。
      type: list
      required: false
filter:
  description: >
    当提供筛选选项时，设备列表将被筛选为至少提供一个符合给定条件的实体的设备。
    可以是对象或对象列表。
  type: list
  required: false
  keys:
    integration:
      description: >
        可以设置为集成域。将设备列表限制为所设置集成域提供的设备。
      type: string
      required: false
    manufacturer:
      description: >
        设置后，将设备列表限制为所设置制造商名称提供的设备。
      type: string
      required: false
    model:
      description: >
        设置后，将设备列表限制为具有所设置型号的设备。
      type: string
      required: false
    model_id:
      description: >
        设置后，设备列表将限制为具有所设置型号 ID 的设备。
      type: string
      required: false
multiple:
  description: >
    允许选择多个设备。如果设置为 `true`，该选择器的结果值将是一个列表，而不是单个字符串值。
  type: boolean
  default: false
  required: false
{% endconfiguration %}

该选择器的输出是设备 ID，或（当 `multiple` 设置为 `true` 时）设备 ID 列表。

```yaml
# Example device selector output result, when multiple is set to false
faadde5365842003e8ca55267fe9d1f4

# Example device selector output result, when multiple is set to true
- faadde5365842003e8ca55267fe9d1f4
- 3da77cb054352848b9544d40e19de562
```

### 设备选择器示例 <!-- omit from toc -->

一个实体选择器示例，它只显示满足以下条件的设备：

- 由 [deCONZ](/home-assistant/integrations/deconz) 集成提供。
- 是型号为 RWL021 的 Philips Hue 遥控器。
- 提供电量[传感器](/home-assistant/integrations/sensor)。

它在 YAML 中的样子如下：

```yaml
device:
  filter:
    - integration: deconz
      manufacturer: Philips
      model: RWL021
  entity:
    - domain: sensor
      device_class: battery
```

## 设备类别选择器

设备类别选择器允许您选择一个或多个设备类别。
该选择器返回单个设备类别，或（当 `multiple` 设置为 `true` 时）设备类别列表。

![设备类别选择器截图](/home-assistant/images/blueprints/selector-device-class.png)

该选择器要求配置一个支持 `device_class` 属性的实体域，例如 `sensor`。

```yaml
device_class:
  domain: "sensor"
```

{% configuration device_class %}
domain:
  description: >
    用于选择设备类别的[域](/home-assistant/docs/configuration/entities_domains/#domains)，
    例如 [`sensor`](/home-assistant/integrations/sensor) 或
    [`binary_sensor`](/home-assistant/integrations/binary_sensor)。该域必须支持 `device_class` 属性。
  type: string
  required: true
multiple:
  description: >
    允许选择多个设备。如果设置为 `true`，该选择器的结果值将是一个列表，而不是单个字符串值。
  type: boolean
  default: false
  required: false
context:
  description: >
    根据同一蓝图或表单中另一个输入的值来限制可选的设备类别。每个键对应该输入的名称。
  type: map
  required: false
  keys:
    filter_unit_of_measurement:
      description: >
        使用[测量单位选择器](#unit-of-measurement-selector)的输入名称。
        不支持所选单位的设备类别将列在最后且无法选择。如果恰好只有一个设备类别支持该单位
        且尚未选择任何设备类别，则会自动选中它。
      type: string
      required: false
{% endconfiguration %}

该选择器的输出是设备类别，或（当 `multiple` 设置为 `true` 时）设备类别列表。

```yaml
# Example device class selector output result, when multiple is set to false
temperature

# Example device class selector output result, when multiple is set to true
- temperature
- humidity
```

## 时长选择器

时长选择器允许您选择一个时间时长。
例如，这对于延迟或偏移量会很有帮助。

![时长选择器截图](/home-assistant/images/blueprints/selector-duration.png)

```yaml
duration:
```

{% configuration attribute %}
enable_day:
  description: 当为 `true` 时，时长选择器将允许选择天数。
  type: boolean
  default: false
  required: false
enable_second:
  description: 当为 `true` 时，时长选择器将允许选择秒数。
  type: boolean
  default: true
  required: false
enable_millisecond:
  description: 当为 `true` 时，时长选择器将允许选择毫秒数。
  type: boolean
  default: false
  required: false
mode:
  description: "时长是否可以为负。`positive` 只允许输入正时长。`signed` 提供一个选择器，显示可以双向变化的值，例如时间校正。`offset` 允许您在**无偏移**、**之前**和**之后**之间选择，然后输入时长。偏移适合相对于某个事件的时间，例如日出或日历事件的开始。"
  type: string
  default: positive
  required: false
{% endconfiguration %}

该选择器的输出是用户所选时间值的映射。
例如：

```yaml
days: 1 # Only when enable_day is set to true
hours: 12
minutes: 30
seconds: 15 # Only when enable_second is set to true (default)
milliseconds: 500 # Only when enable_millisecond was set to true
```

在 `signed` 和 `offset` 模式下，负时长或事件之前的偏移量为负值。选择**无偏移**将得到零时长。

```yaml
# Example output for 30 minutes before the event
hours: 0
minutes: -30
seconds: 0
```

## 实体选择器

实体选择器显示一个实体查找器，可以根据选择器配置选择单个实体或实体列表。输入的值将包含实体 ID 或实体 ID 列表，具体取决于 `multiple` 是否设置为 `true`。

实体选择器可以根据实体所属设备的制造商、型号或型号 ID、设备类别、实体的域，或提供实体的域来筛选实体列表。

![实体选择器截图](/home-assistant/images/blueprints/selector-entity.png)

在其最基本的形式中，该选择器不需要任何选项，此时将显示所有实体。

```yaml
entity:
```

{% configuration entity %}
exclude_entities:
  description: 要从可选列表中排除的实体 ID 列表。
  type: list
  required: false
include_entities:
  description: 将可选列表限制为的实体 ID 列表。
  type: list
  required: false
filter:
  description: >
    当提供筛选选项时，实体将被限制为至少符合给定条件的实体。可以是对象或对象列表。
  type: list
  required: false
  keys:
    integration:
      description: >
        可以设置为集成域。将实体列表限制为所设置集成域提供的实体，例如
        [`matter`](/home-assistant/integrations/matter)。实体与其所属设备可以由不同的集成提供，因此此选项仅按实体的集成进行筛选。要按设备的集成进行筛选，请改用
        `device` 下的 `integration` 选项。
      type: string
      required: false
    device:
      description: >
        按实体所属设备的属性筛选实体。
      type: map
      required: false
      keys:
        integration:
          description: >
            可以设置为集成域。将实体列表限制为属于所设置集成域提供的设备的实体，例如
            [`hue`](/home-assistant/integrations/hue)。这按提供设备的集成进行筛选，该集成可能与提供实体本身的集成不同。
          type: string
          required: false
        manufacturer:
          description: >
            设置后，将实体列表限制为属于所设置制造商名称提供的设备的实体。
          type: string
          required: false
        model:
          description: >
            设置后，将实体列表限制为属于具有所设置型号的设备的实体。
          type: string
          required: false
        model_id:
          description: >
            设置后，实体列表将限制为属于具有所设置型号 ID 的设备的实体。
          type: string
          required: false
    domain:
      description: >
        将实体列表限制为某种[域](/home-assistant/docs/configuration/entities_domains/#domains)的实体，例如
        [`light`](/home-assistant/integrations/light) 或
        [`binary_sensor`](/home-assistant/integrations/binary_sensor)。可以是包含单个域的字符串，
        或用于限制选择的字符串域列表。
      type: [string, list]
      required: false
    device_class:
      description: >
        将实体列表限制为具有某种[设备类别](/home-assistant/integrations/homeassistant/#device-class)的实体，
        例如 `motion` 或 `window`。可以是包含单个 device_class 的字符串，
        或用于限制选择的字符串 device_class 列表。
      type: [device_class, list]
      required: false
    supported_features:
      description: >
        将实体列表限制为具有某种受支持功能的实体，例如 `light.LightEntityFeature.TRANSITION` 或 `climate.ClimateEntityFeature.TARGET_TEMPERATURE`。应为功能列表。
      type: list
      required: false
multiple:
  description: >
    允许选择多个实体。如果设置为 `true`，该选择器的结果值将是一个列表，而不是单个字符串值。
  type: boolean
  default: false
  required: false
reorder:
  description: >
    允许对实体重新排序（仅在 `multiple` 设置为 `true` 时适用）。
  type: boolean
  default: false
  required: false
{% endconfiguration %}

该选择器的输出是实体 ID，或（当 `multiple` 设置为 `true` 时）实体 ID 列表。

```yaml
# Example entity selector output result, when multiple is set to false
light.living_room

# Example entity selector output result, when multiple is set to true
- light.living_room
- light.kitchen
```

### 实体选择器示例 <!-- omit from toc -->
一个实体选择器示例，仅显示满足以下条件的实体：

- 由 [Hue](/home-assistant/integrations/hue) 集成提供。
- 来自 [Binary sensor](/home-assistant/integrations/binary_sensor) 域。
- 已将自身呈现为运动设备类别的设备。
- 允许选择一个或多个实体。

它在 YAML 中的样子如下：

```yaml
entity:
  multiple: true
  filter:
    - integration: hue
      domain: binary_sensor
      device_class: motion
```

{% tip %}
对于可以通过多个集成（如 Matter 或 Zigbee）连接的设备，集成过滤器并不可靠。
要可靠地定位特定硬件，请将该过滤器与
`device.manufacturer`、`device.model` 或 `device.model_id` 结合使用。
{% endtip %}

使用设备过滤器筛选特定设备：

```yaml
entity:
  multiple: true
  filter:
    - device:
        manufacturer: IKEA of Sweden
        model: BILRESA dual button
```

## 楼层选择器

楼层选择器显示一个楼层查找器，可以根据选择器配置选择楼层。输入的值将是楼层 ID。如果 `multiple` 设置为 `true`，则值是楼层 ID 的列表。

楼层选择器可以根据分配给这些楼层上区域的设备和实体的属性来筛选楼层列表。
例如，楼层列表可以限制为根据实体所在区域、由 [ZHA](/home-assistant/integrations/zha) 集成提供实体的楼层。

在其最基本的形式中，此选择器不需要任何选项。
它将显示所有楼层。

![楼层选择器截图](/home-assistant/images/blueprints/selector-floor.png)

```yaml
floor:
```

{% configuration floor %}
device:
  description: >
    当提供设备选项时，楼层列表将被筛选为至少拥有一个符合给定条件的设备的楼层。可以是对象或对象列表。
  type: list
  required: false
  keys:
    integration:
      description: >
        可以设置为集成域。将楼层列表限制为拥有此集成域设备的楼层。例如，
        [`zha`](/home-assistant/integrations/zha)。
      type: string
      required: false
    manufacturer:
      description: >
        设置后，列表仅包含拥有所设置制造商名称设备的楼层。
      type: string
      required: false
    model:
      description: >
        设置后，列表仅包含拥有所设置型号设备的楼层。
      type: string
      required: false
    model_id:
      description: >
        设置后，列表仅包含拥有所设置型号 ID 设备的楼层。
      type: string
      required: false
entity:
  description: >
    当提供实体选项时，列表仅包含至少拥有一个符合给定条件的实体的楼层。可以是对象或对象列表。
  type: list
  required: false
  keys:
    integration:
      description: >
        可以设置为集成域。将楼层列表限制为拥有所设置集成域实体的楼层。例如，
        [`zha`](/home-assistant/integrations/zha)。
      type: string
      required: false
    domain:
      description: >
        设置后，列表仅包含拥有特定[域](/home-assistant/docs/configuration/entities_domains/#domains)实体的楼层，
        例如 [`light`](/home-assistant/integrations/light) 或
        [`binary_sensor`](/home-assistant/integrations/binary_sensor)。可以是包含单个域的字符串，
        或用于限制选择的字符串域列表。
      type: [string, list]
      required: false
    device_class:
      description: >
        设置后，列表仅包含拥有特定[设备类别](/home-assistant/integrations/homeassistant/#device-class)实体的楼层，例如 `motion` 或 `window`。可以是包含单个 device_class 的字符串，
        或用于限制选择的字符串 device_class 列表。
      type: [device_class, list]
      required: false
    supported_features:
      description: >
        设置后，列表仅包含拥有特定受支持功能实体的楼层，例如 `light.LightEntityFeature.TRANSITION`
        或 `climate.ClimateEntityFeature.TARGET_TEMPERATURE`。应为功能列表。
      type: list
      required: false
multiple:
  description: >
    允许选择多个楼层。如果设置为 `true`，此选择器的结果值将是列表而不是单个字符串值。
  type: boolean
  default: false
  required: false
{% endconfiguration %}

此选择器的输出是楼层 ID，或（当 `multiple` 设置为
`true` 时）楼层 ID 列表。

```yaml
# Example floor selector output result, when multiple is set to false
first_floor

# Example floor selector output result, when multiple is set to true
- first_floor
- second_floor
```

### 楼层选择器示例 <!-- omit from toc -->

一个楼层选择器示例，仅显示拥有一个或多个由 [ZHA](/home-assistant/integrations/zha) 集成提供的灯或开关的楼层。

```yaml
floor:
  entity:
    integration: zha
    domain:
      - light
      - switch
```

另一个使用楼层选择器的示例，仅显示拥有一个或多个由 [deCONZ](/home-assistant/integrations/deconz)
集成提供的遥控器的楼层。可以选择多个楼层。

```yaml
floor:
  multiple: true
  device:
    - integration: deconz
      manufacturer: IKEA of Sweden
      model: TRADFRI remote control
```

## 图标选择器

图标选择器显示一个图标选择器，允许您选择一个图标。

```yaml
icon:
```

{% configuration entity %}
placeholder:
  description: 未选择图标时显示的占位图标。
  type: string
  required: false
{% endconfiguration %}

此选择器的输出是一个包含所选图标的字符串，
例如：`mdi:bell`。

## 标签选择器

标签选择器显示一个标签查找器，可以选择标签。输入的值是标签 ID。如果 `multiple` 设置为 `true`，则值是标签 ID 的列表。

![标签选择器截图](/home-assistant/images/blueprints/selector-label.png)

在其最基本的形式中，此选择器不需要任何选项。
它将显示所有标签。

```yaml
label:
```

{% configuration text %}
multiple:
  description: >
    允许选择多个标签。如果设置为 `true`，此选择器的结果值将是列表而不是单个字符串值。
  type: boolean
  default: false
  required: false
{% endconfiguration %}

此选择器的输出是标签 ID，或（当 `multiple` 设置为
`true` 时）标签 ID 列表。

```yaml
# Example label selector output result, when multiple is set to false
energy_saving

# Example label selector output result, when multiple is set to true
- energy_saving
- christmas_decorations
```

## 语言选择器

语言选择器允许用户从语言列表中选择一种语言。

![语言选择器截图](/home-assistant/images/blueprints/selector-language.png)

```yaml
language:
```

{% configuration entity %}
languages:
  description: 可供选择的语言列表，应为 RFC 5646 语言代码。
  type: list
  default: Home Assistant 前端中可用的语言
  required: false
native_name:
  description: >
    语言的名称应以用户的语言显示，还是以语言本身显示。
  type: boolean
  default: false
  required: false
no_sort:
  description: >
    选项是否按名称排序，如果设置为 true，则保持所提供语言的顺序。
  type: boolean
  default: false
  required: false
{% endconfiguration %}

此选择器的输出是一个 RFC 5646 语言代码。

## 位置选择器

位置选择器允许用户从地图上选择一个位置，并返回匹配的经纬度坐标。它还支持选择位置的半径。

![位置选择器截图](/home-assistant/images/blueprints/selector-location.png)

```yaml
location:
```

{% configuration entity %}
icon:
  description: 在地图上显示的可选图标。
  type: string
  required: false
radius:
  description: >
    允许选择位置的半径。如果启用，半径将以米为单位返回。
  type: boolean
  default: false
  required: false
{% endconfiguration %}

此选择器的输出是一个映射，包含所选位置的纬度和经度，以及（如果启用）半径。
例如：

```yaml
latitude: 50.935
longitude: 6.95
radius: 500 # Only provided when radius was set to true.
```

## 媒体选择器

媒体选择器是一个强大的选择器，允许用户轻松选择要在媒体设备上播放的媒体。媒体可以是很多东西，例如摄像头、本地媒体、文本转语音、Home Assistant 仪表盘等等。

系统会提示您选择用于播放媒体的设备。一旦选择了设备，媒体选择器将仅显示适合该设备的媒体。

![媒体选择器截图](/home-assistant/images/blueprints/selector-media.png)

要让用户选择媒体设备和合适的媒体，您可以使用不带任何选项的媒体选择器：

```yaml
media:
```

您还可以使用带有可选 `accept` 过滤器的媒体选择器，以限制可以选择的媒体类型。用户将不会被要求选择设备。

```yaml
media:
  accept:
    - image/*
```

当设置了 `accept` 时，您还可以设置 `image_upload`，让用户从其设备上传图片，而不是浏览 Home Assistant 已有的媒体。上传的图片由 Home Assistant 存储并自动选中，用户可以清除其选择以上传其他图片。

```yaml
media:
  accept:
    - image/*
  image_upload: true
```

{% configuration media %}
accept:
  description: >
    允许用户选择的媒体类型列表。
  type: list
  required: false
image_upload:
  description: >
    显示上传字段而不是媒体浏览器，允许用户从其设备上传图片。需要非空的 `accept`。
  type: boolean
  required: false
  default: false
multiple:
  description: >
    允许选择多个媒体项。如果设置为 `true`，此选择器的结果值将是列表而不是单个对象。
  type: boolean
  default: false
  required: false
{% endconfiguration %}

媒体选择器的输出是一个映射或映射列表，包含有关所选媒体设备和所选要播放媒体的信息。还有元数据，它由前端使用，不应在后端使用。

输出示例：

```yaml
entity_id: media_player.living_room
media_content_id: media-source://tts/cloud?message=TTS+Message&language=en-US
media_content_type: provider
metadata:
  title: TTS Message
  thumbnail: https://brands.home-assistant.io/_/cloud/logo.png
  media_class: app
  children_media_class: null
  navigateIds:
    - {}
    - media_content_type: app
      media_content_id: media-source://tts
    - media_content_type: provider
      media_content_id: >-
        media-source://tts/cloud?message=TTS+Message&language=en-US
```

使用 accept 过滤器时的输出示例。请注意，`entity_id` 不存在：

```yaml
media_content_id: media-source://tts/cloud?message=TTS+Message&language=en-US
media_content_type: provider
metadata:
  title: TTS Message
  thumbnail: https://brands.home-assistant.io/_/cloud/logo.png
  media_class: app
  children_media_class: null
  navigateIds:
    - {}
    - media_content_type: app
      media_content_id: media-source://tts
    - media_content_type: provider
      media_content_id: >-
        media-source://tts/cloud?message=TTS+Message&language=en-US
```

当 `multiple` 设置为 `true` 时的输出示例（媒体对象列表）：

```yaml
- media_content_id: media-source://media_source/local/image1.jpg
  media_content_type: image/jpeg
  metadata:
    title: image1.jpg
- media_content_id: media-source://media_source/local/image2.jpg
  media_content_type: image/jpeg
  metadata:
    title: image2.jpg
```


## 数字选择器

数字选择器显示数字输入或滑块输入，允许用户指定一个数值。输入的值将包含所选的值。

![数字选择器截图](/home-assistant/images/blueprints/selector-number.png)

在用户界面上，输入可以是滑块模式或数字模式。
两种模式都通过最小值和最大值限制用户输入，并且可以带有计量单位。

在其最基本的形式中，此选择器需要最小值和最大值：

```yaml
number:
  min: 0
  max: 100
```

{% configuration number %}
min:
  description: 用户可设置的最小数字值。
  type: [integer, float]
  required: false
max:
  description: 用户可设置的最大数字值。
  type: [integer, float]
  required: false
step:
  description: 数字值的步长。设置为 `"any"` 以允许任何数字。
  type: [integer, float, "any"]
  required: false
  default: 1
unit_of_measurement:
  description: 数字值所使用的计量单位。
  type: string
  required: false
mode:
  description: 可以是 `box` 或 `slider` 模式。
  type: string
  required: false
  default: 设置了 min 和 max 时为 slider，否则为 box
translation_key:
  description: >
    允许使用集成提供的翻译，其中 `translation_key`
    是提供 unit_of_measurement 字符串翻译的翻译键。有关更多信息，请参阅
    [后端本地化](https://contributors.home-assistant.io/core/integrations/translations/#selectors)
    文档。
  type: string
  required: false
{% endconfiguration %}

此选择器的输出是一个数字，例如：`42`

### 数字选择器示例 <!-- omit from toc -->

一个数字选择器示例，允许用户在常规数字输入框中直接输入百分比。

```yaml
number:
  min: 0
  max: 100
  unit_of_measurement: "%"
```

此示例的一个更具视觉效果的变体可以使用滑块实现。
这对于允许用户选择灯光的亮度级别等场景很有帮助。此外，此示例以 10% 的增量步长更改亮度。

```yaml
number:
  min: 0
  max: 100
  step: 10
  unit_of_measurement: "%"
  mode: slider
```

## 对象选择器

对象选择器可用于以 YAML 形式输入任意数据。这对于包含动作数据的列表和字典等很有用。输入的值将包含所提供的数据。

在不带选项使用时，选择器将接受任何有效的 YAML 内容，例如对象、数组、字符串或其他 YAML 类型。输入框显示为带有语法高亮的编辑器。

![对象选择器截图](/home-assistant/images/blueprints/selector-object.png)

```yaml
object:
```

当指定了 `fields` 使用时，选择器将通过显示表单强制对象采用此格式。

![对象选择器截图](/home-assistant/images/blueprints/selector-object-schema.png)

```yaml
object:
  label_field: name
  description_field: percentage
  multiple: true
  fields:
    name:
      label: Name
      selector:
        text:
    percentage:
      label: Percentage
      selector:
        number:
          unit_of_measurement: "%"
```

此选择器的输出是一个 YAML 对象。

{% configuration object %}
fields:
  description: >
    对象的字段列表。
  type: map
  required: false
  keys:
    default:
      description: 添加新对象时用于预填充此字段的值。
      required: false
      type: any
    label:
      description: 字段的标签
      required: false
      type: string
    required:
      description: 如果设置为 true，则该字段必须存在。
      required: false
      default: false
      type: boolean
    selector:
      description: 用于此字段的选择器。可以是任何可用的选择器。
      required: true
      type: string
label_field:
  description: >
    用作标签的字段。默认情况下，它将是定义的第一个字段。此选项仅在使用 `fields` 选项时使用。
  type: string
  required: false
description_field:
  description: >
    用作描述的字段。此选项仅在使用 `fields` 选项时使用。
  type: string
  required: false
translation_key:
  description: >
    允许使用集成提供的翻译，其中 `translation_key`
    是提供选择器选项字符串翻译的翻译键。有关更多信息，请参阅
    [后端本地化](https://contributors.home-assistant.io/core/integrations/translations/#selectors)
    文档。
  type: string
  required: false
multiple:
  description: >
    允许添加多个对象。如果设置为 `true`，此选择器的结果值将是列表而不是单个 YAML 对象。此选项仅在使用 `fields` 选项时使用。
  type: boolean
  required: false
  default: false
{% endconfiguration %}

## 二维码选择器
QR 码选择器会显示一个 QR 码。它没有返回值。

![QR 码选择器截图](/home-assistant/images/blueprints/selector-qr-code.png)

必须配置 QR 码的数据，此外还可以选择设置缩放比例和纠错级别。
缩放比例可以让 QR 码变大或变小。

{% configuration qr_code %}
data:
  description: 应在 QR 码中表示的数据。
  type: any
  required: true
scale:
  description: 要使用的缩放因子，这会让 QR 码变大或变小。
  type: integer
  required: false
  default: 4
error_correction_level:
  description: QR 码的纠错级别，纠错级别越高，即使 QR 码缺少部分内容也仍然可以被扫描。可以是 "low"、"medium"、"quartile" 或 "high"。
  type: string
  required: false
  default: medium
{% endconfiguration %}

```yaml
qr_code:
  data: "https://home-assistant.io"
  scale: 5
  error_correction_level: quartile
```

## RGB 颜色选择器

RGB 颜色选择器允许您从用户界面的颜色选择器中选择一种颜色，并返回 RGB 颜色值。

![RGB 颜色选择器截图](/home-assistant/images/blueprints/selector-color-rgb.png)

```yaml
color_rgb:
```

此选择器没有其他选项；因此，它只有其键。

此选择器的输出是一个包含三个（RGB）颜色值的列表，例如：`[255, 0, 0]`。

## Select 选择器

select 选择器显示一个可用选项列表，用户可以从中选择。输入的值包含所选选项的值。一次只能选择一个选项。

![select 选择器截图](/home-assistant/images/blueprints/selector-select.png)

此选择器需要一个用户可以从中选择的选项列表。

```yaml
select:
  options:
    - Red
    - Green
    - Blue
```

{% configuration select %}
options:
  description: >
    用户可以从中选择的选项列表。较小的列表（5 项或更少）会显示为单选按钮。当添加更多项目时，则使用下拉列表。
  type: list
  required: true
multiple:
  description: >
    允许选择多个选项。如果设置为 `true`，此选择器的结果值将是一个列表，而不是单个字符串值。
  type: boolean
  required: false
  default: false
custom_value:
  description: >
    允许用户输入并选择自定义值（如果 `multiple` 设置为 `true`，则除了列出的选项之外还可以输入多个自定义值）。
  type: boolean
  required: false
  default: false
mode:
  description: >
    可以是 `list`（单选按钮）或 `dropdown`（下拉组合框）模式。未指定时，较小的列表（5 项或更少）会显示为单选按钮。当添加更多项目时，则使用下拉列表。如果 `custom_value` 为 `true`，则此设置将被忽略，前端将使用 `dropdown` 输入。
  type: string
  required: false
translation_key:
  description: >
    允许使用由集成提供的翻译，其中 `translation_key` 是为选择器选项字符串提供翻译的翻译键。更多信息请参阅
    [后端本地化](https://contributors.home-assistant.io/core/integrations/translations/#selectors)
    文档。
  type: string
  required: false
sort:
  description: >
    按字母顺序显示选项。
  type: boolean
  required: false
  default: false
{% endconfiguration %}

或者，可以为选项使用映射。当您希望返回的值与其向用户显示的方式不同时可以使用。

```yaml
select:
  options:
    - label: Red
      value: r
    - label: Green
      value: g
    - label: Blue
      value: b
```

{% configuration select_map %}
options:
  description: >
    用户可以从中选择的选项列表。较小的列表（5 项或更少）会显示为单选按钮。当添加更多项目时，则使用下拉列表。
  type: map
  required: true
  keys:
    label:
      description: 在用户界面中为此项目显示的描述。
      required: true
      type: string
    value:
      description: 选择此标签时要返回的值。
      required: true
      type: string
{% endconfiguration %}

当 `multiple` 为 `false` 时，此选择器的输出是所选选项值的字符串。在最后一个示例中选择 `Green` 时，它返回：`g`；在第一个示例中它将返回 `Green`。

当 `multiple` 为 `true` 时，此选择器的输出是所选选项值的列表。在这种情况下，如果选择了 `Green`，在第一个示例中它将返回 ["Green"]，在最后一个示例中它返回 ["g"]。

## 状态选择器

状态选择器显示所提供实体的状态列表，可以选择其中一个或多个。

![状态选择器截图](/home-assistant/images/blueprints/selector-state.png)

{% configuration state %}
entity_id:
  description: 可从中选择状态的实体 ID。
  type: string
  required: false
hide_states:
  description: 要从选项列表中排除的状态
  type: list
  required: false
multiple:
  description: >
    允许选择多个状态。如果设置为 `true`，此选择器的结果值将是一个列表，而不是单个字符串值。
  type: boolean
  default: false  
{% endconfiguration %}

此选择器的输出是所选状态（而不是前端显示的翻译后或美化的名称），如果 `multiple` 为 true，则为状态列表。

例如：`heat_cool`。

## 状态类选择器

状态类选择器允许您选择一个或多个传感器状态类（state class）。
此选择器返回单个状态类，如果 `multiple` 设置为 `true`，则返回状态类列表。

![状态类选择器截图](/home-assistant/images/blueprints/selector-state-class.png)

此选择器显示所有可用的传感器状态类：

```yaml
state_class:
```

此选择器将可选状态类限制为测量（measurement）状态类。

```yaml
state_class:
  state_classes:
    - measurement
    - measurement_angle
```

{% configuration state_class %}
multiple:
  description: >
    允许选择多个状态类。如果设置为 `true`，此选择器的结果值将是一个列表，而不是单个字符串值。
  type: boolean
  default: false
  required: false
state_classes:
  description: >
    将可选的[状态类](/home-assistant/integrations/sensor/#state-class)限制为所提供的状态类。未配置时，所有可用的状态类均可选择。
  type: list
  required: false
{% endconfiguration %}

此选择器的输出是状态类，或者（当 `multiple` 设置为 `true` 时）状态类列表。

```yaml
# Example state class selector output result, when multiple is set to false
measurement

# Example state class selector output result, when multiple is set to true
- measurement
- total_increasing
```

## 统计选择器

统计选择器选择记录{% term "Long-term statistics" %}的实体的统计 ID。它可能类似于实体 ID（如 `sensor.temperature`），或外部统计 ID（如 `external:temperature`）。

![统计选择器截图](/home-assistant/images/blueprints/selector-statistic.png)

{% configuration statistic %}
multiple:
  description: >
    如果设置为 true，选择器将返回统计 ID 列表。
  type: boolean
  default: false
  required: false
{% endconfiguration %}

此选择器的输出是表示统计 ID 的字符串，如果 `multiple` 设置为 `true`，则为统计 ID 列表。

## 目标选择器

目标选择器是一个相当特殊的选择器，允许用户为动作选择目标实体、设备或区域。输入的值将包含一种特殊的目标格式，动作可以接受该格式。

可以根据实体或设备属性来筛选可选目标。只有当某些实体或设备在这些区域中匹配这些属性时，这些区域才可以作为目标被选择。

![目标选择器截图](/home-assistant/images/blueprints/selector-target.png)

在其最基本的形式中，此选择器不需要任何选项，这将允许用户以系统中可用的任何实体、设备或区域为目标。

```yaml
target:
```

{% configuration target %}
entity:
  description: >
    当提供实体选项时，目标将限制为至少匹配给定条件的实体。可以是对象或对象列表。
  type: list
  required: false
  keys:
    integration:
      description: >
        可以设置为集成域名。将目标限制为由所设置集成域名提供的实体，例如
        [`zha`](/home-assistant/integrations/zha)。
      type: string
      required: false
    domain:
      description: >
        将目标限制为某个[域](/home-assistant/docs/configuration/entities_domains/#domains)的实体，例如
        [`light`](/home-assistant/integrations/light) 或
        [`binary_sensor`](/home-assistant/integrations/binary_sensor)。可以是包含单个域的字符串，或者是用于限制选择的字符串域列表。
      type: [string, list]
      required: false
    device_class:
      description: >
        将目标限制为具有某个[设备类](/home-assistant/integrations/homeassistant/#device-class)的实体，例如
        `motion` 或 `window`。可以是包含单个 device_class 的字符串，或者是用于限制选择的字符串 device_class 列表。
      type: [device_class, list]
      required: false
    supported_features:
      description: >
        将目标限制为具有某个受支持功能的实体，例如
        `light.LightEntityFeature.TRANSITION` 或 `climate.ClimateEntityFeature.TARGET_TEMPERATURE`。应为功能列表。
        有关每种实体类型受支持功能的列表，请参阅[实体文档](https://contributors.home-assistant.io/core/entities/entity-class/)。
      type: list
      required: false
{% endconfiguration %}

{% important %}

目标旨在与脚本序列中动作的 `target` 属性一起使用。例如：

```yaml
actions:
  - action: light.turn_on
    target: !input lights
```

当有人设置蓝图时，他们可以排除某些目标。此时输入中会包含一个 `exclude` 块。请像上面的示例那样，将输入整体传递给 `target`。只读取输入部分内容的模板（例如 `lights.entity_id`）会忽略 `exclude` 块。这样动作也会在已排除的实体上运行。

{% endimportant %}

### 目标选择器示例 <!-- omit from toc -->

一个目标选择器示例，它只显示至少提供一个或多个灯的目标，这些灯由 [ZHA](/home-assistant/integrations/zha) 集成提供。

```yaml
target:
  entity:
    - integration: zha
      domain: light
```

## 模板选择器

模板选择器可用于输入 Jinja2 模板。当固定值不够用，而输入需要引用实体状态、响应条件或执行计算时，这会很有用。

![模板选择器截图](/home-assistant/images/blueprints/selector-template.png)

此选择器没有其他选项；因此，它只有其键。

```yaml
template:
```

此选择器的输出是一个模板字符串。

## 文本选择器

文本选择器可用于输入文本字符串。如果 `multiple` 设置为 `true`，它也可用于输入文本字符串列表。输入的值将包含所选文本。例如，这可以用于购物清单。

![文本选择器截图](/home-assistant/images/blueprints/selector-text.png)

除非 `multiline` 设置为 `true`，否则此选择器的行为与完全没有指定选择器时完全相同，并将在用户界面上显示单行文本输入框。

```yaml
text:
```

{% configuration text %}
multiline:
  description: 设置为 true 以在用户界面上将输入显示为多行文本框。
  type: boolean
  default: false
  required: false
prefix:
  description: 在文本输入框之前显示的可选前缀。
  type: string
  required: false
suffix:
  description: 在文本输入框之后显示的可选后缀。
  type: string
  required: false
type:
  description: >
    输入的类型。它提供 [HTML `type` 属性](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input#input_types)，
    该属性控制浏览器如何显示和验证该字段。支持该属性可用类型的一个子集，
    因为有些类型由其他选择器处理。可能的类型有：
    `color`、`date`、`datetime-local`、`email`、`month`、`number`、`password`、`search`、`tel`、`text`、`time`、`url`、`week`。
  type: string
  default: text
  required: false
autocomplete:
  description: >
    指导浏览器应自动填充该字段的信息类型。
    它提供 [HTML `autocomplete` 属性](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete)。
    HTML 属性支持的任何值均有效。
  type: string
  required: false
multiple:
  description: >
    允许添加文本字符串列表。如果设置为 `true`，此选择器的结果值将是一个列表，而不是单个字符串值。
  type: boolean
  default: false
  required: false
{% endconfiguration %}

此选择器的输出是单个字符串值。

## 主题选择器

主题选择器允许从 Home Assistant 中已安装的可用主题中选择一个主题。

![主题选择器截图](/home-assistant/images/blueprints/selector-theme.png)

```yaml
theme:
```

{% configuration theme %}
include_default:
  description: 在列表中包含 Home Assistant 默认主题。
  type: boolean
  default: false
  required: false
{% endconfiguration %}

此选择器的输出将包含所选主题，例如：
`waves_dark`。

## 时间选择器

时间选择器显示一个时间输入框，允许您指定一天中的某个时间。

![时间选择器截图](/home-assistant/images/blueprints/selector-time.png)

此选择器没有其他选项；因此，它只有其键。

```yaml
time:
```

此选择器的输出将包含 24 小时制格式的时间，
例如 `23:59:59`。

## 触发器选择器

触发器选择器允许您输入一个或多个触发器。
在用户界面上，会显示自动化编辑器的触发器部分。
输入的值包含一个触发器列表。

![触发器选择器截图](/home-assistant/images/blueprints/selector-trigger.png)

此选择器没有其他选项；因此，它只有其键。

```yaml
trigger:
```

此选择器的输出是一个触发器列表。例如：

```yaml
# Example trigger selector output result
- trigger: numeric_state
  entity_id: "sensor.outside_temperature"
  below: 20
```

### 示例 - 与现有触发器合并
如果触发器（trigger）需要存在于一个已经定义了一些默认触发器的蓝图中，并且需要合并一个额外的可自定义触发器，则需要在蓝图中使用 `- triggers` 语法。

```yaml
# Example trigger selector
input:
  my_trigger_input:
    selector:
      trigger:
triggers:
  - triggers: !input my_trigger_input
  - platform: numeric_state
  [...]
```

## 单位选择器

单位选择器允许您选择一个计量单位，例如 `°C` 或 `kWh`。
该选择器返回单个计量单位，如果未选择任何单位则不返回值。

此选择器显示所有可用单位，并且也接受自定义单位：

```yaml
unit_of_measurement:
```

此选择器将可选单位限制为 `temperature` 传感器设备类别的单位。

```yaml
unit_of_measurement:
  device_classes:
    - temperature
```

{% configuration unit_of_measurement %}
device_classes:
  description: >
    将可选单位限制为所提供的[传感器设备类别](/home-assistant/integrations/sensor/#device-class)支持的单位。
    不使用单位的设备类别（例如 `date` 或 `enum`）只允许不选择任何单位。
    未配置时，或者当设备类别不限制其单位时（例如 `monetary`），任何单位均可选择。
  type: [string, list]
  required: false
state_classes:
  description: >
    将可选单位限制为所提供的[传感器状态类别](#state-class-selector)支持的单位。
    当与 `device_classes` 组合使用时，只有同时匹配两者的单位才可选择。
    未配置时，或者当状态类别不限制其单位时（例如 `measurement` 或 `total`），任何单位均可选择。
  type: [string, list]
  required: false
context:
  description: >
    根据同一蓝图或表单中另一个输入的值来限制可选单位。每个键指向该输入的名称。
  type: map
  required: false
  keys:
    filter_device_class:
      description: >
        使用[设备类别选择器](#device-class-selector)的输入的名称。
        可选单位被限制为所选设备类别的单位。
      type: string
      required: false
    filter_state_class:
      description: >
        使用[状态类别选择器](#state-class-selector)的输入的名称。
        可选单位被限制为所选状态类别的单位。
      type: string
      required: false
{% endconfiguration %}

### 单位选择器示例

此蓝图示例将可选单位限制为在蓝图其他输入中所选的设备类别和状态类别，并将可选设备类别限制为所选单位：

```yaml
blueprint:
  input:
    device_class:
      name: Device class
      selector:
        device_class:
          domain: sensor
          context:
            filter_unit_of_measurement: unit
    state_class:
      name: State class
      selector:
        state_class:
    unit:
      name: Unit of measurement
      selector:
        unit_of_measurement:
          context:
            filter_device_class: device_class
            filter_state_class: state_class
```

此选择器的输出是计量单位。

```yaml
# Example unit of measurement selector output result
°C
```
