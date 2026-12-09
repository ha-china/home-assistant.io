---
title: "设置凭据"
action: zwave_js.set_credential
domain: zwave_js
response: required
description: "为 Z-Wave 门锁上的现有用户添加或更新 PIN 码或密码。"
related_actions:
  - zwave_js.set_user
  - zwave_js.delete_credential
---

使用此操作为 Z-Wave 门锁上的现有用户添加或更新凭据，例如 PIN 码或密码。用户必须已经存在，因此如果需要创建用户，请先调用[设置用户](/home-assistant/actions/zwave_js.set_user/)操作。

如果省略凭据槽位，集成会为该凭据类型分配第一个可用的槽位。该操作会在响应变量中返回分配的凭据槽位和用户索引。

{% note %}
只有 `pin_code` 和 `password` 类型的凭据可以通过此操作添加或修改。其他凭据类型（如 RFID、NFC 或生物识别）可能会出现在[获取用户](/home-assistant/actions/zwave_js.get_users/)和[获取凭据能力](/home-assistant/actions/zwave_js.get_credential_capabilities/)操作的响应中，但必须直接在设备上注册。
{% endnote %}

{% include actions/ui_header.md %}

要从自动化或脚本中设置凭据：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择要设置凭据的门锁。
6. 在该目标显示的动作中，在 **Z-Wave** 下，选择 **Set credential**。
7. 设置 **User index**、**Credential type** 和 **Credential data**。
8. 在 **Response variable** 字段中，输入一个名称来存储结果，例如 `result`。
9. 选择 **Save**。

### UI 中的选项

{% options_ui %}
User index:
  description: 拥有该凭据的用户槽位索引。必须指向一个已存在的用户。
  required: true
Credential type:
  description: 凭据类型，为 pin_code 或 password。
  required: true
Credential data:
  description: 凭据数据，例如 PIN 数字或密码字符串。
  required: true
Credential slot:
  description: 凭据槽位索引。未设置时，将使用该凭据类型的第一个可用槽位。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `zwave_js.set_credential`。将结果存储在响应变量中，以便在后续步骤中使用分配的槽位：

{% example %}
action: |
  action: zwave_js.set_credential
  target:
    entity_id: lock.front_door
  data:
    user_id: 1
    credential_type: pin_code
    credential_data: "1234"
  response_variable: result
{% endexample %}

### YAML 中的选项

{% options_yaml %}
user_id:
  description: 拥有该凭据的用户槽位索引。必须指向一个已存在的用户。
  required: true
  type: integer
credential_type:
  description: 凭据类型，为 pin_code 或 password。
  required: true
  type: string
credential_data:
  description: 凭据数据，例如 PIN 数字或密码字符串。在 YAML 中请始终为该值加引号，例如 "0123"，以保留前导零并防止其被读取为数字。对于 PIN 码，只能使用数字。
  required: true
  type: string
credential_slot:
  description: 凭据槽位索引。未设置时，将使用该凭据类型的第一个可用槽位。
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="lock" %}

## 响应数据

{% include actions/response.md %}

响应以门锁实体为键。每个条目包含分配的凭据槽位和用户索引：

```yaml
lock.front_door:
  credential_slot: 1
  user_id: 1
```

## 注意事项

- 用户必须已经存在。请先使用[设置用户](/home-assistant/actions/zwave_js.set_user/)操作创建用户。
- 可接受的凭据长度范围由[获取凭据能力](/home-assistant/actions/zwave_js.get_credential_capabilities/)操作报告。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
