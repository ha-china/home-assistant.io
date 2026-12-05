---
description: 将 Conexa SMGW 与 Home Assistant 集成的说明。
ha_release: '2026.10'
ha_domain: theben_conexa
related:
  - url: https://www.theben-se.de/conexa/
    title: Theben Smart Energy 网站
---

**Theben Conexa** {% term integration %} 集成允许你将 Home Assistant 连接到 [Theben Smart Energy](https://www.theben-se.de/conexa/) 的 Conexa 3.0 设备。智能网关（Smart Meter Gateway，SMGW）是现代电网的安全通信枢纽。Conexa 内置了家庭局域网（Home Area Network，HAN）接口。此集成可以利用该本地连接直接读取你的电表数据，而无需依赖云端。

## 支持的设备

以下设备已知受此集成支持：

- Conexa 3.0

## 前提条件

1. 要访问 HAN 接口，你需要从电网运营商处获取 _IP 地址_、_用户名_ 和 _密码_。
2. 有些电网运营商还需要自行启用 HAN 接口。
3. 可选但强烈建议：通过访问 <abbr title="Smart Meter Gateway">SMGW</abbr> 的网页界面（应为 `https://IP/`）来测试连接性和身份验证。
4. 确保运行 Home Assistant 的设备与 <abbr title="Smart Meter Gateway">SMGW</abbr> 之间具有网络连接。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "你的 SMGW 的 IP 地址或主机名。例如 `192.168.1.200` 或 `conexa.local`。它由你的电网运营商指定，你无法更改。"
Username:
    description: "访问你的 SMGW 所用的用户名。由你的电网运营商提供。"
Password:
    description: "访问你的 SMGW 所用的密码。由你的电网运营商提供。"
{% endconfiguration_basic %}

## 支持的功能

**Theben Conexa** 集成提供以下实体。

### 传感器

- **消耗的电能**
  - **描述**：你从电网使用的电能总量。此值应与你的电表显示屏上显示的数值相同。
  - **备注**：Conexa SMGW 每 15 分钟提供一次新的测量值。

- **馈入的电能**
  - **描述**：你馈入电网的电能总量。
  - **备注**：仅当你的电网运营商配置了此功能时，网关才会提供该测量值。有关通过 HAN 接口分析 SMGW 原始数据的说明，请参阅 [Theben Conexa SMGW wiki](https://gitlab.com/michael.dluhosch/theben-conexa-smgw/-/wikis/home)。Conexa SMGW 每 15 分钟提供一次新的测量值。

## 数据更新

**Theben Conexa** 集成每 15 分钟{% term polling polls %}一次设备数据。这是由于当前固件版本的限制，不允许轮询实时电表读数。<abbr title="Smart Meter Gateway">SMGW</abbr> 按照以下方案每 15 分钟提供一次新的测量值：在任何 UTC 小时 `hh`，新值会在 `hh:00`、`hh:15`、`hh:30` 和 `hh:45` 提供。因此，此集成会在这些时间点之后几秒进行轮询，以便你在 Home Assistant 中始终能访问最新数据。

## 故障排除

### 无法设置设备

#### 症状：“无法访问此设备”

在尝试设置集成时，表单显示“无法访问此设备”的消息。

#### 描述

最可能的原因是，你运行 Home Assistant 的设备与你的 <abbr title="Smart Meter Gateway">SMGW</abbr> 位于不同的 IPv4 子网中。由于 SMGW 使用由电网运营商设置的静态 IP 地址，你可能需要更改 Home Assistant 的网络设置，以便设备之间能够互相访问。

#### 解决方法

要解决此问题，请尝试以下选项之一：

- 选项 1：更改 <abbr title="Dynamic Host Configuration Protocol">DHCP</abbr> 服务器设置：如果你的 Home Assistant 设备从 DHCP 服务器（你的路由器）获取网络设置，请更改 DHCP 设置，使其分配与你的 <abbr title="Smart Meter Gateway">SMGW</abbr> 相同子网内的 IP 地址。
- 选项 2：为 Home Assistant 设备添加另一个 IP 地址：一个网络接口可以分配多个 IP 地址。例如，如果你的设备目前在 `eth0` 上使用 `192.168.188.4/24`，而 <abbr title="Smart Meter Gateway">SMGW</abbr> 的静态 IP 为 `192.168.1.200/24`，那么你可以为 `eth0` 分配例如 `192.168.1.4/24` 作为另一个 IP。
- 选项 3：你拥有（半）专业路由器：如果你的路由器足够“智能”，你可以将其设置为同时连接两个子网，并在两者之间提供静态路由。_提示：_ 大多数由 <abbr title="Internet service provider">ISP</abbr>（互联网服务提供商）提供的路由器/网关不具备此功能。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
