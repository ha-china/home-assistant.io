---
description: 将 SNMP 集成到 Home Assistant 的说明。
ha_release: 0.57
ha_domain: snmp
---

许多路由器、Wi-Fi 接入点、打印机以及其他联网设备都支持[简单网络管理协议（SNMP）](https://en.wikipedia.org/wiki/Simple_Network_Management_Protocol)。这是一种用于监控/管理联网设备的标准化方法。SNMP 使用树状层次结构，其中每个节点都是一个对象。许多对象包含持续更新的指标列表，例如网络接口吞吐量、磁盘活动、网络中的活动设备、碳粉余量等。

Home Assistant 目前支持以下设备类型：

- [在线检测](#presence-detection)
- [传感器](#sensor)
  - [查找 OID](#finding-oids)
  - [示例](#examples)
    - [打印机运行分钟数](#printer-uptime-minutes)
- [开关](#switch)

{% important %}
此设备跟踪器需要目标网络设备启用 SNMP。您可能需要在路由器、交换机、服务器或任何您想从中提取信息的设备上手动安装 SNMP 支持。
{% endimportant %}

## 在线检测

以下 OID 对应各种常见路由器品牌的当前 MAC 地址表。这些表反映了网络上最近出现的所有设备。然而，由于设备通常在预定义的超时时间（通常为设备最后一次在网络上活动后的 5-15 分钟，具体取决于制造商的实现）之后才会从这些内部表中移除，因此这对于[设备跟踪](/home-assistant/integrations/device_tracker/)的效果不如预期。如果需要接近实时的数值，建议改用 [Ping](/home-assistant/integrations/ping) 或 [Nmap](/home-assistant/integrations/nmap_tracker) 集成。

| 品牌     | 设备/固件                         | OID                                             |
| -------- | -------------------------------- | ----------------------------------------------- |
| Aerohive | AP230                            | `1.3.6.1.4.1.26928.1.1.1.2.1.2.1.1`             |
| Apple    | Airport Express（第二代）7.6.9   | `1.3.6.1.2.1.3.1.1.2` 或 `1.3.6.1.2.1.4.22.1.2` |
| Aruba    | AOS 6.5.4.8 上的 IAP325          | `1.3.6.1.4.1.14823.2.3.3.1.2.4.1.1`             |
| BiPAC    | 7800DXL 固件 2.32e               | `1.3.6.1.2.1.17.7.1.2.2.1.1`                    |
| DD-WRT   | 未知版本/型号                    | `1.3.6.1.2.1.4.22.1.2`                          |
| IPFire   | 2.25                             | `1.3.6.1.2.1.4.22.1.2`                          |
| MikroTik | 未知 RouterOS 版本/型号          | `1.3.6.1.4.1.14988.1.1.1.2.1.1`                 |
| MikroTik | RB2011 上的 RouterOS 6.x         | `1.3.6.1.2.1.4.22.1.2`                          |
| OpenWrt  | Chaos Calmer 15.05               | `1.3.6.1.2.1.4.22.1.2`                          |
| OPNsense | 19.1                             | `1.3.6.1.2.1.4.22.1.2`                          |
| pfSense  | 2.2.4                            | `1.3.6.1.2.1.4.22.1.2`                          |
| Ruckus   | ZoneDirector 9.13.3              | `1.3.6.1.4.1.25053.1.2.2.1.1.3.1.1.1.6`         |
| TP-Link  | Archer VR1600v                   | `1.3.6.1.2.1.3.1.1.2.16.1`                      |
| TP-Link  | Archer VR2600v                   | `1.3.6.1.2.1.3.1.1.2.19.1`                      |
| TP-Link  | Archer VR600                     | `1.3.6.1.2.1.3.1.1.2`                           |
| Ubiquiti | Edgerouter Lite v1.9.0           | `1.3.6.1.2.1.4.22.1.2`                          |

要在您的安装中使用 SNMP 版本 1 或 2c，请将以下内容添加到您的 `configuration.yaml` 文件中：

```yaml
# Example configuration.yaml entry for SNMP version 1 or 2c
device_tracker:
  - platform: snmp
    host: 192.168.1.1
    community: public
    baseoid: 1.3.6.1.4.1.14988.1.1.1.2.1.1
```

如果您的网络设备支持 SNMP 版本 3 并且已正确配置，您可以通过添加 `auth_key` 和 `priv_key` 变量来启用加密。配置示例：

```yaml
# Example configuration.yaml entry for SNMP version 3
device_tracker:
  - platform: snmp
    host: 192.168.1.1
    community: USERNAME
    auth_key: AUTHPASS
    priv_key: PRIVPASS
    baseoid: 1.3.6.1.4.1.14988.1.1.1.2.1.1
```

{% configuration %}
host:
  description: 路由器的 IP 地址，例如 192.168.1.1。
  required: true
  type: string
community:
  description: 为设备设置的 SNMP 团体名（community）。大多数设备的默认团体名为 `public`，权限为只读（这对大多数用途已经足够）。
  required: true
  type: string
baseoid:
  description: 可以找到无线客户端注册信息的 OID 前缀，通常是厂商特定的。建议使用数字表示法。要找到此基础 OID，请查阅厂商文档或设备的 MIB 文件。
  required: true
  type: string
auth_key:
  description: "SNMPv3 的认证密钥。还必须设置变量 `priv_key`。"
  required: inclusive
  type: string
priv_key:
  description: "SNMPv3 的隐私密钥。还必须设置变量 `auth_key`。"
  required: inclusive
  type: string
{% endconfiguration %}

有关如何配置要跟踪的人员的说明，请参阅[设备跟踪器集成页面](/home-assistant/integrations/device_tracker/)。

{% include integrations/using_templates.md %}

## 传感器

`snmp` 传感器平台显示网络设备通过 SNMP 协议提供的数值。

要在您的安装中启用此传感器，请将以下内容添加到您的 `configuration.yaml` 文件中：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: snmp
    host: 192.168.1.32
    baseoid: 1.3.6.1.4.1.2021.10.1.3.1
```

{% configuration %}
accept_errors:
  description: "决定传感器是否应在 SNMP 主机不可达或无响应时仍然启动并继续工作。这样即使例如您启动 Home Assistant 时打印机未开机，传感器也能正常初始化。"
  required: false
  type: string
  default: false
auth_key:
  description: 用于 SNMP v3 的认证密钥。
  required: false
  type: string
  default: no key
auth_protocol:
  description: 用于 SNMP v3 的认证协议。
  required: false
  type: string
  default: 'none'
baseoid:
  description: 信息所在的 OID。建议使用数字表示法。
  required: true
  type: string
community:
  description: "为设备设置的 SNMP 团体名（community），用于 SNMP v1 和 v2c。大多数设备的默认团体名为 `public`，权限为只读（这对大多数不接受通过 SNMP 直接修改参数的设备（如打印机）已经足够）。"
  required: false
  type: string
  default: 'public'
default_value:
  description: "决定当设置了 `accept_errors` 且主机不可达或无响应时传感器应采用的值。如果未设置，出错时传感器的值将为 `unknown`。"
  required: false
  type: string
device_class:
  description: 设置[设备的类别](/home-assistant/integrations/sensor#device-class)，改变前端显示的设备状态和图标。
  required: false
  type: string
host:
  description: 您的主机的 IP 地址，例如 `192.168.1.32`。
  required: false
  type: string
  default: 'localhost'
icon:
  description: 为 SNMP 传感器的图标定义模板。
  required: false
  type: template
name:
  description: 为 SNMP 传感器的名称定义模板。
  required: false
  type: template
  default: SNMP
picture:
  description: 为 SNMP 传感器的实体图片定义模板。
  required: false
  type: template
port:
  description: 您的主机的 SNMP 端口。
  required: false
  type: string
  default: '161'
priv_key:
  description: 用于 SNMP v3 的隐私密钥。
  required: false
  type: string
  default: no key
priv_protocol:
  description: 用于 SNMP v3 的隐私协议。
  required: false
  type: string
  default: 'none'
state_class:
  description: 传感器的 [state_class](/home-assistant/integrations/sensor/#state-class)。
  required: false
  type: string
unique_id:
  description: 唯一标识此实体的 ID。这允许从网页界面更改 `name`、`icon` 和 `entity_id`。
  required: false
  type: string
unit_of_measurement:
  description: 定义传感器的测量单位（如有）。设置 `device_class` 后，单位必须是[该设备类别所列单位](/home-assistant/integrations/sensor/#list-of-available-device-classes)之一。
  required: false
  type: string
username:
  description: 用于认证的用户名。
  required: false
  type: string
  default: ''
value_template:
  description: "定义用于解析值的[模板](/home-assistant/docs/templating/where-to-use/#processing-incoming-data)。"
  required: false
  type: template
version:
  description: "SNMP 协议版本，`1`、`2c` 或 `3`。需要 `2c` 或更高版本才能从 64 位计数器读取数据。"
  required: false
  type: string
  default: '1'
{% endconfiguration %}

`auth_protocol` 的有效值：

- **none**
- **hmac-md5**
- **hmac-sha**
- **hmac128-sha224**
- **hmac192-sha256**
- **hmac256-sha384**
- **hmac384-sha512**

`priv_protocol` 的有效值：

- **none**
- **des**
- **3des-ede**
- **aes-cfb-128**
- **aes-cfb-192**
- **aes-cfb-256**

### 查找 OID

OID 因厂商而异，在不同系统上可能有所不同。查找 OID 的最佳位置是设备手册或厂商文档。例如，以下 OID 用于 Linux 系统的负载。

- 1 分钟负载：`1.3.6.1.4.1.2021.10.1.3.1`
- 5 分钟负载：`1.3.6.1.4.1.2021.10.1.3.2`
- 15 分钟负载：`1.3.6.1.4.1.2021.10.1.3.3`

有许多可用于处理 SNMP 的工具。`snmpwalk` 可以让您轻松获取 OID 的值。

```bash
$ snmpwalk -Os -c public -v 2c 192.168.1.32 1.3.6.1.4.1.2021.10.1.3.1
laLoad.1 = STRING: 0.19
```

### 示例

#### 打印机运行分钟数

根据最常见的 SNMP 标准，设备的运行时间可通过 OID `1.3.6.1.2.1.1.3.0` 访问。该值使用一种称为 `TimeTicks` 的格式表示，单位为百分之一秒。

要创建一个以分钟为单位显示打印机运行时间的传感器，可以使用以下配置：

```yaml
# Example configuration.yaml entry
sensor:
  - platform: snmp
    name: "Printer uptime"
    host: 192.168.2.21
    baseoid: 1.3.6.1.2.1.1.3.0
    accept_errors: true
    unit_of_measurement: "minutes"
    value_template: "{{((value | int) / 6000) | int}}"
```

`accept_errors` 选项允许传感器在 Home Assistant 首次启动时即使打印机未开机也能正常工作：传感器只会显示 `-` 而不是分钟数。

`value_template` 选项将原始值转换为分钟。

## 开关

`snmp` 开关平台允许您控制支持 SNMP 的设备。

目前仅支持接受整数值的 SNMP OID。支持 SNMP v1、v2c 和 v3。

要在您的安装中使用 SNMP 开关：

```yaml
# Example configuration.yaml entry:
switch:
  - platform: snmp
    host: 192.168.0.2
    baseoid: 1.3.6.1.4.1.19865.1.2.1.4.0
```

{% configuration %}
baseoid:
  description: 用于轮询开关状态的 SNMP BaseOID。
  required: true
  type: string
command_oid:
  description: 用于设置开关开和关的 SNMP OID（如果与 `baseoid` 不同）。
  required: false
  type: string
host:
  description: 要控制的主机 IP/主机名。
  required: false
  type: string
  default: 'localhost'
port:
  description: 用于通信的端口。
  required: false
  type: string
  default: '161'
community:
  description: 用于认证的团体字符串（SNMP v1 和 v2c）。
  required: false
  type: string
  default: 'private'
username:
  description: 用于认证的用户名。
  required: false
  type: string
  default: ''
auth_key:
  description: 用于 SNMP v3 的认证密钥。
  required: false
  type: string
  default: no key
auth_protocol:
  description: 用于 SNMP v3 的认证协议。
  required: false
  type: string
  default: 'none'
priv_key:
  description: 用于 SNMP v3 的隐私密钥。
  required: false
  type: string
  default: no key
priv_protocol:
  description: 用于 SNMP v3 的隐私协议。
  required: false
  type: string
  default: 'none'
version:
  description: 要使用的 SNMP 版本 - `1`、`2c` 或 `3`。
  required: false
  type: string
  default: '1'
payload_on:
  description: 表示开关 `On` 状态的返回值。如果未设置 `command_payload_on`，则写入时也使用相同的值来打开开关。
  required: false
  type: string
  default: '1'
payload_off:
  description: 表示开关 `Off` 状态的返回值。如果未设置 `command_payload_off`，则写入时也使用相同的值来关闭开关。
  required: false
  type: string
  default: '0'
command_payload_on:
  description: 打开开关时要写入的值（如果与 `payload_on` 不同）。
  required: false
  type: string
command_payload_off:
  description: 关闭开关时要写入的值（如果与 `payload_off` 不同）。
  required: false
  type: string
vartype:
  description: "`payload_on` 和 `payload_off` 命令的 SNMP vartype，如 [RFC1902](https://tools.ietf.org/html/rfc1902.html) 中所定义。"
  required: false
  type: string
  default: 'none'
{% endconfiguration %}

您应该向设备厂商确认正确的 OID 以及打开和关闭开关所用的值。

`auth_protocol` 的有效值：

- **none**
- **hmac-md5**
- **hmac-sha**
- **hmac128-sha224**
- **hmac192-sha256**
- **hmac256-sha384**
- **hmac384-sha512**

`priv_protocol` 的有效值：

- **none**
- **des**
- **3des-ede**
- **aes-cfb-128**
- **aes-cfb-192**
- **aes-cfb-256**

`vartype` 的有效值：

- **Counter32**
- **Counter64**
- **Gauge32**
- **Integer32**
- **Integer**
- **IpAddress**
- **ObjectIdentifier**
- **OctetString**
- **Opaque**
- **TimeTicks**
- **Unsigned32**

完整示例：

```yaml
switch:
  - platform: snmp
    name: SNMP v1 switch
    host: 192.168.0.2
    community: private
    baseoid: 1.3.6.1.4.1.19865.1.2.1.4.0
    payload_on: 1
    payload_off: 0

  - platform: snmp
    name: SNMP v3 switch
    host: 192.168.0.3
    version: "3"
    username: "myusername"
    auth_key: "myauthkey"
    auth_protocol: "hmac-sha"
    priv_key: "myprivkey"
    priv_protocol: "aes-cfb-128"
    baseoid: 1.3.6.1.4.1.19865.1.2.1.4.0
    payload_on: 1
    payload_off: 0

  - platform: snmp
    name: Enable PoE on NETGEAR switch port 2 using SNMP v3
    host: 192.168.0.4
    version: "3"
    username: "myusername"
    auth_key: "myauthkey"
    auth_protocol: "hmac-sha"
    priv_key: "myprivkey"
    priv_protocol: "des"
    baseoid: 1.3.6.1.4.1.4526.11.15.1.1.1.1.1.2
    payload_on: 15400
    payload_off: 3000
    vartype: Gauge32
```
