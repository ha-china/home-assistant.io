---
title: "连接 LTE"
action: netgear_lte.connect_lte
domain: netgear_lte
description: "请求 NETGEAR LTE 调制解调器建立其 LTE 连接。"
related_actions:
  - netgear_lte.disconnect_lte
  - netgear_lte.set_option
  - netgear_lte.delete_sms
---

**NETGEAR LTE: Connect LTE** 动作会请求您的 NETGEAR LTE 调制解调器建立其 LTE 连接。当调制解调器无法自行连接时，这会很有用。

当您希望通过自动化让移动连接上线时，这个动作非常方便，例如作为有线互联网连接中断时的故障切换（failover）。

{% include actions/ui_header.md %}

要从自动化或脚本中连接调制解调器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **NETGEAR LTE: Connect LTE**。
6. 如果您有多个调制解调器，请输入应连接的调制解调器的 **主机（Host）**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，您通过 **主机（Host）** 字段来选择调制解调器，而不是选择区域、设备、实体或标签。当您只配置了一个调制解调器时，可以将其留空。

### 用户界面中的选项

{% options_ui %}
Host:
  description: 应连接的调制解调器。当只配置了一个调制解调器时为可选。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `netgear_lte.connect_lte`。一个基本示例如下：

{% example %}
action: |
  action: netgear_lte.connect_lte
  data:
    host: 192.168.5.1
{% endexample %}

这会请求给定主机上的调制解调器建立其 LTE 连接。

### YAML 中的选项

{% options_yaml %}
host:
  description: >
    应连接的调制解调器。当只配置了一个调制解调器时为可选。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：有线互联网中断时让 LTE 上线

当连接性传感器报告您的有线互联网已断开时，请求调制解调器通过 LTE 连接。

- **触发器**：状态改变
  - **实体**：互联网连接传感器
  - **到**：Off
- **动作**：NETGEAR LTE: Connect LTE

{% details "YAML example for connecting LTE on internet loss" %}

{% example %}
automation: |
  alias: "LTE failover on internet loss"
  triggers:
    - trigger: state
      entity_id: binary_sensor.internet_connection
      to: "off"
  actions:
    - action: netgear_lte.connect_lte
      data:
        host: 192.168.5.1
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
