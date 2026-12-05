---
title: "推送流量计数据"
action: rainmachine.push_flow_meter_data
domain: rainmachine
description: "将流量计数据从 Home Assistant 发送到 RainMachine 设备。"
related_actions:
  - rainmachine.push_weather_data
---

**RainMachine: Push flow meter data** 动作将流量计读数从 Home Assistant 发送到 RainMachine 控制器。这让你可以把 Home Assistant 能读取但 RainMachine 无法直接访问的流量计数据提供给控制器。

{% include actions/ui_header.md %}

要从自动化或脚本中推送流量计数据：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果你正在设置新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **RainMachine: Push flow meter data**。
6. 选择 **Controller** 并输入 **Value**，还可以选择填写 **Unit of measurement**。
7. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Controller:
  description: 要将流量计数据发送到的控制器。
  required: true
Value:
  description: 要发送的流量计数值。接受任何正数。
  required: true
Unit of measurement:
  description: "要发送的流量计单位：clicks、gal、litre 或 m3。"
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `rainmachine.push_flow_meter_data`。一个基本示例如下：

{% example %}
action: |
  action: rainmachine.push_flow_meter_data
  data:
    device_id: 4de41b1e3d8f0b6e3c0e2a3b1f5a7c9d
    value: 100
    unit_of_measurement: "litre"
{% endexample %}

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要将流量计数据发送到的控制器。
  required: true
  type: string
value:
  description: >
    要发送的流量计数值。接受任何正数。
  required: true
  type: float
unit_of_measurement:
  description: >
    要发送的流量计单位：clicks、gal、litre 或 m3。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
