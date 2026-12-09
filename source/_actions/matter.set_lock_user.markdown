---
title: "设置门锁用户"
action: matter.set_lock_user
domain: matter
description: "在 Matter 门锁上创建或更新用户。"
related_actions:
  - matter.clear_lock_user
  - matter.get_lock_users
  - matter.set_lock_credential
---

使用此动作在 Matter 门锁上创建或更新用户。用户是能够解锁门锁的人，每个用户可以拥有一个或多个凭证，例如 PIN 码或 RFID 标签。

如果将用户索引留空，门锁会自动分配下一个可用的槽位。

您的门锁必须支持 Matter 门锁集群（Door Lock cluster）的用户管理功能，此动作才能正常工作。请使用[获取门锁信息](/home-assistant/actions/matter.get_lock_info/)动作来查看您的门锁支持哪些功能。

{% include actions/ui_header.md %}

要在自动化或脚本中设置门锁用户：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择您想要管理的门锁。
6. 在该目标显示的动作中，在 **Matter** 下，选择**设置门锁用户**。
7. 填写您想要设置的用户详细信息。
8. 选择**保存**。

### 界面中的选项

{% options_ui %}
User index:
  description: 用户槽位索引（从 1 开始）。留空可让门锁自动查找可用槽位。
  required: false
User name:
  description: 用户的名称。
  required: false
User type:
  description: 要创建的用户类型。请参见下方的用户类型列表。
  required: false
Credential rule:
  description: 用户解锁时需要出示多少个凭证：单个（single）、双个（dual）或三个（tri）。
  required: false
{% endoptions_ui %}

可用的用户类型有：

- `unrestricted_user`：没有任何访问限制的普通用户。
- `year_day_schedule_user`：访问仅限于特定的日期范围。
- `week_day_schedule_user`：访问仅限于每周特定的日期和时间。
- `programming_user`：可以管理门锁上其他用户和凭证的用户。
- `non_access_user`：存在于门锁上但无法解锁的用户记录。
- `forced_user`：其访问会触发特殊警报或通知的用户，例如胁迫码。
- `disposable_user`：其凭证在单次使用后自动失效的用户。
- `expiring_user`：其访问权限在设定的时间段后过期的用户。
- `schedule_restricted_user`：同时受周日程和年日程限制的用户。
- `remote_only_user`：只能远程操作门锁、无法通过物理键盘操作的用户。

可用的凭证规则有：

- `single`：解锁需要一个凭证，例如仅一个 PIN 码。
- `dual`：解锁需要两个不同的凭证，例如一个 PIN 码和一个 RFID 标签。
- `tri`：解锁需要三个不同的凭证。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `matter.set_lock_user`。一个基本示例如下：

{% example %}
action: |
  action: matter.set_lock_user
  target:
    entity_id: lock.front_door
  data:
    user_name: "Jane"
    user_type: unrestricted_user
    credential_rule: single
{% endexample %}

### YAML 中的选项

{% options_yaml %}
user_index:
  description: 用户槽位索引（从 1 开始）。省略此字段可让门锁自动查找可用槽位。
  required: false
  type: integer
user_name:
  description: 用户的名称。
  required: false
  type: string
user_type:
  description: 要创建的用户类型。请参见上方的用户类型列表。
  required: false
  type: string
credential_rule:
  description: "用户解锁时需要出示多少个凭证：`single`、`dual` 或 `tri`。"
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Matter lock" example="lock.front_door" %}

## 须知

- 创建用户并不会让他们获得解锁门锁的方式。请使用[设置门锁凭证](/home-assistant/actions/matter.set_lock_credential/)动作添加凭证，例如 PIN 码。

{% include actions/stuck.md %}

{% include actions/related.md %}
