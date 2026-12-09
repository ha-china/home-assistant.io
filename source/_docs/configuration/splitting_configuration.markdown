---
title: "Splitting the configuration file"
description: "Keep your configuration.yaml manageable by splitting it into smaller, focused files using the !include directive."
related:
  - docs: /docs/configuration/
    title: configuration.yaml file
  - docs: /docs/configuration/packages
    title: Using packages to organize configuration files
---
如果您使用 YAML 配置 Home Assistant，您的 {% term "`configuration.yaml`" %} 文件可能会随着时间推移变得越来越大。您可以使用 `!include` 指令将其拆分为更小、更专注的文件。

{% note %}
大多数 Home Assistant 功能都是通过 UI 配置的，完全不需要编辑 `configuration.yaml`。如果您使用基于 YAML 的配置，并希望让文件保持井井有条，那么本页面正是为您准备的。
{% endnote %}

请继续阅读，了解如何组织配置文件的结构。

## 拆分的工作原理

拆分时，`configuration.yaml` 文件保持原位不动。您将其中的部分内容移动到单独的文件中，并使用 YAML 标签 `!include` 来引用它们。在 YAML 需要值的地方使用此标签，例如作为某个键的值。`!include` 最常见的用途是作为顶级键（如 `script` 或 `sensor`）的值。

一个全新的 `configuration.yaml` 包含几个不应删除的条目：
```yaml
# Loads a standard set of integrations. Keep this entry.
default_config:

# These files store automations, scripts, and scenes created in the UI.
automation: !include automations.yaml
script: !include scripts.yaml
scene: !include scenes.yaml
```
如果您添加了自定义配置或软件包，可能还会有一个 `homeassistant:` 键。它下面的任何 `!include` 语句（例如用于 `customize:` 或 `packages:` 的语句）都应保持嵌套在其中。

被包含的文件必须包含适用于其所在位置的有效 YAML。不要在被包含的文件中重复父键，也不要将整个被包含的文件缩进以匹配 `configuration.yaml` 中的缩进级别。

例如，如果 `configuration.yaml` 包含：
```yaml
customize: !include customize.yaml
```
那么 `customize.yaml` 只包含属于 `customize:` 之下的条目：
```yaml
light.living_room:
  friendly_name: "Living Room"
  icon: mdi:ceiling-light

switch.patio:
  friendly_name: "Patio Switch"
```
您可以将相同的模式应用于任何集成：
```yaml
switch: !include switch.yaml
sensor: !include sensor.yaml
```
为文件起与其用途相符的名称，这样更容易查找和维护。

嵌套 `!include` 语句也是可行的。本身被包含的文件可以使用 `!include` 来引入更多文件。

### 缩进

Home Assistant 配置文件使用 YAML，其中缩进非常重要。每级始终使用 2 个空格。

一般规则如下：

- 顶级键（如 `homeassistant:`、`mqtt:` 或 `sensor:`）完全左对齐，无缩进。
- 嵌套在父键下的键缩进 2 个空格。
- 列表项(`-`)缩进到正确的级别，值之前有一个空格。
```yaml
# Top-level key: no indent
template:
  # List item: 2 spaces
  - sensor:
      # Nested list item: 2 spaces more than its parent key
      - name: "Living room temperature"
        # Keys of a list item line up after the "- "
        state: "{{ states('sensor.living_room_temperature') }}"
```
缩进不正确是配置文件无法加载的最常见原因之一。

### 注释

`#` 符号表示注释。该行中此符号之后的内容都会被 Home Assistant 忽略。注释可用于添加说明信息，或在不删除该行的情况下临时将其禁用。
```yaml
# Automations for public transport notifications
automation public transport: !include public-transport-automation.yaml
```
### 多个顶级键
一些集成支持多个顶层键，让你能够将其配置拆分到多个文件中。每个键必须具有不同的标签。这适用于诸如 `light`、`switch` 和 `sensor` 之类的 IoT 域集成，以及 `automation`、`script` 和 `template`。

如果集成不支持多个顶层键，请改用[软件包](/docs/configuration/packages)。

#### 多个顶层键的示例

下面是一个使用 `light` 的示例。第一个键将一些条目保留为内联，而其他键则使用 `!include` 引入单独的文件：

`configuration.yaml`
```yaml
light:
  - platform: group
    name: "Bedside Lights"
    entities:
      - light.left_bedside_light
      - light.right_bedside_light

# More light groups in a separate file
light groups: !include light-groups.yaml

# Light switch mappings in a different file
light switches: !include light-switches.yaml
```
`light-groups.yaml`
```yaml
- platform: group
  name: "Outside Lights"
  entities:
    - light.porch_lights
    - light.patio_lights
```
`light-switches.yaml`
```yaml
- platform: switch
  name: "Patio Lights"
  entity_id: switch.patio_lights

- platform: switch
  name: "Floor Lamp"
  entity_id: switch.floor_lamp_plug
```
同样的模式也适用于 `automation`：
```yaml
# Automations managed in the UI
automation ui: !include automations.yaml

# Automations written by hand
automation manual: !include automations_manual.yaml
```
### 使用软件包

配置还可以使用[软件包](/docs/configuration/packages)来组织，它让你能够将特定功能或房间的所有配置归入单个文件中。

## 调试配置文件

如果你有很多配置文件，Home Assistant 提供了一个 CLI，让你可以查看它如何解析这些文件。每种安装类型在常见任务中都有关于此内容的独立章节：

- [操作系统](/common-tasks/os/#configuration-check)
- [容器](/common-tasks/container/#configuration-check)

<a id="advanced-usage"></a>
## 包含整个目录

你还可以使用四个目录级的包含选项来一次性包含整个目录。目录级选项只扫描扩展名为 `.yaml` 的文件。扩展名为 `.yml` 的文件会被忽略。

你仍然可以使用 `!include` 从 `.yaml` 文件内部直接加载 `.yml` 文件。

- `!include_dir_list` 将目录的内容作为列表返回，每个文件的内容作为列表中的一个条目。列表条目根据文件名的字母数字顺序进行排序。
- `!include_dir_named` 将目录的内容作为字典返回，该字典将文件名映射到文件内容。
- `!include_dir_merge_list` 通过将所有文件（其中应包含列表）合并为单个列表，将目录的内容作为列表返回。
- `!include_dir_merge_named` 通过加载每个文件并将其合并为单个字典，将目录的内容作为字典返回。

这些选项会递归工作。例如，`!include_dir_list automation` 会包含下面显示的全部 6 个文件：
```bash
.
└── .homeassistant
    ├── automation
    │   ├── lights
    │   │   ├── turn_light_off_bedroom.yaml
    │   │   ├── turn_light_off_lounge.yaml
    │   │   ├── turn_light_on_bedroom.yaml
    │   │   └── turn_light_on_lounge.yaml
    │   ├── say_hello.yaml
    │   └── sensors
    │       └── react.yaml
    └── configuration.yaml (not included)
```
### 示例：`!include_dir_list`

`configuration.yaml`
```yaml
automation:
  - alias: "Automation 1"
    triggers:
      - trigger: state
        entity_id: device_tracker.iphone
        to: "home"
    actions:
      - action: light.turn_on
        target:
          entity_id: light.entryway
  - alias: "Automation 2"
    triggers:
      - trigger: state
        entity_id: device_tracker.iphone
        from: "home"
    actions:
      - action: light.turn_off
        target:
          entity_id: light.entryway
```
可以转换为：

`configuration.yaml`
```yaml
automation: !include_dir_list automation/presence/
```
`automation/presence/automation1.yaml`
```yaml
alias: "Automation 1"
triggers:
  - trigger: state
    entity_id: device_tracker.iphone
    to: "home"
actions:
  - action: light.turn_on
    target:
      entity_id: light.entryway
```
`automation/presence/automation2.yaml`
```yaml
alias: "Automation 2"
triggers:
  - trigger: state
    entity_id: device_tracker.iphone
    from: "home"
actions:
  - action: light.turn_off
    target:
      entity_id: light.entryway
```
使用 `!include_dir_list` 时，每个文件必须只包含**一个**条目。

### 示例：`!include_dir_named`

`configuration.yaml`
```yaml
alexa:
  intents:
    LocateIntent:
      actions:
        action: notify.pushover
        data:
          message: "Your location has been queried via Alexa."
      speech:
        type: plaintext
        text: >
          {%- for state in states.device_tracker -%}
            {%- if state.name.lower() == User.lower() -%}
              {{ state.name }} is at {{ state.state }}
            {%- endif -%}
          {%- else -%}
            I am sorry. Pootie! I do not know where {{User}} is.
          {%- endfor -%}
    WhereAreWeIntent:
      speech:
        type: plaintext
        text: >
          {%- if is_state('device_tracker.iphone', 'home') -%}
            iPhone is home.
          {%- else -%}
            iPhone is not home.
          {% endif %}
```
可以转换为：

`configuration.yaml`
```yaml
alexa:
  intents: !include_dir_named alexa/
```
`alexa/LocateIntent.yaml`
```yaml
actions:
  action: notify.pushover
  data:
    message: "Your location has been queried via Alexa."
speech:
  type: plaintext
  text: >
    {%- for state in states.device_tracker -%}
      {%- if state.name.lower() == User.lower() -%}
        {{ state.name }} is at {{ state.state }}
      {%- endif -%}
    {%- else -%}
      I am sorry. Pootie! I do not know where {{User}} is.
    {%- endfor -%}
```
`alexa/WhereAreWeIntent.yaml`
```yaml
speech:
  type: plaintext
  text: >
    {%- if is_state('device_tracker.iphone', 'home') -%}
      iPhone is home.
    {%- else -%}
      iPhone is not home.
    {% endif %}
```
### 示例：`!include_dir_merge_list`
`configuration.yaml`
```yaml
automation:
  - alias: "Automation 1"
    triggers:
      - trigger: state
        entity_id: device_tracker.iphone
        to: "home"
    actions:
      - action: light.turn_on
        target:
          entity_id: light.entryway
  - alias: "Automation 2"
    triggers:
      - trigger: state
        entity_id: device_tracker.iphone
        from: "home"
    actions:
      - action: light.turn_off
        target:
          entity_id: light.entryway
```
可以转换为：

`configuration.yaml`
```yaml
automation: !include_dir_merge_list automation/
```
`automation/presence.yaml`
```yaml
- alias: "Automation 1"
  triggers:
    - trigger: state
      entity_id: device_tracker.iphone
      to: "home"
  actions:
    - action: light.turn_on
      target:
        entity_id: light.entryway
- alias: "Automation 2"
  triggers:
    - trigger: state
      entity_id: device_tracker.iphone
      from: "home"
  actions:
    - action: light.turn_off
      target:
        entity_id: light.entryway
```
使用 `!include_dir_merge_list` 时，您必须在每个文件中包含一个列表（每个列表项以连字符(`-`)表示）。每个文件可以包含一个或多个条目。

### 示例：`!include_dir_merge_named`

`configuration.yaml`
```yaml
group:
  bedroom:
    name: "Bedroom"
    entities:
      - light.bedroom_lamp
      - light.bedroom_overhead
  hallway:
    name: "Hallway"
    entities:
      - light.hallway
      - thermostat.home
  front_yard:
    name: "Front Yard"
    entities:
      - light.front_porch
      - light.security
      - light.pathway
      - sensor.mailbox
      - camera.front_porch
```
可以转换为：

`configuration.yaml`
```yaml
group: !include_dir_merge_named group/
```
`group/interior.yaml`
```yaml
bedroom:
  name: "Bedroom"
  entities:
    - light.bedroom_lamp
    - light.bedroom_overhead
hallway:
  name: "Hallway"
  entities:
    - light.hallway
    - thermostat.home
```
`group/exterior.yaml`
```yaml
front_yard:
  name: "Front Yard"
  entities:
    - light.front_porch
    - light.security
    - light.pathway
    - sensor.mailbox
    - camera.front_porch
```
### 示例：将 `!include_dir_merge_list` 与 `automations.yaml` 结合使用

您想拆分自动化，同时仍然能够在 {% my automations title="**Settings** > **Automations & scenes**" %} 中创建它们吗？下面介绍如何针对自动化实现这一点。

使用像 `manual` 或 `ui` 这样的标签，可以在配置中使用多个键：

`configuration.yaml`
```yaml

# My own handmade automations
automation manual: !include_dir_merge_list automations/

# Automations I create in the UI
automation ui: !include automations.yaml
```
## 供参考的配置文件示例

一些社区成员分享了他们的配置版本，其中不包含 API 密钥和密码等敏感信息。您可以在 GitHub 上查看[示例配置列表](https://github.com/search?q=topic%3Ahome-assistant-config&type=Repositories)，或者在 [Home Assistant Discord](https://discord.gg/home-assistant) 上寻找其他示例。
