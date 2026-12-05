---
title: "清除锁用户代码"
action: zwave_js.clear_lock_usercode
domain: zwave_js
description: "清除 Z-Wave 锁上某个代码槽位中的用户代码。"
related_actions:
  - zwave_js.set_lock_usercode
  - zwave_js.get_lock_usercode
---

使用此动作清除 Z-Wave 锁上特定代码槽位中的用户代码，例如在客人退房后撤销其 PIN 码。有效的代码槽位介于 1 到 254 之间。

{% include actions/ui_header.md %}

要在自动化或脚本中清除锁用户代码：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标](#targets)），选择要清除代码的锁。
6. 在该目标显示的动作中，在 **Z-Wave** 下，选择 **Clear lock user code**。
7. 设置要清除的 **Code slot**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Code slot:
  description: 要清除用户代码的代码槽位。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `zwave_js.clear_lock_usercode`。一个基本示例如下：

{% example %}
action: |
  action: zwave_js.clear_lock_usercode
  target:
    entity_id: lock.front_door
  data:
    code_slot: 1
{% endexample %}

### YAML 中的选项

{% options_yaml %}
code_slot:
  description: 要清除用户代码的代码槽位。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="lock" %}

## 了解更多

- 有效的代码槽位介于 1 到 254 之间。

{% include actions/stuck.md %}

{% include actions/related.md %}
