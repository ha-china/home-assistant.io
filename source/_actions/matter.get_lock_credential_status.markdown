---
title: "获取锁具凭据状态"
action: matter.get_lock_credential_status
domain: matter
response: required
description: "返回 Matter 锁具上某个凭据槽位的状态。"
related_actions:
  - matter.set_lock_credential
  - matter.clear_lock_credential
  - matter.get_lock_users
---

使用此动作检查 Matter 锁具上单个凭据槽位的状态。响应会告诉你该槽位是否正在使用、属于哪个用户，以及由哪个控制器创建或最后修改。一个常见用途是在添加新凭据之前检查槽位是否空闲。

{% include actions/ui_header.md %}

要在自动化或脚本中获取凭据状态：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择你想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择你想要查询的锁具。
6. 在该目标显示的动作中，在 **Matter** 下，选择 **Get lock credential status**。
7. 设置要检查的 **Credential type** 和 **Credential index**。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Credential type:
  description: 要检查的凭据类型。请参见下方的凭据类型列表。
Credential index:
  description: 要查询的凭据槽位索引（从 0 开始）。
{% endoptions_ui %}

可用的凭据类型有：

- `programming_pin`：一种特殊的管理 PIN，用于在锁具键盘上管理锁具。
- `pin`：在锁具键盘上输入的数字 PIN 码。
- `rfid`：在锁具读卡器上轻触的 RFID 标签或卡片。
- `fingerprint`：在锁具生物识别传感器上注册的指纹。
- `finger_vein`：在锁具生物识别传感器上注册的指静脉纹路。
- `face`：在锁具上注册的面部识别档案。
- `aliro_credential_issuer_key`：Aliro 凭据签发密钥，供兼容 Aliro 的锁具用于基于 NFC 的访问。
- `aliro_evictable_endpoint_key`：一种 Aliro 端点密钥，当锁具空间不足时可以将其移除。
- `aliro_non_evictable_endpoint_key`：一种 Aliro 端点密钥，锁具必须保留且不能自动移除。

{% include actions/yaml_header.md %}

在 YAML 中，此动作称为 `matter.get_lock_credential_status`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: matter.get_lock_credential_status
  target:
    entity_id: lock.front_door
  data:
    credential_type: pin
    credential_index: 1
  response_variable: credential_status
{% endexample %}

### YAML 中的选项

{% options_yaml %}
credential_type:
  description: 要检查的凭据类型。请参见上方的凭据类型列表。
  required: true
  type: string
credential_index:
  description: 要查询的凭据槽位索引（从 0 开始）。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Matter lock" example="lock.front_door" %}

## 响应数据

{% include actions/response.md %}

此动作返回你所查询的凭据槽位的状态。响应包含以下字段：

- `credential_exists`：槽位中是否存储了凭据。
- `user_index`：凭据关联的用户（如果有）。
- `creator_fabric_index`：创建该凭据的控制器。
- `last_modified_fabric_index`：最后修改该凭据的控制器。
- `next_credential_index`：下一个凭据槽位（如果锁具报告了的话）。

## 相关信息

- `creator_fabric_index` 和 `last_modified_fabric_index` 字段指的是创建或修改该凭据的控制器（例如 Home Assistant、Apple Home 或 Google Home）。

{% include actions/stuck.md %}

{% include actions/related.md %}
