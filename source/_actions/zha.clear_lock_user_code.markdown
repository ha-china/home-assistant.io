---
title: "清除锁用户"
action: zha.clear_lock_user_code
domain: zha
description: "从 Zigbee 锁的某个槽位中移除用户码。"
related_actions:
  - zha.set_lock_user_code
  - zha.enable_lock_user_code
  - zha.disable_lock_user_code
---

使用此动作从 Zigbee 锁的某个槽位中移除用户码。这会释放该槽位并永久删除该用户码，例如在客人退房后撤销其访问权限。

{% include actions/ui_header.md %}

要在自动化或脚本中清除锁用户码：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择带有要清除的用户码的锁。
6. 在该目标显示的动作中，在 **Zigbee Home Automation** 下，选择 **Clear lock user**。
7. 设置码槽位。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Code slot:
  description: 要清除用户码的槽位。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `zha.clear_lock_user_code`。一个基本示例如下：

{% example %}
action: |
  action: zha.clear_lock_user_code
  target:
    entity_id: lock.front_door
  data:
    code_slot: 1
{% endexample %}

### YAML 中的选项

{% options_yaml %}
code_slot:
  description: 要清除用户码的槽位。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="lock" %}

## 请注意

- 清除用户码是永久性的。要再次使用该用户码，请使用[设置锁用户码](/home-assistant/actions/zha.set_lock_user_code/)动作重新存储它。若要保留该用户码但将其停用，请改用[禁用锁用户](/home-assistant/actions/zha.disable_lock_user_code/)动作。

{% include actions/stuck.md %}

{% include actions/related.md %}
