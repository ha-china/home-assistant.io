---
title: "删除所有用户"
action: zwave_js.delete_all_users
domain: zwave_js
description: "从 Z-Wave 门锁中删除所有门禁控制用户及其凭证。"
related_actions:
  - zwave_js.delete_user
  - zwave_js.set_user
---

使用此操作可以从 Z-Wave 门锁中删除所有门禁控制用户及其全部凭证。当您想重新开始时，例如搬入新家或为一批新用户重置门锁时，这非常方便。

{% include actions/ui_header.md %}

要从自动化或脚本中删除所有用户：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择要清空内容的门锁。
6. 在该目标显示的操作中，在 **Z-Wave** 下，选择 **Delete all users**。
7. 选择 **Save**。

### 界面中的选项

此操作没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `zwave_js.delete_all_users`。一个基本示例如下：

{% example %}
action: |
  action: zwave_js.delete_all_users
  target:
    entity_id: lock.front_door
{% endexample %}

{% include actions/targets.md domain="lock" %}

## 需要了解的信息

- 这会一次性删除门锁上的所有用户及其全部凭证。

{% include actions/stuck.md %}

{% include actions/related.md %}
