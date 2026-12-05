---
title: "获取门锁用户"
action: matter.get_lock_users
domain: matter
response: required
description: "返回 Matter 门锁上配置的所有用户。"
related_actions:
  - matter.set_lock_user
  - matter.clear_lock_user
  - matter.get_lock_info
---

使用此操作可以列出 Matter 门锁上配置的所有用户。一个常见用途是查看谁拥有访问权限，例如在添加或删除用户之前。

出于安全考虑，门锁绝不会返回实际的凭据机密，例如 PIN 码或 RFID 标签值。它只会返回每个凭据的引用。

{% include actions/ui_header.md %}

要在自动化或脚本中获取门锁用户：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您想要查询的门锁。
6. 在该目标显示的动作中，在 **Matter** 下，选择 **Get lock users**。
7. 选择 **Save**。

### 界面中的选项

此操作没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `matter.get_lock_users`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: matter.get_lock_users
  target:
    entity_id: lock.front_door
  response_variable: lock_users
{% endexample %}

### YAML 中的选项

此操作没有任何选项。

{% include actions/targets.md entity_type="Matter lock" example="lock.front_door" %}

## 响应数据

{% include actions/response.md %}

此操作返回门锁支持的最大用户数以及已配置用户的列表。响应包含以下字段：

- `max_users`：门锁可容纳的最大用户数。
- `users`：已配置用户的列表。每个用户包含以下内容：
  - `user_index`：用户槽位索引。
  - `user_name`：用户名称（如果已设置）。
  - `user_status`：用户是否处于活动状态。
  - `user_type`：用户类型，例如 `unrestricted_user`。
  - `credential_rule`：用户开锁时需要出示多少个凭据。
  - `credentials`：用户凭据的列表，每个凭据包含其 `type` 和槽位 `index`。
  - `creator_fabric_index`：创建该用户的控制器。
  - `last_modified_fabric_index`：最后修改该用户的控制器。

## 相关信息

- `creator_fabric_index` 和 `last_modified_fabric_index` 字段指的是创建或修改该用户的控制器（例如 Home Assistant、Apple Home 或 Google Home）。

{% include actions/stuck.md %}

{% include actions/related.md %}
