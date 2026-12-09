---
title: "解锁门锁"
action: lock.unlock
domain: lock
description: "解锁一个或多个门锁。"
related_actions:
  - lock.lock
  - lock.open
---

**解锁门锁（Unlock lock）** 动作可让您从自动化或脚本中释放门锁。当您希望 Home Assistant 让人进门、为到家做好准备，或从紧急逃生路径中减少一个步骤时，可以使用它。

**解锁门锁** 与 [打开门锁](/home-assistant/actions/lock.open/) 的区别在于：**解锁门锁** 只会将门锁变为已解锁状态，而 **打开门锁** 会在支持该功能的门锁上打开门闩。如果您想解锁门但不打开门闩，请使用 **解锁门锁**。如果您希望门可以直接推开，请使用 [打开门锁](/home-assistant/actions/lock.open/)。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **创建** 来新建一个。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他对象调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见 [目标](#targets)），选择您的门锁所在的区域，例如前门或车库入口。您也可以选择楼层、设备、特定实体或标签。
6. 从该目标显示的动作中，选择 **解锁门锁**。
7. _可选_：如果您的门锁需要，请输入 **代码**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
代码:
  description: 如果您的门锁需要，解锁门时使用的代码。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `lock.unlock`。一个基本示例如下：

{% example %}
action: |
  action: lock.unlock
  target:
    entity_id: lock.front_door
{% endexample %}

这会解锁 `lock.front_door`。

如果您的门锁需要代码，请将其包含在 `data` 部分：

{% example %}
action: |
  action: lock.unlock
  target:
    entity_id: lock.front_door
  data:
    code: "1234"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
code:
  description: >
    如果您的门锁需要，解锁门时使用的代码。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 注意事项

- 有些门锁需要代码，有些则不需要。
- 门锁的集成可能已经配置了默认代码。
- 要在支持的门锁上打开门闩而不仅仅是解锁，请使用 [打开](/home-assistant/actions/lock.open/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：到家时解锁前门

如果您希望到家过程更顺畅，Home Assistant 可以在您到家时解锁前门。此自动化会在您的人员实体变为在家状态时解锁门。

- **触发器**：状态变化
  - **实体**：Alex 人员
  - **到**：在家
- **动作**：解锁门锁
  - **目标**：前门门锁

{% details "YAML example for unlocking the front door on arrival" %}

{% example %}
automation: |
  alias: "Unlock the front door on arrival"
  triggers:
    - trigger: state
      entity_id: person.alex
      to: home
  actions:
    - action: lock.unlock
      target:
        entity_id: lock.front_door
{% endexample %}

{% enddetails %}

### 自动化：烟雾报警时解锁前门

如果您希望在紧急情况下减少一个步骤，Home Assistant 可以在检测到烟雾时解锁前门。此自动化会在烟雾传感器报告烟雾时立即解锁门。

- **触发器**：状态变化
  - **实体**：走廊烟雾传感器
  - **到**：检测到
- **动作**：解锁门锁
  - **目标**：前门门锁

{% details "YAML example for unlocking a door during a smoke alarm" %}

{% example %}
automation: |
  alias: "Unlock the front door when smoke is detected"
  triggers:
    - trigger: state
      entity_id: binary_sensor.hall_smoke
      to: "on"
  actions:
    - action: lock.unlock
      target:
        entity_id: lock.front_door
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
