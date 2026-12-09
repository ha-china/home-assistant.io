---
title: "打开锁"
action: lock.open
domain: lock
description: "打开一个或多个支持开门的锁的锁舌。"
related_actions:
  - lock.unlock
---

**打开锁**（Open lock）动作可让您在自动化或脚本中打开受支持的锁的锁舌。当您希望 Home Assistant 在短暂、特定的时刻打开门时可以使用它，例如在确认来访者身份后放行。

**打开锁**与[解锁锁](/home-assistant/actions/lock.unlock/)的区别在于：**打开锁**会在支持该功能的锁上打开门锁舌，而**解锁锁**只是将锁切换到已解锁状态。如果您希望门立即可推开，请使用**打开锁**。如果您只想解锁门，请使用[解锁锁](/home-assistant/actions/lock.unlock/)。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建**来新建一个。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您要控制的对象。在**按目标**下（参见[目标](#targets)），选择您的锁所在的区域，例如您的前门或车库入口。您也可以选择楼层、设备、特定实体或标签。
6. 从该目标显示的动作中，选择**打开锁**。
7. _可选_：如果您的锁需要密码，请输入**密码**。
8. 选择**保存**。

### 用户界面中的选项

{% options_ui %}
Code:
  description: 打开锁时使用的密码（如果您的锁需要密码）。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `lock.open`。一个基本示例如下：

{% example %}
action: |
  action: lock.open
  target:
    entity_id: lock.front_door
{% endexample %}

这会打开 `lock.front_door` 的锁舌。

如果您的锁需要密码，请将其包含在 `data` 部分：

{% example %}
action: |
  action: lock.open
  target:
    entity_id: lock.front_door
  data:
    code: "1234"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
code:
  description: >
    打开锁时使用的密码（如果您的锁需要密码）。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持开门或打开锁舌的锁。
- 有些锁需要密码，有些则不需要。
- 锁可能已由其集成配置了默认密码。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：到家时打开前门

如果您有一个支持开门的可上锁大门，Home Assistant 可以在您到达时打开它。此自动化会在您的人员实体变为“在家”时打开前门。

- **触发器**：状态改变
  - **实体**：Alex person
  - **变为**：Home
- **动作**：打开锁
  - **目标**：前门锁

{% details "到家时打开前门的 YAML 示例" %}

{% example %}
automation: |
  alias: "Open the front gate on arrival"
  triggers:
    - trigger: state
      entity_id: person.alex
      to: home
  actions:
    - action: lock.open
      target:
        entity_id: lock.front_gate
{% endexample %}

{% enddetails %}

### 自动化：按下按钮后打开楼门

如果您使用用户创建的 {% term helper %} 来提供仪表盘按钮，则可以使用该辅助元素（helper）打开受支持的门。此自动化会在该辅助元素被打开时打开楼门。使用此示例前，请先单独创建该辅助元素。

- **触发器**：状态改变
  - **实体**：Open building door helper
  - **变为**：On
- **动作**：打开锁
  - **目标**：楼门锁

{% details "通过辅助元素开门的 YAML 示例" %}

{% example %}
automation: |
  alias: "Open the building door from a helper"
  triggers:
    - trigger: state
      entity_id: input_boolean.open_building_door
      to: "on"
  actions:
    - action: lock.open
      target:
        entity_id: lock.building_door
    - action: input_boolean.turn_off
      target:
        entity_id: input_boolean.open_building_door
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
