---
title: "锁定锁"
action: lock.lock
domain: lock
description: "锁定一个或多个锁。"
related_actions:
  - lock.unlock
---

**锁定锁** 动作让你可以从自动化或脚本中锁好门。当你希望 Home Assistant 在某个日常流程之后锁门时使用它，例如所有人都离开时，或者门长时间未锁时。

{% include actions/ui_header.md %}

要在自动化或脚本中使用此动作：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有自动化或脚本，或选择 **创建** 以开始一个新的。
3. 如果你正在设置新自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们在其他内容调用它们时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 选择你想要控制的内容。在 **按目标**（见[目标](#targets)）下，选择你的锁所在的区域，例如你的前门或车库入口。你也可以选择楼层、设备、特定实体或标签。
6. 从为该目标显示的动作中，选择 **锁定锁**。
7. _可选_：如果你的锁需要，请输入 **代码**。
8. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Code:
  description: 如果你的锁需要，则在锁门时使用的代码。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `lock.lock`。一个基本示例如下：

{% example %}
action: |
  action: lock.lock
  target:
    entity_id: lock.front_door
{% endexample %}

这会锁定 `lock.front_door`。

如果你的锁需要代码，请将其包含在 `data` 部分：

{% example %}
action: |
  action: lock.lock
  target:
    entity_id: lock.front_door
  data:
    code: "1234"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
code:
  description: >
    如果你的锁需要，则在锁门时使用的代码。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md %}

## 须知

- 有些锁需要代码，有些则不需要。
- 锁可能已经由其集成配置了默认代码。
- 要执行相反动作，请使用[解锁](/home-assistant/actions/lock.unlock/)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每晚锁定前门

如果你想要一个简单的每晚例行流程，在每天傍晚的同一时间锁定前门。此自动化会在晚上 11 点锁门。

- **触发器**：时间：23:00
- **动作**：锁定锁
  - **目标**：前门锁

{% details "每晚锁定前门的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lock the front door every night"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: lock.lock
      target:
        entity_id: lock.front_door
{% endexample %}

{% enddetails %}

### 自动化：后门保持未锁 10 分钟后将其锁定

如果后门经常被忘记上锁，你可以让 Home Assistant 为你锁好它。此自动化会在后门保持未锁 10 分钟后将其锁定。

- **触发器**：锁已解锁
  - **目标**：后门锁
  - **触发时机**：每个
  - **持续至少**：`00:10:00`
- **动作**：锁定锁

{% details "门保持未锁后将其锁定的 YAML 示例" %}

{% example %}
automation: |
  alias: "Lock the back door after 10 minutes"
  triggers:
    - trigger: lock.unlocked
      target:
        entity_id: lock.back_door
      options:
        behavior: each
        for: "00:10:00"
  actions:
    - action: lock.lock
      target:
        entity_id: lock.back_door
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
