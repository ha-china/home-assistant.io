---
title: "获取数据点"
action: myuplink.get_datapoints
domain: myuplink
description: "从 myUplink 设备获取数据点。"
---

使用此动作从 myUplink 热泵获取数据点列表。该动作允许获取 API 输出中可用的任意数据点，无论其是否被集成过滤掉。myUplink 并未记录这些数据点的确切格式，但通常可以从该动作的输出中推断出键和值的含义。

此动作不会更改热泵上的任何设置。

{% include actions/ui_header.md %}

要从自动化或脚本中获取数据点列表：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 搜索动作 **myuplink: Get datapoints** 并选择它。
6. 在 **设备** 字段中选择设备，并添加一个或多个 **数据点 ID**。
7. 在 **响应变量** 字段中，输入一个用于存储数据的名称，例如 `datapoints`。
8. 选择 **保存**。

## 界面中的选项

{% options_ui %}
Device:
  description: 要设置数据点的 myuplink 设备。
Datapoints:
  description: 要获取的数据点列表。要查找 ID，请下载诊断信息并找到相应的 datapoint_id。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `myuplink.get_datapoints`。一个基本示例如下：

{% example %}
action: |
  action: myuplink.get_datapoints
  data:
    device_id: abcde1234567890abcde1234567890ab
    datapoints:
      - datapoint_id: 80000
      - datapoint_id: 80001
  response_variable: datapoints
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: 要从中获取数据点的 myuplink 设备的 ID。
  required: true
  type: string
datapoints:
  description: 要获取的数据点列表。要查找 ID，请下载诊断信息并找到相应的 datapoint_id。
  required: true
  type: list
{% endoptions_yaml %}

此动作不支持目标。请通过 **设备** 字段选择设备。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
