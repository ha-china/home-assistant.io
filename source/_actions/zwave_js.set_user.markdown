---
title: "设置用户"
action: zwave_js.set_user
domain: zwave_js
response: required
description: "在 Z-Wave 门锁上创建或更新门禁控制用户。"
related_actions:
  - zwave_js.set_credential
  - zwave_js.delete_user
  - zwave_js.get_users
---

使用此动作在 Z-Wave 门锁上创建或更新门禁控制用户。用户是凭证所属的人。您可以在同一次调用中通过凭证选项添加 PIN 码或密码，也可以之后使用[设置凭证](/home-assistant/actions/zwave_js.set_credential/)动作添加。有些门锁只接受同时带有凭证的新用户。

此动作取代了较旧的[设置门锁用户码](/home-assistant/actions/zwave_js.set_lock_usercode/)动作，并适用于多种传统和现代 Z-Wave 门锁。它允许您为每个用户存储多个凭证、分配用户类型，以及要求多个凭证才能解锁。

如果您省略用户索引，集成会分配第一个可用的槽位。该动作会在响应变量中返回分配的用户索引，以及写入凭证时的凭证槽位。

{% note %}
支持的具体功能因门锁而异。在调用其他动作之前，请使用[获取凭证能力](/home-assistant/actions/zwave_js.get_credential_capabilities/)动作来了解您的门锁支持哪些功能。
{% endnote %}

{% include actions/ui_header.md %}

要从自动化或脚本中创建或更新用户：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 选择您想要控制的对象。在**按目标**下（参见[目标](#targets)），选择要在其上创建或更新用户的门锁。
6. 在该目标显示的动作中，在 **Z-Wave** 下，选择**设置用户**。
7. 设置您想要使用的选项。
8. 在**响应变量**字段中，输入一个名称来存储结果，例如 `result`。
9. 选择**保存**。

### UI 中的选项

{% options_ui %}
User index:
  description: 用户槽位索引。未设置时，使用第一个可用的槽位。
  required: false
User name:
  description: 用户的显示名称。
  required: false
User type:
  description: 用户类型。更新时默认为现有值，创建时默认为 general。
  required: false
Credential rule:
  description: 解锁时需要出示多少个凭证，可选 single、dual 或 triple。
  required: false
Active:
  description: 用户是否处于活动状态。非活动用户存在于门锁上，但在重新激活之前无法解锁。
  required: false
Credential type:
  description: 与用户一起写入的凭证类型，为 pin_code 或 password。需与 Credential data 一起设置。
  required: false
Credential slot:
  description: 凭证槽位索引。未设置时，使用该凭证类型的第一个可用槽位；对于无法在没有凭证的情况下存储用户的门锁，则使用用户自己的槽位（用户 ID）。在这类门锁上，向现有用户写入凭证会替换该用户的凭证。
  required: false
Credential data:
  description: 凭证数据，例如 PIN 数字或密码字符串。需与 Credential type 一起设置。
  required: false
{% endoptions_ui %}

可用的用户类型有：

- `general`：可以操作门锁。
- `programming`：可以对设备进行编程、管理用户并操作门锁。
- `non_access`：会被识别，但无法打开门锁（仅发送事件）。
- `duress`：可以打开门锁，但会向集线器发送警报。
- `disposable`：只能打开门锁一次，之后被禁用。
- `expiring`：可以操作门锁。首次使用后经过设定的时间即被禁用。
- `remote_only`：只能远程操作门锁。

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `zwave_js.set_user`。将结果存储在响应变量中，以便在后续步骤中使用分配的用户索引：

{% example %}
action: |
  action: zwave_js.set_user
  target:
    entity_id: lock.front_door
  data:
    user_name: "Jane"
    user_type: general
    credential_rule: single
  response_variable: result
{% endexample %}

要在一次调用中创建用户及其 PIN 码：

{% example %}
action: |
  action: zwave_js.set_user
  target:
    entity_id: lock.front_door
  data:
    user_name: "Jane"
    user_type: general
    credential_type: pin_code
    credential_data: "0123"
  response_variable: result
{% endexample %}

### YAML 中的选项

{% options_yaml %}
user_id:
  description: 用户槽位索引。未设置时，使用第一个可用的槽位。
  required: false
  type: integer
user_name:
  description: 用户的显示名称。省略时，更新时保留现有名称，创建时留空。
  required: false
  type: string
user_type:
  description: 用户类型。更新时默认为现有值，创建时默认为 general。
  required: false
  type: string
credential_rule:
  description: 解锁时需要出示多少个凭证，可选 single、dual 或 triple。更新时默认为现有值，创建时默认为门锁的默认值。
  required: false
  type: string
active:
  description: 用户是否处于活动状态。非活动用户存在于门锁上，但在重新激活之前无法解锁。更新时默认为现有值，创建时默认为 true。
  required: false
  type: boolean
  default: true
credential_type:
  description: 与用户一起写入的凭证类型，为 pin_code 或 password。必须与 credential_data 一起提供。
  required: false
  type: string
credential_slot:
  description: 凭证槽位索引。未设置时，使用该凭证类型的第一个可用槽位；对于无法在没有凭证的情况下存储用户的门锁，则使用用户自己的槽位（用户 ID）。在这类门锁上，向现有用户写入凭证会替换该用户的凭证。
  required: false
  type: integer
credential_data:
  description: 凭证数据，例如 PIN 数字或密码字符串。必须与 credential_type 一起提供。在 YAML 中始终为该值加引号，例如 "0123"，以保留前导零并防止其被读取为数字。PIN 码只能使用数字。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md domain="lock" %}

## 响应数据

{% include actions/response.md %}

响应以门锁实体为键。每个条目包含分配的用户索引和凭证槽位，当同一次调用中未写入凭证时，凭证槽位为 `null`：

```yaml
lock.front_door:
  user_id: 1
  credential_slot: 1
```

## 谨记

- 用户是一个人；凭证是一个 PIN 码或密码。可以在一次调用中创建用户及其第一个凭证，也可以先创建用户，然后使用[设置凭证](/home-assistant/actions/zwave_js.set_credential/)添加凭证。当添加用户时要求必须带有凭证的门锁，会对不带凭证的调用返回“此设备在添加用户时需要凭证”。
- 用户名称的最大长度以及支持的用户类型和凭证规则因门锁而异。请使用[获取凭证能力](/home-assistant/actions/zwave_js.get_credential_capabilities/)动作进行检查。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
