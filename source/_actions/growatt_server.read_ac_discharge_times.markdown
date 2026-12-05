---
title: "读取交流放电时间"
action: growatt_server.read_ac_discharge_times
domain: growatt_server
response: required
description: "从受支持的 SPH 逆变器读取交流放电时段。"
related_actions:
  - growatt_server.write_ac_discharge_times
---

**Growatt Server: 读取交流放电时间**动作会从受支持的 SPH 逆变器读取当前的交流放电时段，并将其作为响应数据返回。当您想在更改放电计划之前先查看当前设置时，此功能非常有用。

{% include actions/ui_header.md %}

要在自动化或脚本中读取交流放电时间：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Growatt Server: 读取交流放电时间**。
6. 选择 **Device**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Device:
  description: 要读取数据的 Growatt SPH 逆变器。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `growatt_server.read_ac_discharge_times`。一个基本示例如下：

{% example %}
action: |
  action: growatt_server.read_ac_discharge_times
  data:
    device_id: a1b2c3d4e5f6
  response_variable: ac_discharge_times
{% endexample %}

此动作会将当前的交流放电时段作为响应数据返回。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要读取数据的 Growatt SPH 逆变器。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
