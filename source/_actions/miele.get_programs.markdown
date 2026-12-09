---
title: "获取程序"
action: miele.get_programs
domain: miele
response: required
description: "返回 Miele 设备可用的程序。"
related_actions:
  - miele.set_program
  - miele.set_program_oven
---

使用此动作可检索 Miele 设备可用的程序及其参数。例如，你可以用它来查找要传递给[设置程序](/home-assistant/actions/miele.set_program/)动作的程序 ID。

如果设备不支持程序（例如冷冻柜），该动作会返回一个空列表。设备必须处于[设置程序](/home-assistant/actions/miele.set_program/)动作所要求的状态。

此动作将结果作为[响应数据](/home-assistant/docs/automation/action/#action-response-data)返回，且不会更改设备上的任何内容。

{% include actions/ui_header.md %}

要从自动化或脚本中获取程序：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。它们会在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索动作 **Miele: 获取程序** 并选择它。
6. 在 **设备** 字段中选择设备。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Device:
  description: 要从中获取程序的 Miele 设备。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `miele.get_programs`。一个基本示例如下所示：

{% example %}
action: |
  action: miele.get_programs
  data:
    device_id: abcde1234567890abcde1234567890ab
  response_variable: programs
{% endexample %}

这会将设备可用的程序存储到名为 `programs` 的变量中。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要从中获取程序的 Miele 设备的 ID。
  required: true
  type: string
{% endoptions_yaml %}

此动作不支持目标。请通过 **设备** 字段选择设备。

## 响应数据

{% include actions/response.md %}

该动作返回一个 `programs` 列表。每个条目都有 `program_id`、`program` 名称和 `parameters` 映射。参数可以包括 `temperature` 和 `duration` 范围，每个范围都带有其是否为 `mandatory` 的信息。程序不支持的参数会以空值返回。

```yaml
programs:
  - program_id: 1
    program: Cottons
    parameters:
      temperature:
        min: 30
        max: 90
        step: 10
        mandatory: false
      duration:
        min:
          hours: 1
          minutes: 0
        max:
          hours: 3
          minutes: 0
        mandatory: false
```

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
