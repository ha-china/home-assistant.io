---
title: "启用自动上锁"
action: verisure.enable_autolock
domain: verisure
description: "在 Verisure Lockguard 智能锁上启用自动上锁。"
related_actions:
  - verisure.disable_autolock
  - verisure.capture_smartcam
---

使用此操作在 Verisure Lockguard 智能锁上启用自动上锁。开启自动上锁后，锁会自动上锁。

{% include actions/ui_header.md %}

要在自动化或脚本中启用自动上锁：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Verisure: Enable autolock**。
6. 选择您要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您要更新的锁。
7. 选择 **保存**。

### 界面中的选项

此操作在界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `verisure.enable_autolock`。基本示例如下：

{% example %}
action: |
  action: verisure.enable_autolock
  target:
    entity_id: lock.front_door
{% endexample %}

{% include actions/targets.md domain="lock" %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
