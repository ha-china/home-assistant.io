---
title: "设置门锁凭据"
action: matter.set_lock_credential
domain: matter
response: required
description: "在 Matter 门锁上添加或更新凭据，例如 PIN 码。"
related_actions:
  - matter.clear_lock_credential
  - matter.get_lock_credential_status
  - matter.set_lock_user
---

使用此动作在 Matter 门锁上添加或更新凭据。凭据是用户用来解锁门锁的东西，例如 PIN 码或 RFID 标签。一个常见的用途是为来访的客人提供他们自己的 PIN 码。

如果将凭据索引留空，门锁会自动分配下一个可用的槽位。如果将用户索引留空，门锁会为该凭据创建一个新用户。

{% include actions/ui_header.md %}

要从自动化或脚本中设置门锁凭据：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要管理的门锁。
6. 在该目标显示的动作中，在 **Matter** 下，选择 **Set lock credential**。
7. 设置 **Credential type** 和 **Credential data**，以及您想要的任何其他详细信息。
8. 选择 **Save**。

### UI 中的选项

{% options_ui %}
Credential type:
  description: 要设置的凭据类型，例如 PIN 或 RFID 标签。请参见下方的凭据类型列表。
Credential data:
  description: "要存储的凭据值。对于 PIN，仅使用数字，例如 1234。对于 RFID，使用十六进制字符串，例如 AABBCCDD。"
Credential index:
  description: 凭据槽位索引（从 0 开始）。留空可让门锁查找可用槽位。
  required: false
User index:
  description: 要将凭据关联到的用户（从 1 开始）。留空可让门锁创建一个新用户。
  required: false
User status:
  description: 为此凭据创建新用户时要设置的状态，可以是占用并启用，或占用并禁用。
  required: false
User type:
  description: 为此凭据创建新用户时要设置的用户类型。请参见“设置 Matter 门锁用户”动作中的用户类型。
  required: false
{% endoptions_ui %}

可用的凭据类型有：

- `pin`：在门锁键盘上输入的数字 PIN 码。
- `rfid`：在门锁读卡器上轻触的 RFID 标签或卡片。
- `fingerprint`：在门锁生物识别传感器上注册的指纹。
- `finger_vein`：在门锁生物识别传感器上注册的指静脉纹路。
- `face`：在门锁上注册的面部识别档案。

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `matter.set_lock_credential`。要为现有用户添加 PIN 码，请将结果存储在响应变量中：

{% example %}
action: |
  action: matter.set_lock_credential
  target:
    entity_id: lock.front_door
  data:
    credential_type: pin
    credential_data: "1234"
    user_index: 1
  response_variable: result
{% endexample %}

要添加 RFID 标签并让门锁创建一个新用户：

{% example %}
action: |
  action: matter.set_lock_credential
  target:
    entity_id: lock.front_door
  data:
    credential_type: rfid
    credential_data: "AABBCCDD"
  response_variable: result
{% endexample %}

### YAML 中的选项

{% options_yaml %}
credential_type:
  description: "要设置的凭据类型：`pin`、`rfid`、`fingerprint`、`finger_vein` 或 `face`。"
  required: true
  type: string
credential_data:
  description: "要存储的凭据值。对于 `pin`，仅使用数字，例如 `1234`。对于 `rfid`，使用十六进制字符串，例如 `AABBCCDD`。"
  required: true
  type: string
credential_index:
  description: 凭据槽位索引（从 0 开始）。省略此字段可让门锁查找可用槽位。
  required: false
  type: integer
user_index:
  description: 要将凭据关联到的用户索引（从 1 开始）。省略此字段可让门锁创建一个新用户。
  required: false
  type: integer
user_status:
  description: "为此凭据创建新用户时要设置的状态：`occupied_enabled` 或 `occupied_disabled`。"
  required: false
  type: string
user_type:
  description: 为此凭据创建新用户时要设置的用户类型。请参见[设置门锁用户](/home-assistant/actions/matter.set_lock_user/)动作中的用户类型。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Matter lock" example="lock.front_door" %}

## 响应数据

{% include actions/response.md %}

该动作返回凭据存储的位置。响应包含以下字段：

- `credential_index`：凭据存储所在的槽位索引。
- `user_index`：凭据关联到的用户。
- `next_credential_index`：下一个可用的凭据槽位（如果门锁有报告）。

## 注意事项

- 凭据始终与一个用户关联。如果您未提供用户索引，门锁会为该凭据创建一个新用户。
- 门锁绝不会返回您存储的凭据值。如果以后需要使用 PIN 码，请将其记录在安全的地方。

{% include actions/stuck.md %}

{% include actions/related.md %}
