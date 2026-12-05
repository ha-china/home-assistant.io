---
title: "读取交流充电时段"
action: growatt_server.read_ac_charge_times
domain: growatt_server
response: required
description: "从受支持的 SPH 逆变器读取交流充电时段。"
related_actions:
  - growatt_server.write_ac_charge_times
---

**Growatt Server: Read AC charge times** 动作会从受支持的 SPH 逆变器读取当前的交流充电时段，并将其作为响应数据返回。当您想要在更改充电计划之前查看当前的充电计划时，这非常有用。

{% include actions/ui_header.md %}

要从自动化或脚本中读取交流充电时段：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器。它们在被其他对象调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中，搜索并选择 **Growatt Server: Read AC charge times**。
6. 选择 **Device**。
7. 选择 **Save**。

此动作不支持目标。在 UI 中，系统不会提示您选择区域、设备、实体或标签。

### UI 中的选项

{% options_ui %}
Device:
  description: 要读取的 Growatt SPH 逆变器。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，请将此动作引用为 `growatt_server.read_ac_charge_times`。一个基本示例如下所示：

{% example %}
action: |
  action: growatt_server.read_ac_charge_times
  data:
    device_id: a1b2c3d4e5f6
  response_variable: ac_charge_times
{% endexample %}

此动作会将当前的交流充电时段作为响应数据返回。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要读取的 Growatt SPH 逆变器。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
