---
title: "设置锁定状态"
action: surepetcare.set_lock_state
domain: surepetcare
description: "更改 Sure Petcare 宠物门的锁定状态。"
---

使用此操作可以更改猫门或宠物门的锁定状态。

{% include actions/ui_header.md %}

要在自动化或脚本中设置锁定状态：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Sure Petcare: Set lock state**。
6. 输入 **Flap ID** 并选择一个 **锁定状态**。
7. 选择 **保存**。

此操作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Flap ID:
  description: 要锁定或解锁的宠物门的 ID。
  required: true
Lock state:
  description: "新的锁定状态：locked_all、locked_in、locked_out 或 unlocked。"
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `surepetcare.set_lock_state`。一个基本示例如下：

{% example %}
action: |
  action: surepetcare.set_lock_state
  data:
    flap_id: 123456
    lock_state: locked_in
{% endexample %}

这会将宠物门设置为“仅可进入”，宠物可以进来但不能出去。

### YAML 中的选项

{% options_yaml %}
flap_id:
  description: 要锁定或解锁的宠物门的 ID。
  required: true
  type: integer
lock_state:
  description: >
    新的锁定状态。可以是 `unlocked`（宠物可以进出）、
    `locked_in`（宠物可以进来但不能出去）、`locked_out`（宠物可以
    出去但不能进来）或 `locked_all`（宠物门双向锁定）。
  required: true
  type: string
{% endoptions_yaml %}

## 了解更多

- 要查找宠物门的 ID，请登录 [surepetcare.io](https://surepetcare.io/)，打开侧边栏并选择您的宠物门。宠物门 ID 是 URL 的最后一部分，例如 `https://surepetcare.io/control/device/FLAP-ID`。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
