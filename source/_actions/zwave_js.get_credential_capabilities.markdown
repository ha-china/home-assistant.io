---
title: "获取凭据能力"
action: zwave_js.get_credential_capabilities
domain: zwave_js
response: required
description: "查询 Z-Wave 锁的用户和凭据管理能力。"
related_actions:
  - zwave_js.get_users
  - zwave_js.set_user
  - zwave_js.set_credential
---

使用此操作可以了解 Z-Wave 锁支持哪些用户和凭据管理功能，例如最大用户数、支持的用户类型和凭据规则，以及每种凭据类型的槽位数量和长度范围。在调用其他用户和凭据操作之前先运行此操作，以便了解您的锁所支持的功能。

{% include actions/ui_header.md %}

要在自动化或脚本中获取凭据能力：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见 [Targets](#targets)），选择要查询的锁。
6. 在该目标显示的操作中，在 **Z-Wave** 下，选择 **Get credential capabilities**。
7. 在 **Response variable** 字段中，输入一个名称来存储结果，例如 `capabilities`。
8. 选择 **Save**。

### UI 中的选项

此操作没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `zwave_js.get_credential_capabilities`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: zwave_js.get_credential_capabilities
  target:
    entity_id: lock.front_door
  response_variable: capabilities
{% endexample %}

{% include actions/targets.md domain="lock" %}

## 响应数据

{% include actions/response.md %}

响应以锁实体为键。每个条目报告该锁的用户和凭据限制。一个简化的示例如下：

```yaml
lock.front_door:
  supports_user_management: true
  max_users: 20
  supported_user_types:
    - general
    - programming
  max_user_name_length: 16
  supported_credential_rules:
    - single
    - dual
  supported_credential_types:
    pin_code:
      num_slots: 20
      min_length: 4
      max_length: 10
      supports_learn: false
    password:
      num_slots: 20
      min_length: 4
      max_length: 16
      supports_learn: false
```

## 小贴士

- 在调用其他操作之前，使用报告的限制来选择有效的用户索引、凭据槽位和凭据长度。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
