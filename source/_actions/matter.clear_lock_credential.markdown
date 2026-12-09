---
title: "清除锁具凭据"
action: matter.clear_lock_credential
domain: matter
description: "从 Matter 锁具中移除一个凭据，例如 PIN 码。"
related_actions:
  - matter.set_lock_credential
  - matter.get_lock_credential_status
  - matter.clear_lock_user
---

使用此动作从 Matter 锁具中移除单个凭据，例如 PIN 码或 RFID 标签。一个常见用途是撤销某个凭据，同时保留该用户及其其他凭据。

{% include actions/ui_header.md %}

要从自动化或脚本中清除锁具凭据：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您要管理的锁具。
6. 在该目标显示的动作中，在 **Matter** 下，选择 **Clear lock credential**。
7. 设置要移除的 **Credential type** 和 **Credential index**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Credential type:
  description: 要移除的凭据类型。请参阅“设置 Matter 锁具凭据”动作中的凭据类型。
Credential index:
  description: 要清除的凭据槽位索引（从 0 开始）。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `matter.clear_lock_credential`。一个基本示例如下：

{% example %}
action: |
  action: matter.clear_lock_credential
  target:
    entity_id: lock.front_door
  data:
    credential_type: pin
    credential_index: 1
{% endexample %}

### YAML 中的选项

{% options_yaml %}
credential_type:
  description: 要移除的凭据类型。请参阅[设置锁具凭据](/home-assistant/actions/matter.set_lock_credential/)动作中的凭据类型。
  required: true
  type: string
credential_index:
  description: 要清除的凭据槽位索引（从 0 开始）。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Matter lock" example="lock.front_door" %}

## 了解更多

- 此动作仅移除您指定的凭据。该凭据所属的用户仍保留在锁具上，其其他凭据也保持不变。要移除用户及其所有凭据，请使用[清除锁具用户](/home-assistant/actions/matter.clear_lock_user/)动作。

{% include actions/stuck.md %}

{% include actions/related.md %}
