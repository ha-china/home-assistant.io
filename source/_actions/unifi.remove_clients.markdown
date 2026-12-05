---
title: "从 UniFi Network 中移除客户端"
action: unifi.remove_clients
domain: unifi
description: "清理 UniFi Network 应用程序中短暂存在的客户端。"
related_actions:
  - unifi.reconnect_client
---

使用此动作清理短暂连接到您的 UniFi Network 应用程序的客户端，例如在访客或路过设备出现后保持客户端列表整洁。它会移除仅出现很短时间、且您未为其设置名称或固定地址的客户端。

只有同时满足以下两个条件时，客户端才会被移除：

- 首次被发现与最后一次被发现之间的时间少于 15 分钟。
- 未配置固定 IP 地址、主机名或名称。

{% include actions/ui_header.md %}

要在自动化或脚本中移除短暂存在的客户端：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在设置新的自动化，请在 **When** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 从动作列表中搜索并选择 **UniFi Network: Remove clients from the UniFi Network**。
6. 选择 **Save**。

### 界面中的选项

此动作没有选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `unifi.remove_clients`。一个基本示例如下：

{% example %}
action: |
  action: unifi.remove_clients
{% endexample %}

### YAML 中的选项

此动作没有选项。

## 了解更多

- 您已命名或已设置固定 IP 地址或主机名的客户端永远不会被移除。
- 此动作会在您在 Home Assistant 中设置的所有已加载的 UniFi Network 应用程序上运行。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：每周清理短暂存在的客户端

按计划运行清理，使您的客户端列表长期保持易于管理。

- **触发器**：时间：周日 03:00
- **动作**：UniFi Network: Remove clients from the UniFi Network

{% details "Show example YAML" %}

{% example %}
automation: |
  alias: "Weekly UniFi client cleanup"
  triggers:
    - trigger: time
      at: "03:00:00"
  conditions:
    - condition: time
      weekday:
        - sun
  actions:
    - action: unifi.remove_clients
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
