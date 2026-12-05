---
title: "获取门锁用户码"
action: zwave_js.get_lock_usercode
domain: zwave_js
response: required
description: "从 Z-Wave 门锁获取用户码。"
related_actions:
  - zwave_js.set_lock_usercode
  - zwave_js.clear_lock_usercode
---

使用此动作读取 Z-Wave 门锁的用户码。您可以查询单个码槽，或一次性获取所有码槽，例如在分配新码之前检查哪些码槽正在使用中。

{% include actions/ui_header.md %}

要在自动化或脚本中获取门锁用户码：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您要控制的对象。在 **By target** 下（参见[目标](#targets)），选择要读取的门锁。
6. 在该目标显示的动作中，在 **Z-Wave** 下，选择 **Get lock user code**。
7. 可选：设置一个 **Code slot** 以读取单个码槽。
8. 在 **Response variable** 字段中，输入一个名称来存储结果，例如 `codes`。
9. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Code slot:
  description: 要读取的码槽。未设置时，将返回所有码槽。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `zwave_js.get_lock_usercode`。将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: zwave_js.get_lock_usercode
  target:
    entity_id: lock.front_door
  response_variable: codes
{% endexample %}

### YAML 中的选项

{% options_yaml %}
code_slot:
  description: 要读取的码槽。未设置时，将返回所有码槽。
  required: false
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md domain="lock" %}

## 响应数据

{% include actions/response.md %}

响应以码槽为键。每个码槽包含以下字段：

- `usercode`：存储在该码槽中的用户码。码槽未使用时为空。
- `in_use`：该码槽当前是否存有码。

响应的简化示例如下：

```yaml
"1":
  usercode: "1234"
  in_use: true
"2":
  usercode: ""
  in_use: false
```

## 注意事项

- 通过码槽查询单个码槽，或省略它以一次性读取所有码槽。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
