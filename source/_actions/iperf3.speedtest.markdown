---
title: "速度测试"
action: iperf3.speedtest
domain: iperf3
description: "按需运行 iperf3 速度测试。"
---

使用此动作可以立即运行 iperf3 速度测试，而无需等待下一次计划测试。当您想要获取最新测量结果时，这非常方便，例如在网络更改后检查您的连接。

{% include actions/ui_header.md %}

要从自动化或脚本中运行速度测试：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Iperf3: Speedtest**。
6. 可选：设置 **主机** 以针对单个已配置的服务器进行测试。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Host:
  description: 要测试的已配置 iperf3 服务器的主机名或 IP 地址。如果留空，则对所有已配置的服务器进行测试。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `iperf3.speedtest`。一个基本示例如下：

{% example %}
action: |
  action: iperf3.speedtest
  data:
    host: "iperf.he.net"
{% endexample %}

这将对 `iperf.he.net` 服务器运行速度测试。

### YAML 中的选项

{% options_yaml %}
host:
  description: >
    要测试的已配置 iperf3 服务器的主机名或 IP 地址。如果省略，
    则对所有已配置的服务器进行测试。
  required: false
  type: string
{% endoptions_yaml %}

## 了解更多

- 将主机留空可同时对所有已配置的服务器进行测试。
- 当您设置了较长的扫描间隔，并希望在不等待下一次自动测试的情况下获得最新结果时，此动作最为有用。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：路由器重启后运行速度测试

当路由器恢复在线时，运行 iperf3 速度测试，以便获得连接的最新测量结果。

- **触发器**：状态改变
  - **实体**：路由器在线传感器
  - **到**：On
- **动作**：Iperf3: Speedtest

{% details "路由器重启后测试的 YAML 示例" %}

{% example %}
automation: |
  alias: "Run iperf3 test after router reboot"
  triggers:
    - trigger: state
      entity_id: binary_sensor.router_online
      to: "on"
  actions:
    - action: iperf3.speedtest
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
