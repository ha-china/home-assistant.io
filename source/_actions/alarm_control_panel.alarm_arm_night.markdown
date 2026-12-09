---
title: "夜间布防警报"
action: alarm_control_panel.alarm_arm_night
domain: alarm_control_panel
description: "以夜间模式布防警报控制面板。如果您的警报面板需要密码，可以选择提供密码。"
related_actions:
  - alarm_control_panel.alarm_disarm
  - alarm_control_panel.alarm_arm_home
---

**夜间布防警报**操作会以夜间模式布防您的警报控制面板。无需动手即可实现睡前安防。夜间模式通常会在您睡觉时保护房屋外围和选定的内部区域，因此即使您深夜去厨房也不会触发警报，同时保持安全。

此操作适用于 Home Assistant 中任何支持夜间模式的警报控制面板{% term entity %}。如果警报已处于夜间布防状态，调用此操作不会有任何效果。

{% include actions/ui_header.md %}

要从自动化或脚本中以夜间模式布防警报：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您要控制的对象。在**按目标**下（参见[目标](#targets)），选择您的警报面板所在的区域（例如走廊或玄关）。您也可以选择楼层、设备、特定实体或标签。
6. 从该目标显示的动作中，选择**夜间布防警报**。
7. _可选_：如果您的警报面板需要密码，请输入**密码**。
8. 选择**保存**。

### UI 中的选项

{% options_ui %}
Code:
  description: 布防警报所需的密码。并非所有警报面板布防时都需要密码。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `alarm_control_panel.alarm_arm_night`。一个基本示例如下：

{% example %}
action: |
  action: alarm_control_panel.alarm_arm_night
  target:
    entity_id: alarm_control_panel.home_alarm
{% endexample %}

这会以夜间模式布防 `alarm_control_panel.home_alarm`，无需密码。

如果您的警报面板需要密码，请将其包含在 `data` 部分中：

{% example %}
action: |
  action: alarm_control_panel.alarm_arm_night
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

- **夜间布防警报**操作适用于 Home Assistant 中任何支持夜间模式的警报控制面板{% term entity %}。
- 夜间模式与在家模式类似，但专为睡眠时段设计。它激活哪些区域取决于您的警报面板配置。
- 是否需要密码取决于您的警报面板及其配置。
- 如果您仍在家但需要更全面的保护，请考虑[在家布防警报](/home-assistant/actions/alarm_control_panel.alarm_arm_home/)。早上要撤防警报，请使用[警报撤防](/home-assistant/actions/alarm_control_panel.alarm_disarm/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 动作：从仪表盘切换到夜间模式

添加一个仪表盘磁贴，只需轻点一下即可以夜间模式布防警报。上楼前快速锁定全屋的好方法。

- **动作**：夜间布防警报
  - **目标**：Home alarm
  - **密码**：`1234`

{% details "带密码夜间布防的 YAML 示例" %}

{% example %}
action: |
  action: alarm_control_panel.alarm_arm_night
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    code: "1234"
{% endexample %}

{% enddetails %}

### 自动化：睡前布防夜间模式

晚上 11 点，自动将警报切换到夜间模式。您无需走到键盘前，就可以在房屋受到保护的情况下安然入睡。

- **触发器**：时间：23:00
- **动作**：夜间布防警报
  - **目标**：Home alarm
  - **密码**：`1234`

{% details "睡前夜间模式自动化的 YAML 示例" %}

{% example %}
automation: |
  alias: "Arm night mode at bedtime"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: alarm_control_panel.alarm_arm_night
      target:
        entity_id: alarm_control_panel.home_alarm
      data:
        code: "1234"
{% endexample %}

{% enddetails %}

### 自动化：卧室灯关闭时布防夜间模式

当卧室的最后一盏灯关闭时，以夜间模式布防警报。这将您的安防与您的实际作息绑定，而不是固定时间。

- **触发器**：状态改变
  - **实体**：Bedroom light
  - **变为**：Off 
- **动作**：夜间布防警报
  - **目标**：Home alarm
  - **密码**：`1234`

{% details "卧室灯关闭时夜间布防的 YAML 示例" %}

{% example %}
automation: |
  alias: "Arm night mode when bedroom lights off"
  triggers:
    - trigger: state
      entity_id: light.bedroom
      to: "off"
  actions:
    - action: alarm_control_panel.alarm_arm_night
      target:
        entity_id: alarm_control_panel.home_alarm
      data:
        code: "1234"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
