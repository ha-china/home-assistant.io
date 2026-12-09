---
title: "删除所有凭证"
action: zwave_js.delete_all_credentials
domain: zwave_js
description: "删除 Z-Wave 门锁上属于单个用户的所有凭证。"
related_actions:
  - zwave_js.delete_credential
  - zwave_js.set_credential
---

使用此操作可以删除 Z-Wave 门锁上属于单个用户的所有凭证，例如 PIN 码和密码。用户本身不会被删除，之后仍可以为其添加新的凭证。当您想重置某人的访问权限但保留其用户槽位时，此操作非常实用。

{% include actions/ui_header.md %}

要从自动化或脚本中删除某个用户的所有凭证：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择要从中删除凭证的门锁。
6. 在该目标显示的动作中，在 **Z-Wave** 下，选择 **Delete all credentials**。
7. 设置要删除其凭证的 **User index**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
User index:
  description: 要删除其所有凭证的用户槽位索引。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `zwave_js.delete_all_credentials`。一个基本示例如下：

{% example %}
action: |
  action: zwave_js.delete_all_credentials
  target:
    entity_id: lock.front_door
  data:
    user_id: 1
{% endexample %}

### YAML 中的选项

{% options_yaml %}
user_id:
  description: 要删除其所有凭证的用户槽位索引。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="lock" %}

## 了解更多

- 用户会被保留，之后仍可以为其添加新的凭证。
- 若要同时删除用户，请使用 [Delete user](/home-assistant/actions/zwave_js.delete_user/) 动作。

{% include actions/stuck.md %}

{% include actions/related.md %}
