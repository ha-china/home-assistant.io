---
title: "离家即时布防"
action: totalconnect.arm_away_instant
domain: totalconnect
description: "以离家模式布防报警面板，且无进入延时。"
related_actions:
  - totalconnect.arm_home_instant
---

使用此操作可将您的 Total Connect 报警面板以离家模式布防，且无进入延时。在零进入延时的情况下，一旦进入或外出地理位置区域（zone）被触发，警报会立即响起，而不会给您撤防的时间。这相当于大多数报警面板上的“离家即时布防”（arm away instant）。

{% include actions/ui_header.md %}

要在自动化或脚本中使用离家即时布防：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您要控制的区域、楼层、设备、标签或实体（entity）。
6. 在该目标显示的动作中，在 **Total Connect** 下，选择 **Arm away instant**。
7. 选择 **Save**。

### 界面中的选项

除目标外，此操作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `totalconnect.arm_away_instant`。一个基本示例如下：

{% example %}
action: |
  action: totalconnect.arm_away_instant
  target:
    entity_id: alarm_control_panel.home
{% endexample %}

这会以离家模式和零进入延时布防 `alarm_control_panel.home`。

### YAML 中的选项

除目标外，此操作没有其他附加 YAML 选项。

{% include actions/targets.md domain="alarm_control_panel" %}

## 需要了解的信息

- 在零进入延时下，没有撤防的宽限期。布防状态下，一旦进入或外出地理位置区域被打开，警报会立即触发。
- 如需正常的进入延时，请改用 [Arm alarm away](/home-assistant/actions/alarm_control_panel.alarm_arm_away/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：所有人离开时离家即时布防

使用此自动化，当最后一个人离开家后，以离家模式且无进入延时布防面板。

- **触发器**：状态改变
  - **实体**：Home 地理位置区域
  - **到**：0
- **动作**：Total Connect: Arm away instant
  - **目标**：家庭报警面板

{% details "YAML example for arming away instant when everyone leaves" %}

{% example %}
automation: |
    alias: "Arm away instant when everyone leaves"
    triggers:
      - trigger: state
        entity_id: zone.home
        to: "0"
    actions:
      - action: totalconnect.arm_away_instant
        target:
          entity_id: alarm_control_panel.home
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
