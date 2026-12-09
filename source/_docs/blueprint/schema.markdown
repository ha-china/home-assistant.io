---
title: "关于蓝图（blueprint）模式"
description: "蓝图模式简介。"
related:
  - docs: /docs/blueprint/
    title: 关于蓝图
  - docs: /docs/blueprint/selectors/
    title: 蓝图选择器
  - docs: /docs/automation/using_blueprints/
    title: 在自动化中使用蓝图
  - docs: /docs/blueprint/tutorial/
    title: "教程：创建自动化蓝图"
  - title: "蓝图社区论坛"
    url: /get-blueprints
---

## 蓝图模式

蓝图模式目前根据其所属域（domain）支持三种模式类型：[`automation`](/home-assistant/docs/automation/yaml/)、`script` 和 [`template`](/home-assistant/integrations/template/#using-blueprints)。

蓝图的配置模式由 2 部分组成：

1. 蓝图的高层元数据：名称、域，以及（可选的）需要用户提供的输入。
2. 蓝图所描述的域的模式。

第一部分被称为*蓝图模式*。它包含蓝图的元数据。

蓝图所需的最低元数据是其名称和域。在最基本的形式下，蓝图如下所示：

```yaml
blueprint:
  name: Example blueprint
  domain: automation
```

虽然这是一个有效的蓝图，但它并没有什么用处。

第二部分取决于其域，即蓝图的类型。例如，在为自动化创建蓝图时，将适用[自动化](/home-assistant/docs/automation/yaml/)的完整模式。


以下是完整的蓝图模式：

{% configuration %}
name:
  description: 蓝图的名称。请保持简短且具有描述性。
  type: string
  required: true
description:
  description: >
    蓝图的描述。虽然此字段是可选的，但强烈建议填写。描述蓝图的功能以及蓝图所需的输入。描述可以包含 [Markdown](https://commonmark.org/help/)。
  type: string
  required: false
domain:
  description: >
    使用此蓝图的域。目前仅支持三种类型：[`automation`](/home-assistant/docs/automation/yaml/)、`script` 和 [`template`](/home-assistant/integrations/template/#using-blueprints)。
  type: string
  required: true
author:
  description: 蓝图作者的名称。
  type: string
  required: false
homeassistant:
  description: >
    蓝图成功运行所需的 Home Assistant 版本。
  type: map
  required: false
  keys:
    min_version:
      description: >
        使用该蓝图所需的 Home Assistant 最低版本，格式为 *major*.*minor*.*patch*（所有部分均为必填）。例如 `2022.4.0`。如果蓝图使用了近期版本中引入的任何功能，设置此项非常重要，以避免出现问题。
      type: string
      required: false
input:
  description: >
    已定义的用户输入或分区的字典。这些是蓝图的消费者可以通过 YAML 定义或 UI 中的配置表单提供的输入字段。分区提供了一种将一组相关输入在视觉上进行分组的方式（见下文）。
  type: map
  required: false
{% endconfiguration %}

### 蓝图输入

蓝图可以接受用户的一个或多个输入，但并不要求必须有输入。

这些输入可以是任何类型（字符串、布尔值、列表、映射）。它们可以有默认值，并提供一个[选择器](/home-assistant/docs/blueprint/selectors/)，以确保在用户界面中显示匹配的输入字段。

蓝图输入具有以下配置：

{% configuration %}
  name:
    description: 输入字段的名称。
    type: string
    required: false
  description:
    description: >
      输入字段的简短描述。请保持简短且具有描述性。描述可以包含 [Markdown](https://commonmark.org/help/)。
    type: string
    required: false
  selector:
    description: >
      用于此输入的[选择器](/home-assistant/docs/blueprint/selectors/)。选择器定义了该输入在前端 UI 中的显示方式。
    type: selector
    required: false
  default:
    description: >
      此输入的默认值，用于在蓝图的使用者未提供该输入时使用。
    type: any
    required: false
  visible:
    description: >
      仅当其他输入具有特定值时才显示此输入。参见[基于其他输入显示输入](#showing-inputs-based-on-other-inputs)。
    type: [boolean, map, list]
    default: true
    required: false

{% endconfiguration %}

每个输入字段都可以在蓝图元数据之外，通过在其名称前使用 `!input` 自定义 YAML 标签来引用。

以下示例展示了一个带有单个输入的最小*蓝图模式*：

```yaml
blueprint:
  name: Example blueprint
  description: Example showing an input
  domain: automation
  input:
    my_input:
      name: Example input
```

在上面的示例中，`my_input` 是该输入的标识符。可以通过使用 `!input my_input` 自定义标签来引用它。

在此示例中，未提供[`选择器`](/home-assistant/docs/blueprint/selectors/)。在用户界面中，将向用户显示一个文本输入字段。用户需要自行判断该输入什么。带有[选择器](/home-assistant/docs/blueprint/selectors/)的蓝图更易于使用。

蓝图可以拥有任意数量的输入。

### 蓝图输入分区

可以在主 `input` 键下添加一个或多个输入分区。每个分区会在视觉上对该分区中的输入进行分组，允许添加可选的描述，并可选择允许折叠这些输入。请注意，分区仅影响用户填写蓝图时输入的显示方式。输入必须具有唯一的名称，并直接通过其名称引用；而不是通过分区和名称。

分区与输入的区别在于该分区内存在一个额外的 `input` 键。

{% caution %}
输入分区是 2024.6.0 版本中的新功能。如果使用输入分区，请将蓝图的 `min_version` 设置为至少此版本。否则，蓝图在较旧版本上会产生错误。更多详情请参见[此部分](/home-assistant/docs/blueprint/schema/#min_version)。
{% endcaution %}

输入分区的完整配置如下：

{% configuration %}

name:
  description: 分区的名称。如果省略，则使用分区的键。
  type: string
  required: false
icon:
  description: 显示在分区名称旁边的图标。
  type: string
  required: false
description:
  description: >
    此分区的可选描述，将显示在分区的顶部。描述可以包含 [Markdown](https://commonmark.org/help/)。
  type: string
  required: false
collapsed:
  description: 如果为 `true`，则该分区默认折叠。适用于可选或不太重要的输入。所有折叠的输入还必须定义了 `default` 才能被隐藏。
  type: boolean
  default: false
  required: false
visible:
  description: 仅当其他输入具有特定值时才显示此分区及其输入。参见[基于其他输入显示输入](#showing-inputs-based-on-other-inputs)。
  type: [boolean, map, list]
  default: true
  required: false
input:
  description: >
    此分区中已定义的用户输入的字典。
  type: map
  required: true

{% endconfiguration %}


以下示例展示了一个在分区中包含一些输入的*蓝图模式*：

```yaml
blueprint:
  name: Example sections blueprint
  description: Example showing a section
  input:
    base_input:
      name: An input not in the section
    my_section:
      name: My Section
      icon: mdi:cog
      description: These options control a specific feature of this blueprint
      input:
        my_input:
          name: Example input
        my_input_2:
          name: 2nd example input
```

### 基于其他输入显示输入

可以使用 `visible` 使某个输入或分区仅在其他输入具有特定值时才显示。当某些输入仅与某一个选择相关时，这可以使表单保持简短。

```yaml
blueprint:
  name: Motion light
  domain: automation
  input:
    dim_mode:
      name: Dimming
      default: none
      selector:
        select:
          options:
            - none
            - fixed
    brightness:
      name: Brightness
      default: 50
      visible:
        field: dim_mode
        value: fixed
      selector:
        number:
          min: 1
          max: 100
          unit_of_measurement: "%"
```

在此示例中，**亮度（Brightness）**仅在**调光（Dimming）**设置为 `fixed` 时才显示。

条件通过名称查看另一个输入的值。该输入可以位于任何分区中。

{% configuration %}
field:
  description: 要查看的输入的名称。
  type: string
  required: true
operator:
  description: >
    如何将输入与 `value` 进行比较：`eq`（等于）、`not_eq`（不等于）、`in`（是列表中的值之一）、`not_in`（不是列表中的任何值）、`exists`（输入有值）或 `not_exists`（输入没有值）。
  type: string
  default: eq
  required: false
value:
  description: >
    用于与输入进行比较的值：字符串、数字或布尔值。对于 `in` 和 `not_in`，请使用它们的列表。除 `exists` 和 `not_exists` 外，所有运算符均必填。
  type: any
  required: false
{% endconfiguration %}

`visible` 还接受一个条件列表，所有条件都必须匹配，或者接受 `true` 或 `false`。

当输入被隐藏时，用户无需填写它，用户输入的任何内容都会被忽略。当蓝图通过 `!input` 使用它时，它将获得其 `default`，如果没有默认值则为空。隐藏分区中的输入也会被隐藏。

### 模板中的蓝图输入

输入可以作为自定义 YAML 标签使用，但不能作为模板变量使用。
要在模板中使用蓝图输入，首先需要将其暴露为[脚本级变量](/home-assistant/integrations/script/#variables)，或通过[**定义变量**](/home-assistant/building-blocks/variables/)构建模块。

```yaml
variables:
  # Make input my_input available as a script level variable
  my_input: !input my_input
```

### 蓝图示例

[内置蓝图][blueprint-built-in]
是帮助您感受蓝图工作方式的绝佳示例。

以下是内置的移动侦测灯光自动化蓝图。
请注意，蓝图键下的*蓝图模式*之后紧随其域模式。在此示例中，为自动化模式。

```yaml
blueprint:
  name: Motion-activated Light
  description: Turn on a light when motion is detected.
  domain: automation
  input:
    motion_entity:
      name: Motion Sensor
      selector:
        entity:
          filter:
            device_class: motion
            domain: binary_sensor
    light_target:
      name: Light
      selector:
        target:
          entity:
            domain: light
    no_motion_wait:
      name: Wait time
      description: Time to leave the light on after last motion is detected.
      default: 120
      selector:
        number:
          min: 0
          max: 3600
          unit_of_measurement: seconds

# If motion is detected within the delay,
# we restart the script.
mode: restart
max_exceeded: silent

triggers:
  - trigger: state
    entity_id: !input motion_entity
    from: "off"
    to: "on"

actions:
  - action: light.turn_on
    target: !input light_target
  - wait_for_trigger:
      - trigger: state
        entity_id: !input motion_entity
        from: "on"
        to: "off"
  - delay: !input no_motion_wait
  - action: light.turn_off
    target: !input light_target
```

[blueprint-built-in]: https://github.com/home-assistant/core/tree/dev/homeassistant/components/automation/blueprints
