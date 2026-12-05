---
title: "设置数据点"
action: myuplink.set_datapoint
domain: myuplink
description: "在 myUplink 设备上设置数据点。"
---

使用此动作在 myUplink 热泵上设置数据点。当来自 API 的元数据错误或不完整时，该动作允许设置任意数据点。myUplink 并未记录此类数据点的确切格式，但通常可以从设备页面的诊断下载中推断出参数。

由于此动作可以在 UI 中没有明确视觉反馈的情况下更改热泵的运行参数，因此该动作仅限管理员使用。

{% include actions/ui_header.md %}

要从自动化或脚本中设置数据点值：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索动作 **myuplink: Set datapoint** 并选择它。
6. 在 **设备** 字段中选择设备，并输入 **数据点 ID** 和 **值**。
7. 选择 **保存**。

## UI 中的选项

{% options_ui %}
Device:
  description: 要设置数据点的 myuplink 设备。
Datapoint ID:
  description: 要设置的数据点的 ID。要找到该 ID，请获取诊断下载并找到相应的 datapoint_id。
Value:
  description: 期望的值。通常以数值表示。允许的值可以从诊断下载中推断出来。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `myuplink.set_datapoint`。一个基本示例如下：

{% example %}
action: |
  action: myuplink.set_datapoint
  data:
    device_id: abcde1234567890abcde1234567890ab
    datapoint_id: 80000
    value: 0
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要设置数据点的 myuplink 设备的 ID。
  required: true
  type: string
datapoint_id:
  description: 要设置的数据点的 ID。要找到该 ID，请获取诊断下载并找到相应的 datapoint_id。
  required: true
  type: integer
value:
  description: 期望的值。通常以数值表示。允许的值可以从诊断下载中推断出来。
  required: true
  type: string
{% endoptions_yaml %}

此动作不支持目标。请通过 **设备** 字段选择设备。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
