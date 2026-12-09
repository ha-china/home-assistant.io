---
title: "删除凭据"
action: zwave_js.delete_credential
domain: zwave_js
description: "从 Z-Wave 锁的某个用户中删除单个凭据。"
related_actions:
  - zwave_js.set_credential
  - zwave_js.delete_all_credentials
---

使用此动作从 Z-Wave 锁的某个用户中删除单个凭据，例如 PIN 码或密码。用户本身不会被删除，之后仍可为其添加新的凭据。

凭据由用户索引、凭据类型和凭据槽位的组合来标识，这三项均为必填。

{% include actions/ui_header.md %}

要从自动化或脚本中删除凭据：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择要从中删除凭据的锁。
6. 在该目标显示的动作中，在 **Z-Wave** 下，选择 **Delete credential**。
7. 设置 **User index**、**Credential type** 和 **Credential slot**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
User index:
  description: 拥有该凭据的用户槽位索引。
  required: true
Credential type:
  description: 要删除的凭据类型，为 pin_code 或 password。
  required: true
Credential slot:
  description: 要清除的凭据槽位索引。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `zwave_js.delete_credential`。一个基本示例如下：

{% example %}
action: |
  action: zwave_js.delete_credential
  target:
    entity_id: lock.front_door
  data:
    user_id: 1
    credential_type: pin_code
    credential_slot: 1
{% endexample %}

### YAML 中的选项

{% options_yaml %}
user_id:
  description: 拥有该凭据的用户槽位索引。
  required: true
  type: integer
credential_type:
  description: 要删除的凭据类型，为 pin_code 或 password。
  required: true
  type: string
credential_slot:
  description: 要清除的凭据槽位索引。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="lock" %}

## 相关须知

- 只有 `pin_code` 和 `password` 类型的凭据可以通过此动作删除。其他凭据类型必须直接在设备上进行管理。
- 用户会被保留。如果也要删除用户，请使用 [Delete user](/home-assistant/actions/zwave_js.delete_user/) 动作。

{% include actions/stuck.md %}

{% include actions/related.md %}
