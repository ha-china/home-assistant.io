---
title: "清除锁用户"
action: matter.clear_lock_user
domain: matter
description: "从 Matter 门锁中删除一个用户及其凭据。"
related_actions:
  - matter.set_lock_user
  - matter.get_lock_users
  - matter.clear_lock_credential
---

使用此动作从 Matter 门锁中删除一个用户及其所有凭据。常见用途是移除不再需要访问权限的人的权限，例如已经离开的访客。

要一次性删除所有用户，请使用索引 `65534`。这是 Matter 规范定义的一个特殊值（十六进制 `0xFFFE`），它告诉门锁删除所有用户。

{% include actions/ui_header.md %}

要在自动化或脚本中清除锁用户：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择您想要管理的门锁。
6. 在该目标显示的动作中，在 **Matter** 下，选择 **Clear lock user**。
7. 输入要删除的 **User index**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
User index:
  description: 要清除的用户槽位索引（从 1 开始）。使用 65534 可一次性清除所有用户。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `matter.clear_lock_user`。一个基本示例如下：

{% example %}
action: |
  action: matter.clear_lock_user
  target:
    entity_id: lock.front_door
  data:
    user_index: 3
{% endexample %}

要一次性删除所有用户，请使用索引 `65534`：

{% example %}
action: |
  action: matter.clear_lock_user
  target:
    entity_id: lock.front_door
  data:
    user_index: 65534
{% endexample %}

### YAML 中的选项

{% options_yaml %}
user_index:
  description: 要清除的用户槽位索引（从 1 开始）。使用 `65534` 可一次性清除所有用户。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Matter lock" example="lock.front_door" %}

## 须知

- 清除一个用户也会删除与该用户关联的所有凭据，例如其 PIN 码和 RFID 标签。
- 使用索引 `65534` 清除所有用户的操作无法撤销。门锁不会保留其删除的用户的任何记录。

{% include actions/stuck.md %}

{% include actions/related.md %}
