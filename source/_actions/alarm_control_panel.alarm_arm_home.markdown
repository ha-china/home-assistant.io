---
title: "在家布防警报"
action: alarm_control_panel.alarm_arm_home
domain: alarm_control_panel
description: "以在家模式布防警报控制面板。如果您的警报面板需要密码，可以选择提供密码。"
related_actions:
  - alarm_control_panel.alarm_disarm
  - alarm_control_panel.alarm_arm_away
---

**在家布防警报**（Arm alarm home）动作会以在家模式布防您的警报控制面板。这非常适合您在室内放松但仍希望周界保持警戒的情况。门窗保持监控，而室内运动传感器保持静默，因此您可以自由活动。

此动作适用于 Home Assistant 中任何支持在家模式的警报控制面板{% term entity %}。如果警报已处于在家布防模式，调用此动作不会有任何效果。

{% include actions/ui_header.md %}

要从自动化或脚本中以在家模式布防警报：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您要控制的对象。在**按目标**下（参见[目标](#targets)），选择您的警报面板所在的区域（例如走廊或玄关）。您也可以选择楼层、设备、特定实体或标签。
6. 在该目标显示的动作中，选择**在家布防警报**。
7. _可选_：如果您的警报面板需要密码，请输入**密码**。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Code:
  description: 布防警报所需的密码。并非所有警报面板布防时都需要密码。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `alarm_control_panel.alarm_arm_home`。一个基本示例如下：

{% example %}
action: |
  action: alarm_control_panel.alarm_arm_home
  target:
    entity_id: alarm_control_panel.home_alarm
{% endexample %}

这会以在家模式布防 `alarm_control_panel.home_alarm`，无需密码。

如果您的警报面板需要密码，请将其包含在 `data` 部分中：

{% example %}
action: |
  action: alarm_control_panel.alarm_arm_home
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

- **在家布防警报**动作适用于 Home Assistant 中任何支持在家模式的警报控制面板{% term entity %}。
- 在家模式通常监控周界传感器（门窗），同时保持室内运动传感器不活动。这让您可以在室内自由活动而不会触发警报。
- 是否需要密码取决于您的警报面板及其配置。
- 离家时若要布防所有地理位置区域，请使用[离家布防警报](/home-assistant/actions/alarm_control_panel.alarm_arm_away/)。若要完全撤防警报，请使用[警报撤防](/home-assistant/actions/alarm_control_panel.alarm_disarm/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 动作：从仪表盘以在家模式布防

在您的仪表盘上设置一个快捷动作，这样您窝在沙发上时只需轻点一下即可布防周界。

- **动作**：在家布防警报
  - **目标**：Home alarm
  - **密码**：`1234`

{% details "带密码在家布防的 YAML 示例" %}

{% example %}
action: |
  action: alarm_control_panel.alarm_arm_home
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    code: "1234"
{% endexample %}

{% enddetails %}

### 自动化：夜间到家时布防周界

当天黑后到家时，自动以在家模式布防警报。在您安顿下来享受夜晚时光的同时，门窗保持受保护状态。

- **触发器**：状态改变
  - **实体**：Paulus person
  - **到**：Home
- **条件**：太阳已落山
- **动作**：在家布防警报
  - **目标**：Home alarm
  - **密码**：`1234`

{% details "夜间到家时在家布防的 YAML 示例" %}

{% example %}
automation: |
  alias: "Arm home mode on nighttime arrival"
  triggers:
    - trigger: state
      entity_id: person.paulus
      to: home
  conditions:
    - condition: sun.is_set
  actions:
    - action: alarm_control_panel.alarm_arm_home
      target:
        entity_id: alarm_control_panel.home_alarm
      data:
        code: "1234"
{% endexample %}

{% enddetails %}

### 自动化：每晚布防周界

每天晚上 10 点，以在家模式布防警报，让您在睡觉时周界保持安全。之后再搭配一个夜间模式自动化，可获得更严密的保护。

- **触发器**：时间：22:00
- **动作**：在家布防警报
  - **目标**：Home alarm
  - **密码**：`1234`

{% details "每晚布防周界的 YAML 示例" %}

{% example %}
automation: |
  alias: "Arm perimeter every evening"
  triggers:
    - trigger: time
      at: "22:00:00"
  actions:
    - action: alarm_control_panel.alarm_arm_home
      target:
        entity_id: alarm_control_panel.home_alarm
      data:
        code: "1234"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
