---
title: "撤防报警"
action: alarm_control_panel.alarm_disarm
domain: alarm_control_panel
description: "撤防报警控制面板。如果你的报警面板需要代码，可选择提供代码。"
related_actions:
  - alarm_control_panel.alarm_arm_away
  - alarm_control_panel.alarm_arm_home
---

**撤防报警**动作会撤防你的报警控制面板。想象一下：漫长的一天结束后，你从前门走进来，报警器自动为你撤防。无需匆忙赶到键盘前，也无需手忙脚乱地输入代码。

此动作适用于 Home Assistant 中的任何报警控制面板 {% term entity %}。如果报警已处于撤防状态，调用该动作不会产生任何效果。

{% include actions/ui_header.md %}

要从自动化或脚本中撤防报警：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **创建** 来新建一个。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。当其他对象调用它们时，它们才会运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 选择要控制的对象。在 **按目标**（参见[目标](#targets)）下，选择报警控制面板所在的区域（例如走廊或入口处）。你也可以选择楼层、设备、特定实体或标签。
6. 从该目标显示的动作中，选择 **撤防报警**。
7. _可选_：如果你的报警控制面板需要代码，请输入 **代码**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Code:
  description: 用于撤防报警的代码。并非每个报警控制面板都需要代码。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `alarm_control_panel.alarm_disarm`。基本示例如下：

{% example %}
action: |
  action: alarm_control_panel.alarm_disarm
  target:
    entity_id: alarm_control_panel.home_alarm
{% endexample %}

这会在没有代码的情况下撤防 `alarm_control_panel.home_alarm`。

如果你的报警控制面板需要代码，请将其包含在 `data` 部分中：

{% example %}
action: |
  action: alarm_control_panel.alarm_disarm
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    code: "1234"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
code:
  description: >
    用于撤防报警的代码。并非每个报警控制面板都需要代码。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 须知

- **撤防报警**动作适用于 Home Assistant 中的任何报警控制面板 {% term entity %}。
- 如果报警已处于撤防状态，调用此动作不会产生任何效果。
- 是否需要代码取决于你的报警控制面板及其配置。有些面板始终需要代码，另一些则从不需要。
- 撤防后如需重新布防，请使用[离家布防](/home-assistant/actions/alarm_control_panel.alarm_arm_away/)或[在家布防](/home-assistant/actions/alarm_control_panel.alarm_arm_home/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 动作：使用代码撤防报警

使用 PIN 码撤防家庭报警。适合作为仪表盘上的快捷动作，或从脚本中调用。

- **动作**：撤防报警
  - **目标**：家庭报警
  - **代码**：`1234`

{% details "YAML example for disarming with a code" %}

{% example %}
action: |
  action: alarm_control_panel.alarm_disarm
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    code: "1234"
{% endexample %}

{% enddetails %}

### 自动化：到家时撤防

当你驶入车道且手机报告你已到家时，自动撤防报警。再也不用赶在警报响起前冲向键盘。

- **触发器**：状态变化
  - **实体**：Paulus 人员
  - **到**：在家
- **动作**：撤防报警
  - **目标**：家庭报警
  - **代码**：`1234`

{% details "YAML example for disarming on arrival" %}

{% example %}
automation: |
  alias: "Disarm alarm on arrival"
  triggers:
    - trigger: state
      entity_id: person.paulus
      to: home
  actions:
    - action: alarm_control_panel.alarm_disarm
      target:
        entity_id: alarm_control_panel.home_alarm
      data:
        code: "1234"
{% endexample %}

{% enddetails %}

### 自动化：工作日每天早上撤防

早上打开卧室门时，不会响起刺耳的警报，让你从容开始新的一天。在工作日早上 7 点自动撤防。

- **触发器**：时间：07:00
- **条件**：时间
  - **星期几**：星期一、星期二、星期三、星期四、星期五
- **动作**：撤防报警
  - **目标**：家庭报警
  - **代码**：`1234`

{% details "YAML example for a weekday morning disarm" %}

{% example %}
automation: |
  alias: "Disarm alarm on weekday mornings"
  triggers:
    - trigger: time
      at: "07:00:00"
  conditions:
    - condition: time
      weekday:
        - mon
        - tue
        - wed
        - thu
        - fri
  actions:
    - action: alarm_control_panel.alarm_disarm
      target:
        entity_id: alarm_control_panel.home_alarm
      data:
        code: "1234"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
