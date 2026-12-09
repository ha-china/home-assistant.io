---
title: "启用门锁用户"
action: zha.enable_lock_user_code
domain: zha
description: "启用 Zigbee 门锁上某个槽位中的用户码。"
related_actions:
  - zha.disable_lock_user_code
  - zha.set_lock_user_code
  - zha.clear_lock_user_code
---

使用此操作可以启用存储在 Zigbee 门锁某个槽位中的用户码。这样，您可以在用户码被禁用后重新启用它，例如为再次到访的客人重新激活访客码，而无需重新设置。

{% include actions/ui_header.md %}

要从自动化或脚本中启用门锁用户码：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标](#targets)），选择包含您要启用的用户码的门锁。
6. 在该目标显示的动作中，在 **Zigbee Home Automation** 下，选择 **Enable lock user**。
7. 设置用户码槽位。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Code slot:
  description: 要启用的用户码所在的槽位。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `zha.enable_lock_user_code`。一个基本示例如下：

{% example %}
action: |
  action: zha.enable_lock_user_code
  target:
    entity_id: lock.front_door
  data:
    code_slot: 1
{% endexample %}

### YAML 中的选项

{% options_yaml %}
code_slot:
  description: 要启用的用户码所在的槽位。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="lock" %}

## 了解更多

- 该槽位必须已经存有用户码。要存储新的用户码，请使用 [Set lock user code](/home-assistant/actions/zha.set_lock_user_code/) 操作。

{% include actions/stuck.md %}

{% include actions/related.md %}
