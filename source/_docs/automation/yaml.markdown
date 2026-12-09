---
title: "YAML 格式的自动化"
description: "面向高级用户的参考文档，介绍如何直接用 YAML 编写自动化，包括完整结构、附加选项，以及如何从 configuration.yaml 管理自动化。"
---

自动化通常通过 Home Assistant 的用户界面创建，但以 {% term YAML %} 格式存储。如果你想编辑某个{% term automation %}（自动化）的 {% term YAML %}，请选择该自动化，点击右上角的菜单按钮，然后选择 **Edit in YAML**（以 YAML 编辑）。

用户界面会将你的自动化写入 `automations.yaml`。该文件由用户界面管理，不应手动编辑。

你也可以直接在 {% term "`configuration.yaml`" %} 或其他 {% term YAML %} 文件中编写自动化。方法是在 `configuration.yaml` 中添加一个带标签的 `automation` 块：

```yaml
# The configuration required for the UI to work
automation: !include automations.yaml

# Labeled automation block
automation kitchen:
  - triggers:
      - trigger: ...
```

你可以根据需要添加任意多个带标签的 `automation` 块。

在 YAML 文件中更改自动化后，需要重新加载它们。具体步骤请参考[重新加载自动化](#reloading-automations)。

{% configuration %}
alias:
  description: 自动化的名称。
  required: false
  type: string
id:
  description: >
    自动化的唯一 ID。有了 ID，你就可以在用户界面中更改名称和实体（entity）ID，并且自动化会保存调试跟踪。ID 必须是文本。如果要使用数字，请将其放在引号中，例如 `id: "1700000000000"`。
  required: false
  type: string
description:
  description: 自动化的描述。
  required: false
  type: string
initial_state:
  description: 用于定义自动化在启动时的状态。未设置时，状态将从上次运行中恢复。如果没有可恢复的状态，自动化将被开启。参见[自动化初始状态](#automation-initial-state)。
  required: false
  type: boolean
  default: 从上次运行恢复，否则为 `true`
trace:
  description: "所存储跟踪的配置值，目前只能配置 `stored_traces`。"
  required: false
  default: {}
  type: map
  keys:
    stored_traces:
      description: "将存储的跟踪数量。参见[存储的调试跟踪数量](#number-of-debug-traces-stored)。"
      type: integer
      default: 5
      required: false
variables:
  description: "将在模板中可用的变量，包括在 `conditions` 和 `actions` 中。"
  required: false
  default: {}
  type: map
  keys:
    PARAMETER_NAME:
      description: "变量的值。任何 YAML 都是有效的。也可以使用模板为变量传递值。"
      type: any
trigger_variables:
  description: "可在所有触发器（trigger）的模板中使用的变量，例如在[模板触发器](/home-assistant/triggers/template/)中、在触发器的 `enabled` 选项中、在事件触发器的 `event_type` 中、在 webhook 触发器的 `webhook_id` 中，或在 MQTT 触发器的 `topic` 中。Home Assistant 在设置触发器时会设置这些变量，例如在加载自动化时或开启自动化时。"
  required: false
  default: {}
  type: map
  keys:
    PARAMETER_NAME:
      description: "变量的值。任何 YAML 都是有效的。只能使用[受限模板](/home-assistant/docs/templating/limited-templates/)。"
      type: any
mode:
  description: "控制当自动化仍在由一次或多次先前的调用运行时再次被调用会发生什么。参见[自动化模式](/home-assistant/docs/automation/modes/)。"
  required: false
  type: string
  default: single
max:
  description: "控制同时执行和/或排队等待运行的最大运行次数。仅对 `queued` 和 `parallel` 模式有效。最小值为 2。"
  required: false
  type: integer
  default: 10
max_exceeded:
  description: "当超过 `max`（对于 `single` 模式实际上为 1）时，会发出一条日志消息以表明发生了这种情况。此选项控制该日志消息的严重级别。有效选项列表参见[日志级别](/home-assistant/integrations/logger/#log-levels)。也可以指定 `silent` 来抑制该消息的发出。"
  required: false
  type: string
  default: warning
triggers:
  description: "将启动自动化的触发器。可以添加多个触发器，其中任何一个触发器触发时自动化都会启动。"
  required: true
  type: list
  keys:
    alias:
      description: "触发器的名称。它显示在自动化编辑器和跟踪中。"
      type: string
      required: false
    id:
      description: "一个 ID，可在自动化中用于确定是哪个触发器导致自动化启动。ID 必须是文本。如果要使用数字，请将其放在引号中。"
      type: string
      required: false
    enabled:
      description: "设置为 `false` 可禁用该触发器。你也可以使用[受限模板](/home-assistant/docs/templating/limited-templates/)。详情请参考[禁用触发器](/home-assistant/docs/automation/trigger/#disabling-a-trigger)。"
      type: [boolean, template]
      required: false
      default: true
    variables:
      description: "将在条件和动作（action）序列中可用的变量。"
      required: false
      default: {}
      type: map
      keys:
        PARAMETER_NAME:
          description: "变量的值。任何 YAML 都是有效的。也可以使用模板为变量传递值。"
          type: any
conditions:
  description: 自动化运行动作前必须为 `true` 的条件（condition）。当触发器启动自动化时，Home Assistant 会检查这些条件。如果不满足，自动化将停止。默认情况下，列出的所有条件都必须为 `true`。要改变这一点，请使用 [And](/home-assistant/conditions/and/)、[Or](/home-assistant/conditions/or/) 和 [Not](/home-assistant/conditions/not/) 条件。
  required: false
  type: list
actions:
  description: "自动化中要执行的动作序列。"
  required: true
  type: list
{% endconfiguration %}


## YAML 示例

一个基于 {% term YAML %} 的自动化示例，你可以将其添加到 {% term "`configuration.yaml`" %} 中。


```yaml
# Example of entry in configuration.yaml
automation my_lights:
  # Turns on lights 1 hour before sunset if people are home
  # and if people get home between 16:00-23:00
  - alias: "Rule 1 Light on in the evening"
    triggers:
      # Prefix the first line of each trigger configuration
      # with a '-' to enter multiple
      - trigger: sun
        event: sunset
        offset: "-01:00:00"
      - trigger: state
        entity_id:
          - person.paulus
          - person.anne_therese
        to: "home"
    conditions:
      # Prefix the first line of each condition configuration
      # with a '-' to enter multiple
      - condition: state
        entity_id:
          - person.paulus
          - person.anne_therese
        match: any
        state: "home"
      - condition: time
        after: "16:00:00"
        before: "23:00:00"
    actions:
      # With a single action entry, we don't need a '-' before action - though you can if you want to
      - action: homeassistant.turn_on
        target:
          entity_id: light.living_room

  # Turn off lights when everybody leaves the house
  - alias: "Rule 2 - Away Mode"
    triggers:
      - trigger: state
        entity_id: zone.home
        to: "0"
    actions:
      - action: light.turn_off
        target:
          entity_id: all

  # Notify when Paulus leaves the house in the evening
  - alias: "Leave Home notification"
    triggers:
      - trigger: zone
        event: leave
        zone: zone.home
        entity_id: device_tracker.paulus
    conditions:
      - condition: time
        after: "20:00"
    actions:
      - action: notify.notify
        data:
          message: "Paulus left the house"

  # Send a notification via Pushover with the event of a Xiaomi cube. Custom event from the Xiaomi integration.
  - alias: "Xiaomi Cube Action"
    initial_state: false
    triggers:
      - trigger: event
        event_type: cube_action
        event_data:
          entity_id: binary_sensor.cube_158d000103a3de
    actions:
      - action: notify.pushover
        data:
          title: "Cube event detected"
          message: "Cube has triggered this event: {{ trigger.event }}"
```

## 旧版 YAML 语法

较旧的示例（例如论坛帖子、指南或蓝图中的示例）可能使用已被重命名的键。Home Assistant 仍然接受旧键，因此这些示例可以继续使用。当你在编辑器中保存自动化时，Home Assistant 会将键更改为当前名称。

被重命名的键包括：

- 动作中的 `service:` 现在是 `action:`。
  - 在 Home Assistant 2024.8 中重命名。
- 触发器中的 `platform:` 现在是 `trigger:`。
  - 在 Home Assistant 2024.10 中重命名。
- 自动化的顶层 `trigger:`、`condition:` 和 `action:` 键现在是 `triggers:`、`conditions:` 和 `actions:`。
  - 在 Home Assistant 2024.10 中重命名。

在自动化级别，`triggers:`、`conditions:` 和 `actions:` 使用复数形式。而在这些列表中标识触发器或条件的键保持单数形式（`trigger:` 或 `condition:`），动作调用使用单数形式的 `action:`。

要么使用旧键，要么使用新键，不要在同一位置同时使用两者。例如，一个自动化不能同时拥有 `trigger:` 和 `triggers:`。在将旧示例的一部分复制到你的自动化之前，请将其键更改为当前名称。

## 附加选项

某些选项只有在直接用 {% term YAML %} 编写自动化时才可用，无法通过用户界面配置。

### 自动化初始状态

启动时，自动化默认会恢复 Home Assistant 上次运行时的状态。这可以通过 `initial_state` 选项控制。将其设置为 `false` 或 `true` 可强制初始状态为关闭或开启。

```yaml
automation:
  - alias: "Automation Name"
    initial_state: false
    triggers:
      - trigger: ...
```

### 存储的调试跟踪数量

使用 {% term YAML %} 时，你可以配置为自动化存储的调试跟踪数量。这通过 `trace` 下的 `stored_traces` 选项控制。将 `stored_traces` 设置为你希望为该特定自动化存储的跟踪数量。如果未指定，将使用默认值 5。

```yaml
automation:
  - alias: "Automation Name"
    trace:
      stored_traces: 10
    triggers:
      - trigger: ...
```

## 将 YAML 自动化迁移到 `automations.yaml`

如果你想将手动编写的自动化迁移到编辑器中管理，则需要将它们复制到 `automations.yaml`。请确保 `automations.yaml` 保持为列表！对于复制的每个自动化，你都必须添加一个 `id`。它可以是任何字符串，只要唯一即可。


```yaml
# Example automations.yaml entry. Note, automations.yaml is always a list!
- id: my_unique_id  # <-- Required for editor to work, for automations created with the editor the id will be automatically generated.
  alias: "Hello world"
  triggers:
    - trigger: state
      entity_id: sun.sun
      from: below_horizon
      to: above_horizon
  conditions:
    - condition: numeric_state
      entity_id: sensor.temperature
      above: 17
      below: 25
      value_template: "{{ float(state.state) + 2 }}"
  actions:
    - action: light.turn_on
```


<a id="deleting-automations"></a>

## 从 YAML 文件中移除自动化

要删除你在用户界面中管理的自动化，请使用自动化编辑器。具体步骤请参考[复制、关闭或删除自动化](/home-assistant/docs/automation/editor/#duplicating-turning-off-or-deleting-an-automation)。

在移除自动化之前，请检查是否有其他自动化、脚本或仪表盘在使用它。

要移除你用 {% term YAML %} 编写的自动化：

1. 打开包含该自动化的 YAML 文件，例如 `configuration.yaml`。关于如何设置文件访问权限和编辑器，请参考[编辑 `configuration.yaml`](/home-assistant/docs/configuration/#editing-configurationyaml)。
   - 如果该自动化位于 `automations.yaml` 中并且有 `id`，请改为在自动化编辑器中删除它。
2. 删除整个自动化。它以一行以 `-` 开头的内容开始，例如 `- id:`、`- alias:` 或 `- triggers:`。它在下一个以相同缩进的 `-` 开头的行之前结束。
   - 如果你使用 [`!include_dir_list`](/home-assistant/docs/configuration/splitting_configuration/#example-include_dir_list) 将自动化拆分为每个自动化一个文件，则该文件只包含此自动化，且开头没有 `-`。此时应删除整个文件。
3. [检查配置](/home-assistant/docs/configuration/#validating-the-configuration)，然后[重新加载你的自动化](#reloading-automations)。
   - 结果：该自动化被移除。如果它有 `id`，其实体将保留，直到你删除它。
4. 如果该自动化有 `id`，请删除其实体：
   1. 前往 {% my entities title="**Settings** > **Devices & services** > **Entities**" %}。
   2. 选择 **Enter selection mode**（进入选择模式），然后选择该自动化。
   3. 选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择 **Delete selected**（删除所选）。确认删除。

## 重新加载自动化

在 YAML 文件中更改自动化后，请重新加载它们以应用更改。重新加载只影响你更改过的自动化：

- 如果其中某个自动化正在运行，该运行将停止。
- 如果其中某个自动化的 **For at least**（至少持续）时长正在进行中，该时长将丢失。

详情请参考[当运行在完成前停止时](/home-assistant/docs/automation/modes/#when-a-run-stops-before-it-finishes)。

1. 前往 {% my tools_yaml title="**Settings** > **Tools** > **YAML**" %}。
2. 在 **YAML configuration reloading**（YAML 配置重新加载）下，选择 **Automations**（自动化）。

要从自动化或脚本中重新加载自动化，请使用[重新加载自动化](/home-assistant/actions/automation.reload/)动作。
