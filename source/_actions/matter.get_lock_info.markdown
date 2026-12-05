---
title: "获取锁信息"
action: matter.get_lock_info
domain: matter
response: required
description: "返回 Matter 锁的功能能力。"
related_actions:
  - matter.get_lock_users
  - matter.set_lock_user
  - matter.set_lock_credential
---

使用此动作可以了解 Matter 锁支持哪些功能，例如它接受的凭据类型、可容纳的用户数量以及 PIN 长度限制。一个常见用途是在开始添加用户或凭据之前，先检查锁的功能能力。

{% include actions/ui_header.md %}

要从自动化或脚本中获取锁信息：

1. 进入 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标](#targets)），选择您要查询的锁。
6. 在该目标显示的动作中，在 **Matter** 下，选择 **Get lock info**。
7. 选择 **Save**。

### UI 中的选项

此动作没有选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `matter.get_lock_info`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: matter.get_lock_info
  target:
    entity_id: lock.front_door
  response_variable: lock_info
{% endexample %}

### YAML 中的选项

此动作没有选项。

{% include actions/targets.md entity_type="Matter lock" example="lock.front_door" %}

## 响应数据

{% include actions/response.md %}

此动作返回锁的功能能力。响应包含以下字段：

- `supports_user_management`：锁是否支持管理用户和凭据。
- `supported_credential_types`：锁接受的凭据类型，例如 `pin` 或 `rfid`。
- `max_users`：锁可容纳的最大用户数量。
- `max_pin_users`：可以拥有 PIN 的最大用户数量。
- `max_rfid_users`：可以拥有 RFID 标签的最大用户数量。
- `max_credentials_per_user`：每个用户可拥有的最大凭据数量。
- `min_pin_length`：允许的最小 PIN 长度。
- `max_pin_length`：允许的最大 PIN 长度。
- `min_rfid_length`：允许的最小 RFID 长度。
- `max_rfid_length`：允许的最大 RFID 长度。

锁未报告的字段将不带值返回。

## 注意事项

- 并非所有 Matter 锁都支持用户和凭据管理。在尝试添加用户或凭据之前，请先检查响应中的 `supports_user_management`。

{% include actions/stuck.md %}

{% include actions/related.md %}
