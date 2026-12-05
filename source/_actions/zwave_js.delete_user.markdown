---
title: "删除用户"
action: zwave_js.delete_user
domain: zwave_js
description: "从 Z-Wave 门锁中删除一个门禁用户及其所有凭证。"
related_actions:
  - zwave_js.set_user
  - zwave_js.delete_all_users
---

使用此动作从 Z-Wave 门锁中删除单个门禁用户及其所有凭证。当某人不再需要访问权限时（例如访客退房后），此功能非常实用。

{% include actions/ui_header.md %}

要从自动化或脚本中删除用户：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择要从中删除用户的门锁。
6. 在该目标显示的动作中，在 **Z-Wave** 下，选择 **Delete user**。
7. 设置要删除的 **User index**。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
User index:
  description: 要删除的用户槽位索引。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `zwave_js.delete_user`。一个基本示例如下：

{% example %}
action: |
  action: zwave_js.delete_user
  target:
    entity_id: lock.front_door
  data:
    user_id: 3
{% endexample %}

### YAML 中的选项

{% options_yaml %}
user_id:
  description: 要删除的用户槽位索引。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="lock" %}

## 了解更多

- 删除用户时，也会删除该用户的所有凭证。

{% include actions/stuck.md %}

{% include actions/related.md %}
