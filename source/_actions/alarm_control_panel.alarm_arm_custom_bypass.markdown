---
title: "使用自定义旁路布防警报"
action: alarm_control_panel.alarm_arm_custom_bypass
domain: alarm_control_panel
description: "布防警报控制面板，同时旁路特定地理区域。如果您的警报面板需要密码，可以选择提供密码。"
related_actions:
  - alarm_control_panel.alarm_disarm
  - alarm_control_panel.alarm_arm_away
---

**使用自定义旁路布防警报**（Arm alarm with custom bypass）动作会布防您的警报控制面板，同时允许您旁路特定的地理区域（zone）。可以把它想象成布防整个房子，但让狗门所在的地理区域保持活动状态，以便您的宠物可以自由进出，或者跳过您想保持打开以通风的窗户上的传感器。

此动作适用于 Home Assistant 中任何支持自定义旁路的警报控制面板{% term entity %}。如果警报已经使用自定义旁路布防，调用此动作不会有任何效果。

{% include actions/ui_header.md %}

要从自动化或脚本中使用自定义旁路布防警报：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您要控制的对象。在**按目标**下（参见[目标](#targets)），选择您的警报面板所在的区域（例如走廊或玄关）。您也可以选择楼层、设备、特定实体或标签。
6. 在该目标显示的动作中，选择**使用自定义旁路布防警报**。
7. _可选_：如果您的警报面板需要密码，请输入**密码**。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Code:
  description: 布防警报所需的密码。并非所有警报面板布防时都需要密码。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `alarm_control_panel.alarm_arm_custom_bypass`。一个基本示例如下：

{% example %}
action: |
  action: alarm_control_panel.alarm_arm_custom_bypass
  target:
    entity_id: alarm_control_panel.home_alarm
{% endexample %}

这将在不使用密码的情况下，以自定义旁路方式布防 `alarm_control_panel.home_alarm`。

如果您的警报面板需要密码，请将其包含在 `data` 部分中：

{% example %}
action: |
  action: alarm_control_panel.alarm_arm_custom_bypass
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    code: "1234"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
code:
  description: >
    布防警报所需的密码。并非所有警报面板布防时都需要密码。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- **使用自定义旁路布防警报**动作适用于 Home Assistant 中任何支持自定义旁路的警报控制面板{% term entity %}。
- 哪些地理区域被旁路取决于您的警报面板的配置。旁路规则通常在警报面板本身中设置，而不是在 Home Assistant 中。
- 是否需要密码取决于您的警报面板及其配置。
- 如需无任何旁路的完整保护，请使用[离家布防警报](/home-assistant/actions/alarm_control_panel.alarm_arm_away/)或[在家布防警报](/home-assistant/actions/alarm_control_panel.alarm_arm_home/)。要解除警报，请使用[解除警报](/home-assistant/actions/alarm_control_panel.alarm_disarm/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 动作：从仪表盘使用旁路布防

在仪表盘上设置一个快捷动作，以便在布防警报的同时保持某些地理区域开放。当您知道某扇窗户留有缝隙或狗门正在使用时，这会很有用。

- **动作**：使用自定义旁路布防警报
  - **目标**：家庭警报
  - **密码**：`1234`

{% details "使用自定义旁路布防的 YAML 示例" %}

{% example %}
action: |
  action: alarm_control_panel.alarm_arm_custom_bypass
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    code: "1234"
{% endexample %}

{% enddetails %}

### 自动化：窗户未关时使用旁路布防

如果您离开家时窗户仍然开着，可以使用自定义旁路布防警报，而不是完全不布防。这样，房子的其余部分仍受到保护。

- **触发器**：状态改变
  - **实体**：Paulus person
  - **变为**：离家
- **条件**：状态
  - **实体**：客厅窗户传感器
  - **状态**：打开
- **动作**：使用自定义旁路布防警报
  - **目标**：家庭警报
  - **密码**：`1234`

{% details "窗户打开时使用旁路布防的 YAML 示例" %}

{% example %}
automation: |
  alias: "Arm with bypass when window open"
  triggers:
    - trigger: state
      entity_id: person.paulus
      to: not_home
  conditions:
    - condition: state
      entity_id: binary_sensor.living_room_window
      state: "on"
  actions:
    - action: alarm_control_panel.alarm_arm_custom_bypass
      target:
        entity_id: alarm_control_panel.home_alarm
      data:
        code: "1234"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
