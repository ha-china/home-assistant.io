---
title: "断开 LTE 连接"
action: netgear_lte.disconnect_lte
domain: netgear_lte
description: "请求 NETGEEAR LTE 调制解调器关闭其 LTE 连接。"
related_actions:
  - netgear_lte.connect_lte
  - netgear_lte.set_option
  - netgear_lte.delete_sms
---

**NETGEAR LTE: Disconnect LTE**（断开 LTE 连接）动作会请求您的 NETGEAR LTE 调制解调器关闭其 LTE 连接。

当您希望通过自动化断开移动网络连接时，此功能非常实用，例如在有线互联网连接恢复后切换回有线连接。

{% include actions/ui_header.md %}

要通过自动化或脚本断开调制解调器的连接：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **NETGEAR LTE: Disconnect LTE**。
6. 如果您有多个调制解调器，请输入要断开连接的调制解调器的 **Host**。
7. 选择 **Save**。

此动作不支持目标。在用户界面中，您需要通过 **Host** 字段选择调制解调器，而不是选择区域、设备、实体或标签。当您只配置了一个调制解调器时，可以将其留空。

### 用户界面中的选项

{% options_ui %}
Host:
  description: 要断开连接的调制解调器。当只配置了一个调制解调器时为可选。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `netgear_lte.disconnect_lte`。基本示例如下：

{% example %}
action: |
  action: netgear_lte.disconnect_lte
  data:
    host: 192.168.5.1
{% endexample %}

这会请求指定主机的调制解调器关闭其 LTE 连接。

### YAML 中的选项

{% options_yaml %}
host:
  description: >
    要断开连接的调制解调器。当只配置了一个调制解调器时为可选。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：有线互联网恢复时断开 LTE

当连接性传感器报告您的有线互联网已恢复时，请求调制解调器关闭 LTE 连接。

- **触发器**：状态改变
  - **实体**：互联网连接传感器
  - **到**：On
- **动作**：NETGEAR LTE: Disconnect LTE

{% details "YAML example for disconnecting LTE when internet returns" %}

{% example %}
automation: |
  alias: "Drop LTE when internet returns"
  triggers:
    - trigger: state
      entity_id: binary_sensor.internet_connection
      to: "on"
  actions:
    - action: netgear_lte.disconnect_lte
      data:
        host: 192.168.5.1
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
