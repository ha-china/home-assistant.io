---
title: "布防报警器度假模式"
action: alarm_control_panel.alarm_arm_vacation
domain: alarm_control_panel
description: "将报警控制面板布防为度假模式。如果你的报警面板需要密码，可以选择性地提供密码。"
related_actions:
  - alarm_control_panel.alarm_disarm
  - alarm_control_panel.alarm_arm_away
---

**布防报警器度假模式**动作会将你的报警控制面板布防为度假模式。要出远门？度假模式会在你离家数天或数周期间为你的家提供最高级别的保护。某些报警面板会使用此模式来启用额外的监控或更长的警报时间窗口。

此动作适用于 Home Assistant 中任何支持度假模式的报警控制面板{% term entity %}。如果报警器已处于度假模式布防状态，调用该动作不会有任何效果。

{% include actions/ui_header.md %}

要从自动化或脚本中将报警器布防为度假模式：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你的报警面板所在的区域（例如你的走廊或玄关）。你也可以选择楼层、设备、特定实体或标签。
6. 从该目标显示的动作中，选择 **布防报警器度假模式**。
7. _可选_：如果你的报警面板需要密码，请输入 **密码**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Code:
  description: 布防报警器的密码。并非每个报警面板在布防时都需要密码。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `alarm_control_panel.alarm_arm_vacation`。一个基本示例如下所示：

{% example %}
action: |
  action: alarm_control_panel.alarm_arm_vacation
  target:
    entity_id: alarm_control_panel.home_alarm
{% endexample %}

这会在没有密码的情况下将 `alarm_control_panel.home_alarm` 布防为度假模式。

如果你的报警面板需要密码，请在 `data` 部分包含它：

{% example %}
action: |
  action: alarm_control_panel.alarm_arm_vacation
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    code: "1234"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
code:
  description: >
    布防报警器的密码。并非每个报警面板在布防时都需要密码。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 须知

- **布防报警器度假模式**动作适用于 Home Assistant 中任何支持度假模式的报警控制面板{% term entity %}。
- 度假模式专为长时间外出而设计。根据你的报警面板不同，它会以更高的灵敏度或更长的警报器持续时间来激活所有传感器和区域。
- 是否需要密码取决于你的报警面板及其配置。
- 对于较短的出行，[布防报警器离家模式](/home-assistant/actions/alarm_control_panel.alarm_arm_away/)通常就足够了。当你返回时要撤防，请使用[撤防报警器](/home-assistant/actions/alarm_control_panel.alarm_disarm/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 动作：从脚本切换到度假模式

创建一个“出发度假”脚本，将报警器布防为度假模式。你可以另外将其他离家任务添加到同一个脚本中。

- **动作**：布防报警器度假模式
  - **目标**：家庭报警器
  - **密码**：`1234`

{% details "使用密码布防度假模式的 YAML 示例" %}

{% example %}
action: |
  action: alarm_control_panel.alarm_arm_vacation
  target:
    entity_id: alarm_control_panel.home_alarm
  data:
    code: "1234"
{% endexample %}

{% enddetails %}

### 自动化：离家 24 小时后布防度假模式

如果所有人都已离家一整天，则自动将报警器从离家模式升级为度假模式。这样你无需在出行前记得切换模式，就能获得更长时间的保护。

- **触发器**：区域占用已清除
  - **区域**：家（`zone.home`）
  - **至少持续**：24:00:00
- **动作**：布防报警器度假模式
  - **目标**：家庭报警器
  - **密码**：`1234`

{% details "24 小时后升级为度假模式的 YAML 示例" %}

{% example %}
automation: |
  alias: "离家 24 小时后布防度假模式"
  triggers:
    - trigger: zone.occupancy_cleared
      options:
        zone: zone.home
        for: "24:00:00"
  actions:
    - action: alarm_control_panel.alarm_arm_vacation
      target:
        entity_id: alarm_control_panel.home_alarm
      data:
        code: "1234"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
