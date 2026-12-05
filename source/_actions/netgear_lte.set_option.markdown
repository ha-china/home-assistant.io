---
title: "设置选项"
action: netgear_lte.set_option
domain: netgear_lte
description: "在 NETGEAR LTE 调制解调器上设置连接选项。"
related_actions:
  - netgear_lte.connect_lte
  - netgear_lte.disconnect_lte
  - netgear_lte.delete_sms
---

**NETGEAR LTE: 设置选项**动作会更改 NETGEAR LTE 调制解调器上的连接设置，与调制解调器网页界面中提供的选项相同。您可以设置故障转移（failover）模式、自动连接模式，或两者同时设置。

当您希望通过自动化来调整调制解调器管理连接的方式时，这个功能非常实用，例如仅在您离家时才允许使用移动数据。

{% include actions/ui_header.md %}

要从自动化或脚本中设置调制解调器选项：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当…时**部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **NETGEAR LTE: 设置选项**。
6. 设置**故障转移**模式、**自动连接**模式，或两者同时设置。如果您有多个调制解调器，还需输入**主机**。
7. 选择**保存**。

此动作不支持目标。在用户界面中，您需要通过**主机**字段选择调制解调器，而不是选择区域、设备、实体或标签。当您只配置了一个调制解调器时，可以将其留空。

### 用户界面中的选项

{% options_ui %}
Host:
  description: 要设置选项的调制解调器。仅配置了一个调制解调器时为可选。
  required: false
Failover:
  description: "故障转移模式：`wire`（仅有线连接）、`mobile`（仅移动网络连接）或 `auto`（有线连接，故障时转移到移动网络）。"
  required: false
Auto-connect:
  description: "自动连接模式：`never`、`home`（仅在不漫游时连接）或 `always`。"
  required: false
{% endoptions_ui %}

您至少需要设置**故障转移**或**自动连接**中的一项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `netgear_lte.set_option`。一个基本示例如下：

{% example %}
action: |
  action: netgear_lte.set_option
  data:
    host: 192.168.5.1
    failover: auto
    autoconnect: home
{% endexample %}

这会在调制解调器上设置故障转移和自动连接模式。

### YAML 中的选项

{% options_yaml %}
host:
  description: >
    要设置选项的调制解调器。仅配置了一个调制解调器时为可选。
  required: false
  type: string
failover:
  description: >
    故障转移模式。可选 `wire`（仅有线连接）、`mobile`（仅移动
    网络连接）或 `auto`（有线连接，故障时转移到移动网络）。
  required: false
  type: string
autoconnect:
  description: >
    自动连接模式。可选 `never`、`home`（仅在不
    漫游时连接）或 `always`。
  required: false
  type: string
{% endoptions_yaml %}

您至少需要设置 `failover` 或 `autoconnect` 中的一项。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：离家时设置自动连接模式

当您离家时，将调制解调器设置为始终连接。
- **触发器**：状态改变
  - **实体**：我（person）
  - **到**：Away
- **动作**：NETGEAR LTE: 设置选项

{% details "YAML example for changing auto-connect based on presence" %}

{% example %}
automation: |
  alias: "Mobile data only while away"
  triggers:
    - trigger: state
      entity_id: person.me
      to: not_home
  actions:
    - action: netgear_lte.set_option
      data:
        host: 192.168.5.1
        autoconnect: always
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
