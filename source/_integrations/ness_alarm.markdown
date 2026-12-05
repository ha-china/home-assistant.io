---
description: 将 Ness D8x/D16x 报警系统与 Home Assistant 集成的说明。
ha_release: 0.85
ha_domain: ness_alarm
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Ness Alarm** {% term integration %} 集成让拥有 Ness D8x/D16x 报警系统的 Home Assistant 用户能够利用其报警系统及其传感器，为 Home Assistant 提供有关家庭的信息。Home Assistant 与报警系统之间的连接通过一个必须连接到报警系统的 IP232 模块来实现。

目前 Home Assistant 支持以下设备类型：

- 二进制传感器（binary sensor）：报告区域（zone）状态
- 报警控制面板：报告报警状态，并可用于布防/撤防系统

该模块通过 [Ness D8x/D16x ASCII 协议](https://ia802202.us.archive.org/16/items/ness-d-8x-d-16x-serial-interface.-ascii-protocol/Ness%20D8x%20D16x%20Serial%20Interface.%20ASCII%20Protocol.pdf)进行通信。

## 前提条件

在安装 IP232 模块的过程中，需要为设备配置正确的设置。根据 [iComms Manual](https://ness.zendesk.com/hc/en-us/articles/360021989074-iComms-Manual)，有 3 个关键步骤：

1. 为 IP232 模块设置正确的波特率（9600）。
2. 确保设备通过 DHCP 分配的 IP 地址或静态 IP 地址保持连接。
3. 设置报警面板以允许串口控制。在 D8x/D16x 面板上，需要将 `P 199 E` `1E` 设置为 `6E` 并设为 `ON`（仅 v6 及更新版本的面板支持 6E）。

如果步骤 1 和 2 中的设置不正确，该集成将无法与设备正常通信。如果步骤 3 中的 `P 199 E` 配置不当，事件发生时数据将不会发送到该集成。

{% important %}
这些设置配置错误将导致该集成无法正常运行。
{% endimportant %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "IP232 模块在您家庭网络中的主机名或 IP 地址。"
Port:
  description: "IP232 模块监听客户端的端口。"
Infer arming state:
  description: "仅通过系统状态事件推断撤防状态。这可以解决某些面板（`<v5.8`）在布防时会发出 `update.status = []` 的缺陷。"
{% endconfiguration_basic %}

### 管理区域

添加区域（zone）可以让您监控家中的各个独立区域，例如门、窗和移动传感器。每个区域在 Home Assistant 中都会显示为一个二进制传感器。

设置好集成后，您可以通过 UI 添加区域：

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 找到 **Ness Alarm** 集成并选择 **Configure**。
3. 选择 **Add zone** 以添加新区域。
4. 输入区域编号（1-32）并选择区域类型（设备类别）。
5. 该区域将作为独立设备显示在 Home Assistant 中。

您随时可以通过选择区域的配置按钮来重新配置区域的设备类别。

{% include integrations/option_flow.md %}

{% configuration_basic %}
Show arm home mode:
  description: "在报警面板上显示 **Arm home** 选项。默认开启。"
{% endconfiguration_basic %}

{% include integrations/actions.md %}
