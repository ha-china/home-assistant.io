---
description: 在 Home Assistant 中创建脚本，通过字段请求输入，选择模式，并从仪表盘、Assist 和自动化中启动脚本。
ha_release: 0.7
ha_domain: script
---

**脚本**（Scripts）{% term integration %} 让您可以在 Home Assistant 中使用{% term scripts %}。脚本是一组已保存的步骤，当您启动它时 Home Assistant 会运行这些步骤，例如从仪表盘、通过 Assist 或从自动化中启动。

每个脚本都是一个{% term entity %}，例如 `script.wake_up`，同时也可作为一个动作使用。该集成还提供了一些用于整体控制脚本的动作，例如启动或停止脚本。这些动作列在[动作列表](#list-of-actions)中。

要创建和运行脚本，并了解何时使用它们，请参阅[脚本](/home-assistant/docs/script/)。

{% my scripts badge %}

## 脚本实体

每个脚本都有一个实体，例如 `script.wake_up`。脚本运行时其状态为 `on`，否则为 `off`。您可以像使用其他实体一样使用它：

- 要在脚本开始或结束时做出反应，请在该脚本实体上使用[**状态改变**](/home-assistant/triggers/state/)触发器。
- 要检查脚本是否正在运行，请使用**状态**条件。

该实体具有以下属性：

- `last_triggered`：脚本上次启动的时间。
- `mode`：脚本的[模式](/home-assistant/docs/script/#script-modes)。
- `current`：当前有多少次运行。在**排队**（Queued）模式下，这包括在队列中等待的运行。
- `max`：可以同时进行的最大运行次数，包括等待中的运行。仅适用于**排队**和**并行**（Parallel）模式。
- `last_action`：最近开始的步骤的名称。仅在脚本运行时存在。

<a id="configuration"></a>
<a id="fields"></a>
<a id="script-modes"></a>

## YAML 中的脚本

在编辑器中创建的脚本存储在 `scripts.yaml` 文件中。您也可以自己用 YAML 编写脚本。只有 `scripts.yaml` 中的脚本才能在编辑器中编辑。您可以查看来自其他文件的脚本，例如直接在您的 {% term "configuration.yaml" %} 文件中定义的脚本，它们会显示在编辑器中，但无法在那里修改。

在 YAML 中，每个脚本都有一个键，例如下面示例中的 `message_temperature`。该键也是脚本动作的名称，例如 `script.message_temperature`。

{% example %}
script: |
  message_temperature:
    sequence:
      - action: notify.notify
        data:
          message: "Current temperature is {{ states('sensor.temperature') }}"
{% endexample %}

{% important %}
脚本键只能包含小写字母、数字和下划线（`_`）。不能是 `reload`、`turn_on`、`turn_off` 或 `toggle`，因为这些是脚本动作的名称。
{% endimportant %}

{% configuration %}
alias:
  description: 脚本的名称。
  required: false
  type: string
icon:
  description: 脚本的图标。
  required: false
  type: icon
description:
  description: 脚本的描述。它显示在编辑器中，以及当您将该脚本选为动作时显示。
  required: false
  default: ''
  type: string
variables:
  description: 在脚本的模板中可用的变量。
  required: false
  default: {}
  type: map
  keys:
    PARAMETER_NAME:
      description: 变量的值。任何 YAML 都是有效的。也可以使用模板为变量传递值。
      type: any
fields:
  description: "脚本的输入字段。详情请参阅[关于脚本中的字段](/home-assistant/docs/script/#fields)。"
  required: false
  default: {}
  type: map
  keys:
    FIELD_NAME:
      description: 脚本的一个字段。该键是模板中变量的名称。这些选项由编辑器和 UI 的其他部分使用。
      type: map
      keys:
        name:
          description: 字段的名称。
          type: string
        description:
          description: 字段的描述。
          type: string
        required:
          description: 在 UI 中将该字段标记为必填。Home Assistant 在脚本运行时不会检查它。
          type: boolean
          default: false
        advanced:
          description: 仅当您的用户配置文件中开启了**高级模式**时才显示该字段。只能在 YAML 中设置。
          type: boolean
          default: false
        example:
          description: 一个示例值，显示在开发者工具中。只能在 YAML 中设置。
          type: string
        default:
          description: 该字段在 UI 中的默认值。Home Assistant 在脚本运行时不会使用它。
          type: any
        selector:
          description: >
            用于此字段的[选择器](/home-assistant/docs/blueprint/selectors/)。
            选择器定义了输入在 UI 中的显示方式。
          type: selector
          required: false
mode:
  description: "当脚本仍在运行时再次启动会发生什么：`single`、`restart`、`queued` 或 `parallel`。详情请参阅[关于脚本模式](/home-assistant/docs/script/#script-modes)。"
  required: false
  type: string
  default: single
max:
  description: "可以同时运行或等待的最大运行次数。仅适用于 `queued` 和 `parallel` 模式。最小值为 `2`。"
  required: false
  type: integer
  default: 10
max_exceeded:
  description: "当超过 `max` 时（对于 `single` 模式实际上为 1），Home Assistant 会记录一条消息。此选项设置该消息的级别。有效级别请参阅[日志级别](/home-assistant/integrations/logger/#log-levels)。要关闭该消息，请使用 `silent`。"
  required: false
  type: string
  default: warning
sequence:
  description: 脚本的步骤。
  required: true
  type: list
{% endconfiguration %}

<a id="full-configuration"></a>
<a id="example-with-all-options"></a>

### 包含字段、变量和模式的示例

此脚本打开卧室的灯，等待 `minutes` 字段要求的分钟数，然后打开客厅的灯。如果在等待期间再次启动，它会重新开始。

- **脚本**：Wake up
  - **字段**：Minutes，一个 0 到 60 的数字，**默认值**为 5
  - **模式**：Restart
- **动作**：Activity: Log activity
  - **名称**：`Wake up`
  - **消息**：`started`
  - **实体 ID**：Wake up script
- **动作**：Turn on light
  - **目标**：Bedroom light (`light.bedroom`)
- **动作**：Wait for time to pass (delay)
  - **时长**：**Minutes** 字段的值
- **动作**：Turn on light
  - **目标**：`turn_on_entity` 变量中的灯，此处为客厅的灯（`light.living_room`）

时长和目标来自模板，而 `turn_on_entity` 变量是为整个脚本设置的。这些部分只能在 YAML 中设置。

{% example %}
script: |
  wake_up:
    alias: "Wake up"
    icon: "mdi:party-popper"
    description: >
      Turns on the bedroom lights and then the living room lights after a delay
    variables:
      turn_on_entity: light.living_room
    fields:
      minutes:
        name: "Minutes"
        description: >
          The amount of time to wait before turning on the living room lights
        default: 5
        selector:
          number:
            min: 0
            max: 60
            step: 1
            unit_of_measurement: minutes
            mode: slider
    # If started again while it's still running, start over
    mode: restart
    sequence:
      - action: logbook.log
        data:
          name: "Wake up"
          message: "started"
          entity_id: script.wake_up
      - alias: "Bedroom lights on"
        action: light.turn_on
        target:
          entity_id: light.bedroom
        data:
          brightness: 100
      - delay:
          minutes: "{{ minutes | default(5) }}"
      - alias: "Living room lights on"
        action: light.turn_on
        target:
          entity_id: "{{ turn_on_entity }}"
{% endexample %}

### 在 YAML 中向脚本传递值

在 YAML 中，当您运行脚本本身时，动作 `data` 中的每个值都会成为脚本中的一个变量，即使脚本没有为它定义字段：

{% example %}
automation: |
  triggers:
    - trigger: light.turned_on
      target:
        entity_id: light.bedroom
  actions:
    - action: script.notify_pushover
      data:
        title: "State change"
        message: "The light is on!"
{% endexample %}

使用[**Turn on script**](/home-assistant/actions/script.turn_on/)时，请将值放在 `variables` 下：

{% example %}
automation: |
  triggers:
    - trigger: light.turned_on
      target:
        entity_id: light.bedroom
  actions:
    - action: script.turn_on
      target:
        entity_id: script.notify_pushover
      data:
        variables:
          title: "State change"
          message: "The light is on!"
{% endexample %}

<a id="waiting-for-a-script-to-complete"></a>

### 在 YAML 中等待脚本完成

要在脚本运行时执行其他步骤，同时稍后仍等待它完成，请使用[**Turn on script**](/home-assistant/actions/script.turn_on/)启动它，并等待其实体再次变为 off。这样，如果第二个脚本失败，第一个脚本也不会被停止：

{% example %}
script: |
  script_1:
    sequence:
      - action: script.turn_on
        target:
          entity_id: script.script_2
      # Perform some other steps here while the second script runs
      # Now wait for the second script to finish
      - wait_template: "{{ is_state('script.script_2', 'off') }}"
      # Now do some other things
  script_2:
    sequence:
      # Do some things at the same time as the first script
      - delay: 5
{% endexample %}

{% include integrations/actions.md %}

## 启动和停止脚本的示例

脚本与自动化配合得很好。自动化可以在发生某些事情时启动脚本、为脚本的字段赋值，或停止仍在运行的脚本。这些示例是使用[包含字段、变量和模式的示例](#example-with-fields-variables-and-a-mode)中 Wake up 脚本的自动化。

{% include docs/paste_yaml_tip.md %}

### 自动化：每天早上运行唤醒脚本

每天早上 7:00，此自动化运行 Wake up 脚本，并填写其 **Minutes** 字段。因为自动化运行的是脚本本身，所以该字段在动作中显示为输入项。

- **触发器**：Time，在 07:00
- **动作**：Wake up（脚本）
  - **Minutes**：10

{% details "YAML example" %}

{% example %}
automation: |
  alias: "Run the wake-up script every morning"
  triggers:
    - trigger: time
      at: "07:00:00"
  actions:
    - action: script.wake_up
      data:
        minutes: 10
{% endexample %}

{% enddetails %}

### 自动化：当您关闭卧室灯时停止唤醒脚本

如果在 Wake up 脚本仍在等待时关闭卧室灯，此自动化会停止该脚本，这样客厅的灯就不会打开。

- **触发器**：Light turned off
  - **目标**：Bedroom light (`light.bedroom`)
- **条件**：State
  - **实体**：Wake up (`script.wake_up`)
  - **状态**：On
- **动作**：Script: Turn off script
  - **目标**：Wake up (`script.wake_up`)

{% details "YAML example" %}

{% example %}
automation: |
  alias: "Stop the wake-up script when the bedroom light turns off"
  triggers:
    - trigger: light.turned_off
      target:
        entity_id: light.bedroom
  conditions:
    - condition: state
      entity_id: script.wake_up
      state: "on"
  actions:
    - action: script.turn_off
      target:
        entity_id: script.wake_up
{% endexample %}

{% enddetails %}

## 故障排除

<a id="script-cant-be-edited-in-the-editor"></a>

{% details "Script can't be edited in the editor" %}

### 症状

当您打开脚本时，编辑器显示“此脚本无法从 UI 编辑，因为它未存储在 'scripts.yaml' 文件中。”

#### 描述

该脚本不在 `scripts.yaml` 文件中，例如因为它直接写在您的 `configuration.yaml` 文件中。编辑器只能修改 `scripts.yaml` 中的脚本。

#### 解决方法

1. 打开脚本，选择**菜单** {% icon "mdi:dots-vertical" %} > **迁移**。
2. 选择**保存**。
   - 该脚本现在已存储在 `scripts.yaml` 中。
3. 从原来所在的 YAML 文件中删除旧脚本。
4. 要加载更改，请运行[**Reload scripts**](/home-assistant/actions/script.reload/)动作，或重启 Home Assistant。

{% enddetails %}

<a id="script-is-unavailable"></a>

{% details "Script is unavailable" %}

### 症状

脚本实体显示为**不可用**，并且脚本不运行。

#### 描述

脚本的配置无效，例如由于 YAML 中的拼写错误。Home Assistant 会为此创建一个修复项。

#### 解决方法

1. 前往 {% my repairs title="**Settings** > **System** > **Repairs**" %}，打开该脚本的修复项。
2. 修复脚本的配置并保存。

{% enddetails %}
