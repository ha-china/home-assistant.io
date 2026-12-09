---
title: "触发警报"
action: alarm_control_panel.alarm_trigger
domain: alarm_control_panel
description: "手动触发警报控制面板。如果您的警报面板需要密码，可以选择提供密码。"
related_actions:
  - alarm_control_panel.alarm_disarm
---

**触发警报**（Trigger alarm）动作会手动触发您的警报控制面板。这对于测试您的警报设置非常有用，可以确保警笛、通知和自动化都能正确响应。在紧急情况下，您也可以使用它按需发出警报。

此动作适用于 Home Assistant 中任何支持触发的警报控制面板{% term entity %}。

{% include actions/ui_header.md %}

要在自动化或脚本中触发警报：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**（When）部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**（Then do）部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**（By target）下（参见[目标](#targets)），选择您的警报面板所在的区域（例如走廊或入口）。您也可以选择楼层、设备、特定实体或标签。
6. 从该目标显示的动作中，选择**触发警报**。
7. _可选_：如果您的警报面板需要密码，请输入**密码**（Code）。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Code:
  description: 触发警报所需的密码。并非所有警报面板触发时都需要密码。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `alarm_control_panel.alarm_trigger`。一个基本示例如下：

{% example %}
action: |
  action: alarm_control_panel.alarm_trigger
  target:
    entity_id: alarm_control_panel.home_alarm
{% endexample %}

这会在不带密码的情况下触发 `alarm_control_panel.home_alarm`。

如果您的警报面板需要密码，请将其包含在 `data` 部分中：

{% example %}
action: |
  action: alarm_control_panel.alarm_trigger
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    code: "1234"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
code:
  description: >
    触发警报所需的密码。并非所有警报面板触发时都需要密码。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- **触发警报**动作适用于 Home Assistant 中任何支持触发的警报控制面板{% term entity %}。
- 触发警报会将其设置为已触发状态，这通常会鸣响警笛并发送通知。在生产环境中使用时请谨慎。
- 是否需要密码取决于您的警报面板及其配置。
- 要在触发后使警报静音，请使用[解除警报](/home-assistant/actions/alarm_control_panel.alarm_disarm/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 动作：触发警报以进行测试

手动触发警报以验证您的警笛和通知自动化是否正常工作。确认一切正常后，请记得再次解除警报。

- **动作**：触发警报
  - **目标**：家庭警报

{% details "手动触发警报的 YAML 示例" %}

{% example %}
action: |
  action: alarm_control_panel.alarm_trigger
  target:
    entity_id: alarm_control_panel.home_alarm
{% endexample %}

{% enddetails %}

### 自动化：按下紧急按钮时触发警报

连接一个物理按钮以立即触发警报。将按钮放置在隐蔽的位置，以便在紧急情况下能快速发出警报。

- **触发器**：状态改变
  - **实体**：紧急按钮传感器
  - **到**：On
- **动作**：触发警报
  - **目标**：家庭警报

{% details "紧急按钮触发警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Panic button triggers alarm"
  triggers:
    - trigger: state
      entity_id: binary_sensor.panic_button
      to: "on"
  actions:
    - action: alarm_control_panel.alarm_trigger
      target:
        entity_id: alarm_control_panel.home_alarm
{% endexample %}

{% enddetails %}

### 自动化：检测到烟雾时触发警报

如果烟雾传感器在警报未解除时被触发，则触发警报以鸣响警笛并立即向您发出警报。

- **触发器**：状态改变
  - **实体**：烟雾探测器传感器
  - **到**：Detected
- **条件**：非
  - **条件**：状态
    - **实体**：家庭警报
    - **状态**：Disarmed
- **动作**：触发警报
  - **目标**：家庭警报

{% details "检测到烟雾时触发警报的 YAML 示例" %}

{% example %}
automation: |
  alias: "Trigger alarm on smoke detection"
  triggers:
    - trigger: state
      entity_id: binary_sensor.smoke_detector
      to: "on"
  conditions:
    - condition: not
      conditions:
        - condition: state
          entity_id: alarm_control_panel.home_alarm
          state: disarmed
  actions:
    - action: alarm_control_panel.alarm_trigger
      target:
        entity_id: alarm_control_panel.home_alarm
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
