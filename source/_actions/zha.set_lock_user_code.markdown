---
title: "设置门锁用户代码"
action: zha.set_lock_user_code
domain: zha
description: "将用户代码存储到 Zigbee 门锁的一个槽位中。"
related_actions:
  - zha.enable_lock_user_code
  - zha.disable_lock_user_code
  - zha.clear_lock_user_code
---

使用此操作将用户代码存储到 Zigbee 门锁的一个槽位中。这让你可以通过自动化或脚本来设置或更改 PIN 码，例如向访客发放临时代码，并在其离开后更改。

{% include actions/ui_header.md %}

要通过自动化或脚本设置门锁用户代码：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你要创建新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择你要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择你要设置代码的门锁。
6. 在该目标显示的动作中，在 **Zigbee Home Automation** 下，选择 **设置门锁用户代码**。
7. 设置代码槽位和代码。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Code slot:
  description: 用于存储代码的槽位。
Code:
  description: 要存储到槽位中的代码。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作引用为 `zha.set_lock_user_code`。一个基本示例如下：

{% example %}
action: |
  action: zha.set_lock_user_code
  target:
    entity_id: lock.front_door
  data:
    code_slot: 1
    user_code: "1234"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
code_slot:
  description: 用于存储代码的槽位。
  required: true
  type: integer
user_code:
  description: 要存储到槽位中的代码。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="lock" %}

## 了解更多

- 可用槽位的数量和允许的代码长度取决于门锁。例如，Kwikset 954 支持槽位 1 到 32，以及 4 到 8 位数字的代码。
- 在已有代码的槽位中设置代码会覆盖现有代码。

{% include actions/stuck.md %}

{% include actions/related.md %}
