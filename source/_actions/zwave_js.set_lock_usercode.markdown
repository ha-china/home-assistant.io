---
title: "设置门锁用户码"
action: zwave_js.set_lock_usercode
domain: zwave_js
description: "在 Z-Wave 门锁的码槽中设置用户码。"
related_actions:
  - zwave_js.clear_lock_usercode
  - zwave_js.get_lock_usercode
---

使用此动作在 Z-Wave 门锁的指定码槽中设置用户码，例如为访客或保洁人员提供专属 PIN 码。有效的用户码至少为 4 位数字。

对于支持每个用户拥有多个凭据的门锁，建议改用更新的[设置用户](/home-assistant/actions/zwave_js.set_user/)和[设置凭据](/home-assistant/actions/zwave_js.set_credential/)动作。

{% include actions/ui_header.md %}

要从自动化或脚本中设置门锁用户码：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标](#targets)），选择要设置用户码的门锁。
6. 在该目标显示的动作中，在 **Z-Wave** 下，选择 **Set lock user code**。
7. 设置 **Code slot** 和 **Code**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Code slot:
  description: 要设置用户码的码槽。
  required: true
Code:
  description: 要在码槽中设置的用户码。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `zwave_js.set_lock_usercode`。基本示例如下：

{% example %}
action: |
  action: zwave_js.set_lock_usercode
  target:
    entity_id: lock.front_door
  data:
    code_slot: 1
    usercode: "1234"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
code_slot:
  description: 要设置用户码的码槽。
  required: true
  type: integer
usercode:
  description: 要在码槽中设置的用户码。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="lock" %}

## 了解更多

- 有效的用户码至少为 4 位数字。
- 在 YAML 中为用户码加引号，例如 `"0123"`，以保留前导零。

{% include actions/stuck.md %}

{% include actions/related.md %}
