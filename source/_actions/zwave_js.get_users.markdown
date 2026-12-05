---
title: "获取用户"
action: zwave_js.get_users
domain: zwave_js
response: required
description: "列出 Z-Wave 门锁上的所有访问控制用户及其凭证引用。"
related_actions:
  - zwave_js.set_user
  - zwave_js.get_credential_capabilities
---

使用此操作可以列出 Z-Wave 门锁上的所有访问控制用户，以及每个用户的类型、凭证规则、激活状态和分配给他们的凭证。这对于审计谁拥有访问权限或查找空闲的用户槽位非常方便。

{% include actions/ui_header.md %}

要在自动化或脚本中列出用户：

1. 进入 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择要读取的门锁。
6. 在该目标显示的动作中，在 **Z-Wave** 下，选择 **获取用户**。
7. 在 **响应变量** 字段中，输入一个名称来存储结果，例如 `users`。
8. 选择 **保存**。

### 界面中的选项

此操作没有任何选项。

{% include actions/yaml_header.md %}

在 YAML 中，此操作写作 `zwave_js.get_users`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: zwave_js.get_users
  target:
    entity_id: lock.front_door
  response_variable: users
{% endexample %}

{% include actions/targets.md domain="lock" %}

## 响应数据

{% include actions/response.md %}

响应以门锁实体为键。每个条目报告最大用户数量以及已配置用户的列表，包括他们的凭证引用。一个简化的示例如下：

```yaml
lock.front_door:
  max_users: 20
  users:
    - user_id: 1
      user_name: "Jane"
      active: true
      user_type: general
      credential_rule: single
      credentials:
        - type: pin_code
          slot: 1
          data: "1234"
    - user_id: 2
      user_name: "Cleaner"
      active: true
      user_type: disposable
      credential_rule: single
      credentials:
        - type: pin_code
          slot: 2
          data: "5678"
```

## 其他须知

- 响应仅包含门锁能够报告的凭证类型。某些凭证类型（例如生物识别）可能不会公开其数据。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
