---
title: "在家即时布防"
action: totalconnect.arm_home_instant
domain: totalconnect
description: "以在家模式布防报警面板，且无进入延迟。"
related_actions:
  - totalconnect.arm_away_instant
---

使用此操作以在家模式布防您的 Total Connect 报警面板，且无进入延迟。在零进入延迟下，如果进入或外出区域被触发，警报会立即响起，而不会给您时间撤防。这相当于大多数报警面板上的“在家即时布防”（arm stay instant）。

{% include actions/ui_header.md %}

要在自动化或脚本中以在家即时模式布防：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您想要控制的区域、楼层、设备、标签或实体（entity）。
6. 在该目标显示的动作中，在 **Total Connect** 下，选择 **Arm home instant**。
7. 选择 **Save**。

### 用户界面中的选项

此操作除目标外没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `totalconnect.arm_home_instant`。一个基本示例如下：

{% example %}
action: |
  action: totalconnect.arm_home_instant
  target:
    entity_id: alarm_control_panel.home
{% endexample %}

这会以在家模式和零进入延迟布防 `alarm_control_panel.home`。

### YAML 中的选项

此操作除目标外没有其他附加 YAML 选项。

{% include actions/targets.md domain="alarm_control_panel" %}

## 注意事项

- 在零进入延迟下，没有撤防的宽限期。布防状态下，如果进入或外出区域被打开，警报会立即触发。
- 如需正常的进入延迟，请改用 [Arm alarm home](/home-assistant/actions/alarm_control_panel.alarm_arm_home/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：日落时在家即时布防

使用此自动化，每天傍晚日落时以在家模式布防面板，且无进入延迟。

- **触发器**：日落
- **动作**：Total Connect: Arm home instant
  - **目标**：家庭报警面板

{% details "YAML example for arming home instant at sunset" %}

{% example %}
automation: |
    alias: "Arm home instant at sunset"
    triggers:
      - trigger: sun.sunset
    actions:
      - action: totalconnect.arm_home_instant
        target:
          entity_id: alarm_control_panel.home
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
