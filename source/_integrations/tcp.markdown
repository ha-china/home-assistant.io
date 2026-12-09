---
description: 在 Home Assistant 中设置 TCP 的说明。
ha_release: 0.14
ha_domain: tcp
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**TCP** {% term integration %} 集成允许集成一些尚无特定 Home Assistant 集成的服务。如果该服务通过 TCP 套接字以简单的请求/回复机制进行通信，那么这个集成很可能可以与它集成。

目前 Home Assistant 支持以下设备类型：

- [二进制传感器](#binary-sensor)
- [传感器](#sensor)

## 传感器

要启用 TCP {% term integration %}，请将以下行添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: tcp
    host: IP_ADDRESS
    port: PORT
    payload: PAYLOAD
```

{% configuration %}
name:
  description: 您希望在 Home Assistant 中为该传感器指定的名称。
  required: false
  type: string
host:
  description: 要连接的主机名/IP 地址。
  required: true
  type: string
port:
  description: 连接到主机所使用的端口。
  required: true
  type: integer
payload:
  description: 发送给主机以获取我们感兴趣的响应的内容。
  required: true
  type: string
timeout:
  description: 等待服务响应的秒数，超时后放弃并断开连接。
  required: false
  default: 10
  type: integer
value_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#processing-incoming-data)来提取值。默认假定整个响应即为该值。
  required: false
  type: template
unit_of_measurement:
  description: 用于该值的测量单位。
  required: false
  type: string
buffer_size:
  description: 接收缓冲区的大小（以字节为单位）。如果您预计接收到的响应大于默认值，请将其设置为更大的值。
  required: false
  default: "`1024`"
  type: integer
ssl:
  description: 如果为 `true`，则使用 SSL/TLS。
  required: false
  default: false
  type: boolean
verify_ssl:
  description: 如果服务器使用自签名证书，请将其设置为 `false`。
  required: false
  default: true
  type: boolean
{% endconfiguration %}

### 示例

在本节中，您可以找到一些使用该传感器的实际示例。

#### EBUSd

[EBUSd](https://github.com/john30/ebusd/wiki) 服务可以连接到某些家用供暖/制冷系统上的 EBUS 串行总线。使用该服务可以提取各种指标，这些指标在 Home Assistant 中可能会很有用。要使用 EBUSd，您需要通过 TCP 套接字连接到它并向其发送命令。该服务将以它从 EBUS 接收到的值进行响应。在命令行上，这看起来类似于：

```bash
$ echo "r WaterPressure" | nc 10.0.0.127 8888
0.903;ok
```

您会注意到服务的输出不只是一个单一的值（它还包含“;ok”）。要获取我们感兴趣的值，我们可以使用 Jinja2 模板。接收到的响应会作为 `value` 变量注入到模板中。要在 Home Assistant 中使用此值，请使用以下配置：

```yaml
sensor:
# Example configuration.yaml entry
  - platform: tcp
    name: Central Heating Pressure
    host: 10.0.0.127
    port: 8888
    timeout: 5
    payload: "r WaterPressure\n"
    value_template: "{{ value.split(';')[0] }}"
    unit_of_measurement: Bar
```

#### hddtemp

工具 `hddtemp` 用于收集硬盘的温度。

```bash
$ hddtemp
/dev/sda: SAMSUNG MZMTE256HMHP-000L1: 39°C
```

使用 `hddtemp -d` 可以在端口 7634 上以 TCP/IP 守护进程模式运行该工具，这使您能够通过网络获取数据。

```bash
$ telnet localhost 7634
Trying 127.0.0.1...
Connected to localhost.
Escape character is '^]'.
|/dev/sda|SAMSUNG MZMTE256HMHP-000L1|38|C|Connection closed by foreign host.
```

`hddtemp` 传感器的 `configuration.yaml` 文件条目可能如下例所示。

```yaml
sensor:
# Example configuration.yaml entry
  - platform: tcp
    name: HDD temperature
    host: 127.0.0.1
    port: 7634
    timeout: 5
    payload: "\n"
    value_template: "{{ value.split('|')[3] }}"
    unit_of_measurement: "°C"
```

## 二进制传感器

TCP 二进制传感器是 [TCP 传感器](#sensor)的一种类型，其状态为“关”或“开”。要使用这种传感器类型，除了 TCP 传感器的配置之外，您还必须提供一个 `value_on` 值，以表示设备打开时返回的内容。

要启用此传感器，请将以下行添加到您的 `configuration.yaml` 中：

```yaml
# Example configuration.yaml entry
binary_sensor:
  - platform: tcp
    host: IP_ADDRESS
    port: PORT
    payload: PAYLOAD
    value_on: 1
```

{% configuration %}
name:
  description: 您希望在 Home Assistant 中为该传感器指定的名称。
  required: false
  type: string
  default: TCP Sensor
host:
  description: 要连接的主机名/IP 地址。
  required: true
  type: string
port:
  description: 连接到主机所使用的端口。
  required: true
  type: integer
payload:
  description: 发送给主机以获取我们感兴趣的响应的内容。
  required: true
  type: string
value_on:
  description: 设备处于“开”状态时返回的值。
  required: true
  type: string
value_template:
  description: 定义一个[模板](/home-assistant/docs/templating/where-to-use/#processing-incoming-data)来提取值。
  required: false
  type: template
  default: entire response is the value
buffer_size:
  description: 接收缓冲区的大小（以字节为单位）。如果您预计接收到的响应大于默认值，请将其设置为更大的值。
  required: false
  type: integer
  default: 1024
timeout:
  description: 等待服务响应的秒数，超时后放弃并断开连接。
  required: false
  type: integer
  default: 10
ssl:
  description: 如果为 `true`，则使用 SSL/TLS。
  required: false
  default: false
  type: boolean
verify_ssl:
  description: 如果服务器使用自签名证书，请将其设置为 `false`。
  required: false
  default: true
  type: boolean
{% endconfiguration %}
