---
title: "禁用门锁用户"
action: zha.disable_lock_user_code
domain: zha
description: "禁用 Zigbee 门锁上某个槽位中的用户码。"
related_actions:
  - zha.enable_lock_user_code
  - zha.set_lock_user_code
  - zha.clear_lock_user_code
---

使用此动作可以禁用存储在 Zigbee 门锁某个槽位中的用户码。该用户码仍保留在槽位中，因此之后可以再次启用它。例如，在访客到访之间临时停用访客码而无需删除它，这非常方便。

{% include actions/ui_header.md %}

要在自动化或脚本中禁用门锁用户码：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择包含要禁用用户码的门锁。
6. 在该目标显示的动作中，在 **Zigbee Home Automation** 下，选择 **禁用门锁用户**。
7. 设置用户码槽位。
8. 选择 **保存**。

### 用户界面中的选项

{% options_ui %}
Code slot:
  description: 要禁用的用户码所在的槽位。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `zha.disable_lock_user_code`。一个基本示例如下：

{% example %}
action: |
  action: zha.disable_lock_user_code
  target:
    entity_id: lock.front_door
  data:
    code_slot: 1
{% endexample %}

### YAML 中的选项

{% options_yaml %}
code_slot:
  description: 要禁用的用户码所在的槽位。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="lock" %}

## 了解更多

- 用户码会保留在槽位中。要再次启用它，请使用[启用门锁用户](/home-assistant/actions/zha.enable_lock_user_code/)动作。要将其完全删除，请使用[清除门锁用户](/home-assistant/actions/zha.clear_lock_user_code/)动作。

{% include actions/stuck.md %}

{% include actions/related.md %}
