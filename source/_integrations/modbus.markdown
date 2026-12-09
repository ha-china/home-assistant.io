---
description: 关于如何手动注册 Modbus 实体和平台的说明。
ha_release: pre 0.7
ha_domain: modbus
related:
  - docs: /connectivity/modbus/
    title: 关于 Modbus
  - docs: /docs/configuration/
    title: 配置文件
---

**Modbus** {% term integration %} 集成将 Home Assistant 连接到具有 Modbus 接口的设备。许多针对这些设备的集成都会使用 Modbus 集成进行连接，因此您通常无需自行设置。

本页面介绍 **Modbus** 集成。要了解更多关于 Modbus 的信息，请参阅 [Modbus](/home-assistant/connectivity/modbus/)。

如果没有集成支持您的设备，您仍然可以通过在 YAML 中手动配置 Modbus 寄存器来获取其数据。具体步骤请参阅[在 YAML 中设置 Modbus 集线器](#setting-up-a-modbus-hub-in-yaml)。

## 在 YAML 中设置 Modbus 集线器

仅在没有集成支持您的设备时才使用 YAML 中的 Modbus 集线器。此时您需要自行配置设备的 Modbus 寄存器。

前提条件：

- 您拥有管理员权限。
- 您可以编辑 {% term "`configuration.yaml`" %} 文件。
- 您拥有一台具有 Modbus 接口的设备，以及包含您要使用的值地址的 Modbus 文档。
  - 有关寄存器类型和地址等术语，请参阅 [YAML 中使用的 Modbus 术语](#modbus-terms-used-in-yaml)。
- Home Assistant 可以通过以下方式之一访问设备的 Modbus 接口：
  - 通过网络（Modbus TCP 或 Modbus UDP）：设备，或转换为 Modbus TCP 或 UDP 的 Modbus 网关，位于您的网络中。
  - 通过串行连接（Modbus RTU）：设备的 RS-485 线缆连接到以下设备之一，但不能连接到 ESPHome 串行代理：
    - 连接到您的 Home Assistant 系统的 [USB 转 RS-485 适配器](/home-assistant/connectivity/serial/#usb-to-serial-adapter)。
    - 您网络中的[串行设备服务器](/home-assistant/connectivity/serial/#serial-device-server)。

1. 如有需要，请打开设备的 Modbus 接口。
2. 在您的 {% term "`configuration.yaml`" %} 文件中，为与设备的连接添加一个 Modbus 集线器。
   - 有关选项，请参阅[配置 Modbus 通信](#configuring-modbus-communication)。
   - 对于串行设备服务器，请使用 `type: rtuovertcp`。在串行设备服务器本身上设置波特率。详情请参阅[配置 Modbus RTU over TCP 连接](#configuring-a-modbus-rtu-over-tcp-connection)。
3. 在集线器下，为每个您要读取或控制的值添加一个实体。将 `address` 设置为设备存储该值的位置。
   - 有关选项，请参阅[配置 Modbus 实体](#configuring-modbus-entities)。
4. 重启 Home Assistant。
   - 结果：您设备的实体将出现在 Home Assistant 中。
5. 可选：要检查连接，请前往 {% my config_modbus title="**Settings** > **Connectivity** > **Modbus**" %}。
   - 详情请参阅[查看您的 Modbus 连接](/home-assistant/connectivity/modbus/#viewing-your-modbus-connections)。

## Modbus YAML 参考

在 YAML 中设置 Modbus 集线器时使用这些选项。具体步骤请参阅[在 YAML 中设置 Modbus 集线器](#setting-up-a-modbus-hub-in-yaml)。

### YAML 中使用的 Modbus 术语

在 YAML 中设置 Modbus 集线器时，您还需要以下术语。有关一般术语（如 Modbus 网关或单元 ID），请参阅 [Modbus 术语](/home-assistant/connectivity/modbus/#modbus-terminology)。

#### Modbus 集线器

您在 YAML 中 `modbus:` 下配置的连接。Modbus 集线器保持自己的连接，即使某个集成使用相同的设备。

#### 连接类型

Modbus 集线器的 `type` 设置 Home Assistant 访问设备的方式：

- `tcp`：[Modbus TCP](/home-assistant/connectivity/modbus/#modbus-tcp)，用于具有网络接口的设备，或用于进行转换的 [Modbus 网关](/home-assistant/connectivity/modbus/#modbus-gateway)。
- `rtuovertcp`：[Modbus RTU over TCP](/home-assistant/connectivity/modbus/#modbus-rtu-over-tcp)，用于[串行设备服务器](/home-assistant/connectivity/modbus/#serial-device-server)，或用于透明模式的 Modbus 网关。
- `udp`：[Modbus UDP](#modbus-udp)。
- `serial`：[Modbus RTU](/home-assistant/connectivity/modbus/#modbus-rtu) 或 [Modbus ASCII](#modbus-ascii)，通过串行端口，例如 [USB 转 RS-485 适配器](/home-assistant/connectivity/modbus/#usb-to-rs-485-adapter)。

#### Modbus <abbr title="American Standard Code for Information Interchange">ASCII</abbr>

通过串行连接的 Modbus，数据以文本字符形式发送。只有少数设备使用它。使用 `type: serial` 时，设置 `method: ascii`。对于 Modbus RTU，请使用 `method: rtu`。

#### Modbus <abbr title="User Datagram Protocol">UDP</abbr>

通过您的网络使用 UDP 而非 TCP 的 Modbus。它很少被使用。设置 `type: udp`。

#### 设备地址

设备的[单元 ID](/home-assistant/connectivity/modbus/#unit-id)，通过每个实体上的 `device_address` 设置。大多数设备使用 `1`。较旧的配置使用 `slave`，其作用相同。

#### 寄存器

设备中存储一个 16 位值的位置。需要更多空间的值（例如 32 位数字）会连续使用多个寄存器。

Modbus 定义了四种数据类型：线圈、离散输入、输入寄存器和保持寄存器。设备只使用它需要的类型。

#### 线圈

一个可以读写的单个位，例如用于打开或关闭继电器。在 YAML 中为 `coil`。

#### 离散输入

一个只能读取的单个位，例如触点的状态。在 YAML 中为 `discrete_input`。

#### 输入寄存器

一个只能读取的寄存器，例如测量值。在 YAML 中为 `input`。

#### 保持寄存器

一个可以读写的寄存器，例如设置值。在 YAML 中为 `holding`。

#### 寄存器地址

线圈、离散输入或寄存器在设备中的位置。Home Assistant 从 `0` 开始计算地址。

有些手册从 `1` 开始计数，或者在前面加上数据类型，例如第一个保持寄存器为 `40001`。在这种情况下，Home Assistant 中的地址为 `0`。

### 配置 Modbus 通信

配置与您的 Modbus 设备的 Modbus 通信。访问设备需要此通用设置。

Modbus 集成允许您使用多个连接，每个连接可以有多个实体。

Modbus 集成提供了多个参数，以帮助与“难以通信”的设备进行通信。这些参数与通信类型无关。

要启用此集成，请将其添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

{% configuration %}
delay:
  description: "连接后延迟发送消息的时间（秒）。
  一些 Modbus 设备在建立连接后通常需要 1-2 秒的延迟来准备通信。
  如果设备在连接后不响应消息，请尝试此参数。
  该延迟仅影响第一条消息。"
  required: false
  default: 0
  type: integer
message_wait_milliseconds:
  description: "请求之间等待的时间（毫秒）。"
  required: false
  default: 串行连接为 30，其他所有连接为 0。
  type: integer
name:
  description: "此集线器的名称。必须唯一。"
  required: true
  type: string
timeout:
  description: "等待响应的超时时间（秒）。"
  required: false
  default: 3
  type: integer
type:
  description: "连接类型。"
  required: true
  type: list
  keys:
    tcp:
      description: "Modbus TCP，用于具有 Modbus TCP 接口的设备，或用于您网络中的 Modbus 网关。"
    udp:
      description: "Modbus UDP，通过网络。很少使用。"
    rtuovertcp:
      description: "Modbus RTU over TCP，用于串行设备服务器，或透明模式的 Modbus 网关。"
    serial:
      description: "串行连接（Modbus RTU 或 Modbus ASCII），用于串行端口或 USB 转 RS-485 适配器。"

{% endconfiguration %}

### 配置 Modbus TCP 连接

需要 `type: tcp`。用于具有 Modbus TCP 接口的设备，以及转换为 Modbus TCP 的 Modbus 网关。

{% configuration %}
host:
  description: "您的 Modbus 设备的 IP 地址或名称，例如 `192.168.1.1`。"
  required: true
  type: string
port:
  description: "用于通信的网络端口。"
  required: true
  type: integer

{% endconfiguration %}

#### 示例：典型的 Modbus TCP 配置

```yaml
# Example YAML: typical Modbus TCP connection
modbus:
  - name: modbus_hub
    type: tcp
    host: IP_ADDRESS
    port: 502
```

#### 示例：完整的 Modbus TCP 配置

```yaml
# Example YAML: full Modbus TCP connection
modbus:
  - name: modbus_hub
    type: tcp
    host: IP_ADDRESS
    port: 502

    delay: 0
    message_wait_milliseconds: 30
    timeout: 5
```

### 配置 Modbus RTU over TCP 连接

需要 `type: rtuovertcp`。用于串行设备服务器，或透明模式的 Modbus 网关。两者都在您的网络与一个或多个串行连接之间原样传递 Modbus RTU。

{% configuration %}
host:
  description: "您的 Modbus 设备的 IP 地址或名称，例如 `192.168.1.1`。"
  required: true
  type: string
port:
  description: "用于通信的网络端口。"
  required: true
  type: integer

{% endconfiguration %}

#### 示例：典型的 Modbus RTU over TCP 配置

```yaml
# Example YAML: typical Modbus RTU over TCP connection
modbus:
  - name: modbus_hub
    type: rtuovertcp
    host: IP_ADDRESS
    port: 502
```

#### 示例：完整的 Modbus RTU over TCP 配置

```yaml
# Example YAML: full Modbus RTU over TCP connection
modbus:
  - name: modbus_hub
    type: rtuovertcp
    host: IP_ADDRESS
    port: 502

    delay: 0
    message_wait_milliseconds: 30
    timeout: 5
```

### 配置 Modbus UDP 连接

需要 `type: udp`。这很少使用，仅用于非常特殊的配置。

{% configuration %}
host:
  description: "您的 Modbus 设备的 IP 地址或名称，例如 `192.168.1.1`。"
  required: true
  type: string
port:
  description: "用于通信的网络端口。"
  required: true
  type: integer

{% endconfiguration %}

#### 示例：典型的 Modbus UDP 配置

```yaml
# Example YAML: typical Modbus UDP connection
modbus:
  - name: modbus_hub
    type: udp
    host: IP_ADDRESS
    port: 502
```

#### 示例：完整的 Modbus UDP 配置

```yaml
# Example YAML: full Modbus UDP connection
modbus:
  - name: modbus_hub
    type: udp
    host: IP_ADDRESS
    port: 502

    delay: 0
    message_wait_milliseconds: 30
    timeout: 5
```

### 配置串行连接

需要 `type: serial`。用于具有 RS-485 接口的设备。

设备通常通过 USB 转 RS-485 适配器连接，或通过串行端口上的 RS-232 转 RS-485 适配器连接。

{% configuration %}
baudrate:
  description: "串行连接的速度，速度越快性能越好。"
  required: true
  type: integer
bytesize:
  description: "每个字节的数据位数。"
  required: true
  type: list
  keys:
    "5":
      description: "5 位数据，很少使用。"
    "6":
      description: "6 位数据，很少使用。"
    "7":
      description: "7 位数据，用于非常老旧的设备。"
    "8":
      description: "8 位数据，标准。"
method:
  description: "设备在串行连接上使用的 Modbus 变体。"
  required: true
  type: list
  keys:
    rtu:
      description: "Modbus RTU：二进制数据，前面是单元 ID，后面是校验和。标准。"
    ascii:
      description: "Modbus ASCII：以文本字符形式的数据，前面是单元 ID，后面是校验和。只有少数设备使用它。"
parity:
  description: "数据字节的奇偶校验。"
  required: true
  type: list
  keys:
    E:
      description: "偶校验位。"
    O:
      description: "奇校验位。"
    N:
      description: "无校验位，标准。"
port:
  description: "您的 Modbus 设备连接到 Home Assistant 主机的串行端口或 USB 设备。"
  required: true
  type: string
stopbits:
  description: "数据字节的停止位。"
  required: true
  type: list
  keys:
    '1':
      description: "1 个停止位。"
    '2':
      description: "2 个停止位，标准。"

{% endconfiguration %}

#### 示例：典型的串行配置

```yaml
# Example YAML: typical serial connection
modbus:
  - name: modbus_hub
    type: serial
    port: /dev/ttyUSB0
    baudrate: 9600
    bytesize: 8
    method: rtu
    parity: E
    stopbits: 1
```

#### 示例：完整的串行配置

```yaml
# Example YAML: full serial connection
modbus:
  - name: modbus_hub
    type: serial
    port: /dev/ttyUSB0
    baudrate: 9600
    bytesize: 8
    method: rtu
    parity: E
    stopbits: 1

    delay: 0
    message_wait_milliseconds: 30
    timeout: 5
```


### 配置多个连接

多个连接可以自由混合不同的通信方式：

```yaml
# Example YAML: multiple Modbus TCP connections
modbus:
  - name: modbus_hub
    type: tcp
    host: IP_ADDRESS_1
    port: 2020

  - name: modbus_hub2
    type: tcp
    host: IP_ADDRESS_2
    port: 502
```


```yaml
# Example YAML: Modbus TCP connection and serial connection
modbus:
  - name: modbus_hub
    type: tcp
    host: IP_ADDRESS_1
    port: 2020

  - name: modbus_hub2
    type: serial
    port: /dev/ttyUSB0
    baudrate: 9600
    bytesize: 8
    method: rtu
    parity: E
    stopbits: 1
```

### 配置 Modbus 实体

Modbus 实体分组在每个 Modbus 集线器之下。

每个 Modbus 集线器必须至少有 1 个实体。否则，Home Assistant 不会加载该集线器，并在 {% my repairs title="**Settings** > **System** > **Repairs**" %} 中显示修复提示。

对于不能一起使用的参数，请参阅[参数使用矩阵](#parameters-usage-matrix)。

所有 Modbus 实体都具有以下参数：

{% configuration %}
address:
  description: "线圈或寄存器的地址（从 0 开始）。您也可以以十六进制输入，例如 `0x789A`。"
  required: true
  type: integer
name:
  description: "实体的名称，在该实体类型内必须唯一。"
  required: true
  type: string
scan_interval:
  description: "更新间隔（秒）。
  scan_interval = 0 表示不轮询。
  实体在启动后不久读取一次，然后按照 scan_interval 读取。
  当 Home Assistant 重启时，会恢复最后已知的值。"
  required: false
  type: integer
  default: 15
slave:
  description: "与 `device_address` 相同"
  required: false
  type: integer
  default: 1
device_address:
  description: "设备的单元 ID。用于在 RS-485 总线上寻址多个设备，或寻址 Modbus 网关后面的设备。在这些连接上，`0` 是广播地址。"
  required: false
  type: integer
  default: 1
unique_id:
  description: "唯一标识此实体的 ID。
  使用 `virtual_count` 时，附加的实体将获得此唯一 ID 并附加一个数字，例如 `my_unique_id_1`。
  如果两个实体具有相同的唯一 ID，Home Assistant 将抛出异常。"
  required: false
  type: string

{% endconfiguration %}

#### 示例：实体分组

```yaml
# Example YAML: entities grouping
modbus:
  - type: tcp
    host: IP_ADDRESS_1
    port: 2020
    name: "modbus_hub"
    binary_sensors:
      - name: binary_sensor1
        address: 100
    climates:
      - name: "Watlow F4T"
        address: 200
    covers:
      - name: Door1
        address: 300
    fans:
      - name: Fan1
        address: 400
    lights:
      - name: light1
        address: 500
    sensors:
      - name: sensor1
        address: 600
    switches:
      - name: Switch1
        address: 700
```

下面详细介绍不同类型的实体。

### 配置二进制传感器实体

Modbus 二进制传感器允许您从线圈收集数据，按照标准，线圈具有 ON/OFF 状态。

通常，一个寄存器包含 16 个线圈，根据使用的请求不同会产生不同的地址。

```yaml
Register 512: Coil 1 - 16
Register 513: Coil 17 - 32
```

`input_type: coils` 将使用从 1 到 32 的地址，而 `input_type: input` 将使用地址 512 和 513。
因此，许多设备（尤其是较旧的设备）不与寄存器地址空间共享线圈地址空间，
此时此 `input` 将从与 `coil` 不同的地址空间读取。这个问题存在于共享地址空间的设备中，
是配置实体时常见的问题原因。

对于不能一起使用的参数，请参阅[参数使用矩阵](#parameters-usage-matrix)。

{% configuration %}
binary_sensors:
  description: "为此连接配置的所有二进制传感器的列表。"
  required: false
  type: map
  keys:
    device_class:
      description: "用于 UI 的[类型/类别](/home-assistant/integrations/binary_sensor/#device-class)。"
      required: false
      type: string
    input_type:
      description: "请求类型：`discrete_input`、`coil`、`holding` 或 `input`"
      required: false
      default: coil
      type: string
    slave_count:
      description: "与 `virtual_count` 相同。"
      required: false
      type: integer
    virtual_count:
      description: "创建此二进制传感器以及此数量的附加二进制传感器。
      地址会自动递增。
      该参数简化了配置，并通过不使用 count+1 个请求而是单个请求来提供更好的性能。"
      required: false
      type: integer
    unique_id:
      description: "唯一标识实体的 ID。附加的二进制传感器将获得此唯一 ID 并附加一个数字，例如 `my_unique_id_1`。如果两个传感器具有相同的唯一 ID，Home Assistant 将抛出异常。"
      required: false
      type: string

{% endconfiguration %}

#### 示例：典型的二进制传感器配置

```yaml
# Example YAML: typical binary_sensor
modbus:
  - name: hub1
    type: tcp
    host: IP_ADDRESS
    port: 502
    binary_sensors:
      - name: my_relay
        address: 100
        slave: 1
```

#### 示例：完整的二进制传感器配置

```yaml
# Example YAML: binary_sensor with all options
modbus:
  - name: hub1
    type: tcp
    host: IP_ADDRESS
    port: 502
    binary_sensors:
      - name: my_relay
        address: 100
        device_class: door
        input_type: coil
        scan_interval: 15
        slave: 1
        slave_count: 0
        unique_id: my_relay
```

#### 示例：多个相同二进制传感器的配置

```yaml
# Example of 10 identical binary_sensor
modbus:
  - name: hub1
    type: tcp
    host: IP_ADDRESS
    port: 502
    binary_sensors:
      - name: my_relay
        address: 100
        slave: 1
        slave_count: 10
        unique_id: my_relay
```

此配置将每 15 秒轮询线圈地址 100 到 110，并更新二进制传感器：`my_relay`
以及 `my_relay_1` 到 `my_relay_10`。

附加的二进制传感器将获得与第一个相同的配置，例如 `device_class`。

### 配置 climate 实体
Modbus 恒温器（climate）平台允许您监控恒温器或加热器，并设置目标温度、HVAC 动作、HVAC 模式、摆风模式和风扇状态。

对于不能一起使用的参数，请参阅[参数使用矩阵](#parameters-usage-matrix)。

{% configuration %}
climates:
  description: "此 Modbus 集线器中所有恒温器（climate）实体的列表。"
  required: false
  type: map
  keys:
    temperature_unit:
      description: "温度单位：C 或 F。"
      required: false
      default: C
      type: list
      keys:
        C:
          description: "摄氏度"
        F:
          description: "华氏度"
    precision:
      description: "温度的有效小数位数。"
      required: false
      type: integer
      default: 0
    temp_step:
      description: "目标温度的步长。"
      required: false
      type: float
      default: 0.5
    max_temp:
      description: "目标温度的最大设定值。"
      required: false
      type: integer
      default: 35
    min_temp:
      description: "目标温度的最小设定值。"
      required: false
      type: integer
      default: 5
    count:
      description: "读取当前温度所需的寄存器数量。
      **仅对 `data_type: custom` 和 `data_type: string` 有效**，其他数据类型的 count 会自动计算。"
      required: false
      type: integer
    data_type:
      description: "读取当前温度寄存器时响应的表示形式。"
      required: false
      default: int16
      type: list
      keys:
        custom:
          description: "用户自定义格式，必须配置 `structure:` 和 `count:`。"
        float16:
          description: "16 位有符号浮点数（1 个寄存器保存 1 个值）。"
        float32:
          description: "32 位有符号浮点数（2 个寄存器保存 1 个值）。"
        float64:
          description: "64 位有符号浮点数（4 个寄存器保存 1 个值）。"
        int:
          description: "**已弃用** 会被静默转换为 `int16`"
        int16:
          description: "16 位有符号整数（1 个寄存器保存 1 个值）。"
        int32:
          description: "32 位有符号整数（2 个寄存器保存 1 个值）。"
        int64:
          description: "64 位有符号整数（4 个寄存器保存 1 个值）。"
        string:
          description: "8 位字符集合，必须配置 `count:`。"
        uint:
          description: "**已弃用** 会被静默转换为 `uint16`"
        uint16:
          description: "16 位无符号整数（1 个寄存器保存 1 个值）。"
        uint32:
          description: "32 位无符号整数（2 个寄存器保存 1 个值）。"
        uint64:
          description: "64 位无符号整数（4 个寄存器保存 1 个值）。"
    input_type:
      description: "当前温度的 Modbus 寄存器类型。"
      required: false
      default: holding
      type: list
      keys:
        holding:
          description: "保持寄存器（holding register）。"
        input:
          description: "输入寄存器（input register）。"
    scale:
      description: "设置目标温度和当前温度的比例因子（`output` = `scale` * `value` + offset）。不能与 `current_temp_scale` 或 `target_temp_scale` 一起使用。"
      required: false
      type: float
      default: 1
    offset:
      description: "目标温度和当前温度的最终偏移量（`output` = `scale` * `value` + `offset`）。不能与 current_temp_offset 或 target_temp_offset` 一起使用。"
      required: false
      type: float
      default: 0
    current_temp_scale:
      description: "当前温度的比例因子（output = `current_temp_scale` * `value` + `current_temp_offset`）。不能与 `scale` 一起使用"
      required: false
      type: float
      default: 1.0
    current_temp_offset:
      description: "当前温度的偏移量（output` = current_temp_scale` * `value` + `current_temp_offset`）。不能与 *offset* 一起使用。"
      required: false
      type: float
      default: 0.0
    target_temp_scale:
      description: "目标温度的比例因子（`output` = `target_temp_scale` * `value` + `target_temp_offset`）。不能与 scale` 一起使用。"
      required: false
      type: float
      default: 1.0
    target_temp_offset:
      description: "目标温度的偏移量（`output` = `target_temp_scale` * `value` + `target_temp_offset`）。不能与 offset` 一起使用。"
      required: false
      type: float
      default: 0.0
    target_temp_register:
      description: "目标温度（设定值）的寄存器地址。使用列表时，可以为每个可用的 HVAC 模式定义一个寄存器。该列表必须具有固定大小 7 个寄存器，对应 7 种可用的 HVAC 模式，顺序如下：寄存器 **1：HVAC AUTO 模式**；寄存器 **2：HVAC Cool 模式**；寄存器 **3：HVAC Dry 模式**；寄存器 **4：HVAC Fan only 模式**；寄存器 **5：HVAC Heat 模式**；寄存器 **6：HVAC Heat Cool 模式**；寄存器 **7：HVAC OFF 模式**。对于设备没有对应寄存器的模式，可以设置重复的值。"
      required: true
      type: [integer, list]
    target_temp_write_registers:
      description: "如果为 `true`，则对目标温度（`target_temp_register`）使用 `write_registers`，否则使用 `write_register`。"
      required: false
      type: boolean
      default: false
    structure:
      description: "如果指定了 `data_type: custom`，则需要一个双引号括起的 Python struct，
      用于格式化字符串以解包值。详情请参阅 Python 文档。
      示例：`>i`。"
      required: false
      type: string
      default: ">f"
    swap:
      description: "交换字节/字的顺序，设置目标温度时**对 `custom` 和 `datatype: string` 无效**"
      required: false
      default: none
      type: list
      keys:
        byte:
          description: "交换字节 AB -> BA。"
        word:
          description: "交换字 ABCD -> CDAB，**对数据类型 `int16`、`uint16` 无效**"
        word_byte:
          description: "交换字 ABCD -> DCBA，**对数据类型 `int16`、`uint16` 无效**"
    hvac_action_register:
      description: "HVAC 动作寄存器的配置"
      required: false
      type: map
      keys:
        address:
          description: "HVAC 动作寄存器的地址。"
          required: true
          type: integer
        input_type:
          description: "寄存器类型，`holding` 或 `input`"
          required: false
          default: holding
          type: string
        values:
          description: "寄存器值与 HVAC 动作之间的映射"
          required: true
          type: map
          keys:
            action_off:
              description: "对应 HVAC Off 动作的值。"
              required: false
              type: [integer, list]
            action_cooling:
              description: "对应 HVAC Cooling 动作的值。"
              required: false
              type: [integer, list]
            action_defrosting:
              description: "对应 HVAC Defrosting 动作的值。"
              required: false
              type: [integer, list]
            action_drying:
              description: "对应 HVAC Drying 动作的值。"
              required: false
              type: [integer, list]
            action_fan:
              description: "对应 HVAC Fan 动作的值。"
              required: false
              type: [integer, list]
            action_heating:
              description: "对应 HVAC Heating 动作的值。"
              required: false
              type: [integer, list]
            action_idle:
              description: "对应 HVAC Idle 动作的值。"
              required: false
              type: [integer, list]
            action_preheating:
              description: "对应 HVAC Preheating 动作的值。"
              required: false
              type: [integer, list]
    hvac_mode_register:
      description: "HVAC 模式寄存器的配置"
      required: false
      type: map
      keys:
        address:
          description: "HVAC 模式寄存器的地址。"
          required: true
          type: integer
        write_registers:
          description: "设置 HVAC 模式的请求类型，为 true 时使用 `write_registers`，否则使用 `write_register`。
            如果为某个特定模式指定了多个值，则只有第一个值用于写入寄存器。"
          required: false
          type: boolean
          default: false
        values:
          description: "寄存器值与 HVAC 模式之间的映射"
          required: true
          type: map
          keys:
            state_off:
              description: "对应 HVAC Off 模式的值。
                如果开/关状态由不同的地址和/或寄存器处理，则应在配置中省略 `state_off` 状态"
              required: false
              type: [integer, list]
            state_heat:
              description: "对应 HVAC Heat 模式的值。"
              required: false
              type: [integer, list]
            state_cool:
              description: "对应 HVAC Cool 模式的值。"
              required: false
              type: [integer, list]
            state_auto:
              description: "对应 HVAC Auto 模式的值。"
              required: false
              type: [integer, list]
            state_dry:
              description: "对应 HVAC Dry 模式的值。"
              required: false
              type: [integer, list]
            state_fan_only:
              description: "对应 HVAC Fan only 模式的值。"
              required: false
              type: [integer, list]
            state_heat_cool:
              description: "对应 HVAC Heat/Cool 模式的值。"
              required: false
              type: [integer, list]
    fan_mode_register:
      description: "风扇模式寄存器的配置"
      required: false
      type: map
      keys:
        address:
          description: "风扇模式寄存器的地址。（整数调用 write_register，包含 1 个整数的列表调用 write_registers）"
          required: true
          type: [integer, list]
        values:
          description: "寄存器值与风扇模式之间的映射
            这通常用于控制以下之一：风速、风向或开/关状态。"
          required: true
          type: map
          keys:
            state_fan_on:
              description: "对应风扇 On 模式的值。"
              required: false
              type: integer
            state_fan_off:
              description: "对应风扇 Off 模式的值。"
              required: false
              type: integer
            state_fan_low:
              description: "对应风扇 Low 模式的值。"
              required: false
              type: integer
            state_fan_medium:
              description: "对应风扇 Medium 模式的值。"
              required: false
              type: integer
            state_fan_high:
              description: "对应风扇 High 模式的值。"
              required: false
              type: integer
            state_fan_auto:
              description: "对应风扇 Auto 模式的值。"
              required: false
              type: integer
            state_fan_top:
              description: "对应风扇 Top 模式的值。"
              required: false
              type: integer
            state_fan_middle:
              description: "对应风扇 Middle 模式的值。"
              required: false
              type: integer
            state_fan_focus:
              description: "对应风扇 Focus 模式的值。"
              required: false
              type: integer
            state_fan_diffuse:
              description: "对应风扇 Diffuse 模式的值。"
              required: false
              type: integer
    hvac_onoff_coil:
      description: "开/关状态的地址。
        仅当您的开/关状态不作为 HVAC 模式处理时才使用此设置。
        当从此线圈读取到零时，HVAC 状态设置为 Off，否则由 `hvac_mode_register`
        决定 HVAC 的状态。如果未定义此类线圈，则默认为 Auto。
        当 HVAC 模式设置为 Off 时，会向线圈写入值 0，否则写入
        值 1。
        **不能与 `hvac_onoff_register` 一起使用。**"
      required: false
      type: integer
    hvac_onoff_register:
      description: "开/关状态的地址。
        当从此寄存器读取到 `hvac_off_value` 定义的值时，HVAC
        状态设置为 Off。否则，由 `hvac_mode_register` 决定 HVAC 的
        状态。如果未定义此类寄存器，则默认为 Auto。
        当 HVAC 模式设置为 Off 时，会向寄存器写入 `hvac_off_value` 定义的值，否则写入 `hvac_on_value` 定义的值。
        **不能与 `hvac_onoff_coil` 一起使用。**"
      required: false
      type: integer
    hvac_on_value:
      description: "写入 `hvac_onoff_register` 以打开 HVAC 系统的值。
        如果未指定，默认值为 1。"
      required: false
      type: integer
    hvac_off_value:
      description: "写入 `hvac_onoff_register` 以关闭 HVAC 系统的值。
        如果未指定，默认值为 0。"
      required: false
      type: integer
    swing_mode_register:
      description: "摆风模式寄存器的配置"
      required: false
      type: map
      keys:
        address:
          description: "摆风模式寄存器的地址。（整数调用 write_register，包含 1 个整数的列表调用 write_registers）。- 通过保持寄存器读取"
          required: true
          type: [integer, list]
        values:
          description: "寄存器值与摆风模式之间的映射"
          required: true
          type: map
          keys:
            swing_mode_state_on:
              description: "对应摆风模式开启的值。"
              required: false
              type: integer
            swing_mode_state_off:
              description: "对应摆风模式关闭的值。"
              required: false
              type: integer
            swing_mode_state_horizontal:
              description: "对应摆风模式水平的值。"
              required: false
              type: integer
            swing_mode_state_vertical:
              description: "对应摆风模式垂直的值。"
              required: false
              type: integer
            swing_mode_state_both:
              description: "对应摆风模式水平和垂直的值。"
              required: false
              type: integer
    hvac_onoff_register:
      description: "开/关状态的地址。
        仅当您的开/关状态不作为 HVAC 模式处理时才使用此设置。
        当从此寄存器读取到零时，HVAC 状态设置为 Off，否则由 `hvac_mode_register`
        决定 HVAC 的状态。如果未定义此类寄存器，则默认为 Auto。
        当 HVAC 模式设置为 Off 时，会向寄存器写入值 0，否则写入
        值 1。"
      required: false
      type: integer
    write_registers:
      description: "如果为 `true`，则使用 `write_registers` 控制开/关状态（`hvac_onoff_register`），否则使用 `write_register`。
      请注意，目前尚无法通过线圈控制开/关状态。"
      required: false
      type: boolean
      default: false

{% endconfiguration %}

#### 示例：恒温器（climate）配置

```yaml
# Example configuration.yaml entry
modbus:
  - name: hub1
    type: tcp
    host: IP_ADDRESS
    port: 502
    climates:
      - name: "Watlow F4T"
        address: 0x6BC2
        input_type: holding
        count: 1
        data_type: custom
        max_temp: 35
        min_temp: 15
        offset: 0
        precision: 1
        scale: 0.1
        structure: ">f"
        target_temp_register: 2782
        target_temp_write_registers: true
        temp_step: 1
        temperature_unit: C
```

### 配置卷帘（cover）实体
`modbus` 卷帘（cover）平台允许您控制卷帘（如百叶窗、卷帘门或车库门）。

目前，cover 平台支持卷帘的打开和关闭。您可以通过线圈（coil）或保持寄存器（holding register）来控制卷帘。

使用 `input_type: coil` 的卷帘无法确定中间状态，例如正在打开和正在关闭。线圈只存储两种状态：`0` 表示卷帘已关闭，`1` 表示已打开。为了能够检测中间状态，有一个可选的 `status_register` 属性。它使您可以将命令（例如打开卷帘）写入线圈，并通过寄存器读回当前卷帘状态。此外，您还可以为 `state_open`、`state_opening`、`state_closed` 和 `state_closing` 属性指定值。这些值将与从 `status_register` 读取的值进行匹配。

如果您的卷帘使用 `input_type: holding`（默认值）发送命令，它也可以读取中间状态。要调整哪个值代表哪种状态，您可以微调可选的状态属性，例如 `state_open`。这些可选的状态值也用于指定写入寄存器的值。如果您指定了可选的 status_register 属性，卷帘状态将从 status_register 读取，而不是从用于发送命令的寄存器读取。

对于不能一起使用的参数，请参阅[参数使用矩阵](#parameters-usage-matrix)。

{% configuration %}
covers:
  description: "为此连接配置的所有卷帘实体（entity）的列表。"
  required: true
  type: map
  keys:
    device_class:
      description: "卷帘的[类型/类别](/home-assistant/integrations/cover/#device-class)，用于设置前端的图标。"
      required: false
      type: device_class
      default: None
    input_type:
      description: "卷帘寄存器类型。"
      default: holding
      required: false
      type: list
      keys:
        holding:
          description: "保持寄存器。"
        input:
          description: "输入寄存器。"
    state_open:
      description: "`status_register` 或 `register` 中表示卷帘已打开的值。
        如果您的配置使用 `register` 属性，此值将被写入保持寄存器以打开卷帘。"
      required: false
      default: 1
      type: integer
    state_closed:
      description: "`status_register` 或 `register` 中表示卷帘已关闭的值。
        如果您的配置使用 `register` 属性，此值将被写入保持寄存器以关闭卷帘。"
      required: false
      default: 0
      type: integer
    state_opening:
      description: "`status_register` 或 `register` 中表示卷帘正在打开的值。
        请注意，您连接的 Modbus 卷帘也应支持此状态。
        如果它不报告该状态，则不会检测到此状态。"
      required: false
      default: 2
      type: integer
    state_closing:
      description: "`status_register` 或 `register` 中表示卷帘正在关闭的值。
        请注意，您连接的 Modbus 卷帘也应支持此状态。
        如果它不报告该状态，则不会检测到此状态。"
      required: false
      default: 3
      type: integer
    status_register:
      description: "寄存器地址，所有卷帘状态都将从该寄存器读取。
        如果您指定了 `register` 属性而没有指定 `status_register` 属性，
        则您的主寄存器也将用作状态寄存器。"
      required: false
      type: integer
    status_register_type:
      description: 卷帘状态寄存器类型（holding、input），默认为 holding。
      required: false
      type: list
      keys:
        holding:
          description: "保持寄存器。"
        input:
          description: "输入寄存器。"
{% endconfiguration %}

#### 示例：Modbus 卷帘

```yaml
# Example configuration.yaml entry
modbus:
  - name: hub1
    type: tcp
    host: IP_ADDRESS
    port: 502
    covers:
      - name: Door1
        device_class: door
        input_type: coil
        address: 117
        state_open: 1
        state_opening: 2
        state_closed: 0
        state_closing: 3
        status_register: 119
        status_register_type: holding
      - name: "Door2"
        address: 118
```


#### 示例：由线圈控制的 Modbus 卷帘

此示例展示了使用线圈控制的 Modbus 卷帘的配置。不支持正在打开/正在关闭等中间状态。卷帘状态每 10 秒从 Modbus 轮询一次。

```yaml
modbus:
  - name: hub1
    type: tcp
    host: IP_ADDRESS
    port: 502
    covers:
      - name: Door1
        slave: 1
        coil: 1
        device_class: door
        scan_interval: 10
      - name: Door2
        slave: 2
        coil: 2
        device_class: door
        scan_interval: 10
```

#### 示例：由线圈控制的 Modbus 卷帘，其状态从寄存器读取

此示例展示了使用线圈控制的 Modbus 卷帘的配置。实际卷帘状态从 `status_register` 读取。我们还指定了与打开/正在打开/已关闭/正在关闭状态相匹配的寄存器值。卷帘状态每 10 秒从 Modbus 轮询一次。

```yaml
modbus:
  - name: hub1
    type: tcp
    host: IP_ADDRESS
    port: 502
    covers:
      - name: Door1
        slave: 1
        device_class: door
        scan_interval: 10
        coil: 1
        status_register: 1
        status_register_type: input
        state_opening: 1
        state_open: 2
        state_closing: 3
        state_closed: 4
```

#### 示例：由保持寄存器控制的 Modbus 卷帘

此示例展示了使用保持寄存器控制的 Modbus 卷帘的配置，我们也从该寄存器读取当前卷帘状态。我们还指定了与打开/正在打开/已关闭/正在关闭状态相匹配的寄存器值。卷帘状态每 10 秒从 Modbus 轮询一次。

```yaml
modbus:
  - name: hub1
    type: tcp
    host: IP_ADDRESS
    port: 502
    covers:
      - name: Door1
        slave: 1
        device_class: door
        scan_interval: 10
        register: 1
        state_opening: 1
        state_open: 2
        state_closing: 3
        state_closed: 4
```

#### 示例：由保持寄存器控制的 Modbus 卷帘，其状态从状态寄存器读取

此示例展示了使用保持寄存器控制的 Modbus 卷帘的配置。但是，卷帘状态从 `status_register` 读取。在这种情况下，我们只为 `state_open` 和 `state_closed` 指定了值，其余使用默认值。卷帘状态每 10 秒从 Modbus 轮询一次。

```yaml
modbus:
  - name: hub1
    type: tcp
    host: IP_ADDRESS
    port: 502

    covers:
      - name: Door1
        slave: 1
        device_class: door
        scan_interval: 10
        register: 1
        status_register: 2
        register_type: holding
        state_open: 1
        state_closed: 0
```

### 配置风扇实体

`modbus` 风扇平台允许您控制 [Modbus](http://www.modbus.org/) 线圈或寄存器。

对于不能一起使用的参数，请参阅[参数使用矩阵](#parameters-usage-matrix)。

{% configuration %}
fans:
  description: "此 Modbus 集线器中所有风扇实体的列表。"
  required: true
  type: map
  keys:
    command_on:
      description: "打开风扇时要写入的值。"
      required: false
      default: 0x01
      type: integer
    command_off:
      description: "关闭风扇时要写入的值。"
      required: false
      default: 0x00
      type: integer
    write_type:
      description: 写入请求的类型。
      required: false
      default: holding
      type: list
      keys:
        holding:
          description: "写单个寄存器（功能码 06）。"
        holdings:
          description: "写多个寄存器（功能码 16）。"
        coil:
          description: "写单个线圈（功能码 05）。"
        coils:
          description: "写多个线圈（功能码 15）。"
    verify:
      description: "从 Modbus 设备读取以验证风扇。
        如果不带属性使用，则使用切换寄存器的配置。
        如果省略，则不进行验证，但每次切换时都会设置风扇的状态。"
      required: false
      type: map
      keys:
        address:
          description: "要读取的地址。"
          required: false
          default: write address
          type: integer
        delay:
          description: "写入和验证之间的延迟。"
          required: false
          default: 0
          type: integer
        input_type:
          description: 地址类型。
          required: false
          default: same as `write_type`
          type: list
          keys:
            coil:
              description: "线圈：一个可读可写的单个位。"
            discrete_input:
              description: "离散输入：一个只能读取的单个位。"
            holding:
              description: "保持寄存器。"
            input:
              description: "输入寄存器。"
        state_on:
          description: "风扇打开时的值。"
          required: false
          default: same as `command_on`
          type: integer
        state_off:
          description: "风扇关闭时的值。"
          required: false
          default: same as `command_off`
          type: integer
{% endconfiguration %}

#### 示例：风扇配置

```yaml
# Example configuration.yaml entry
modbus:
  - type: tcp
    host: IP_ADDRESS
    port: 502
    fans:
      - name: "Fan1"
        address: 13
        write_type: coil
      - name: "Fan2"
        slave: 2
        address: 14
        write_type: coil
        verify:
      - name: "Register1"
        address: 11
        command_on: 1
        command_off: 0
        verify:
            input_type: holding
            address: 127
            state_on: 25
            state_off: 1
```

### 配置灯实体

`modbus` 灯平台允许您控制 [Modbus](http://www.modbus.org/) 线圈或寄存器。

对于不能一起使用的参数，请参阅[参数使用矩阵](#parameters-usage-matrix)。

{% configuration %}
lights:
  description: "此 Modbus 集线器中所有灯实体的列表。"
  required: true
  type: map
  keys:
    command_on:
      description: "打开灯时要写入的值。"
      required: false
      default: 0x01
      type: integer
    command_off:
      description: "关闭灯时要写入的值。"
      required: false
      default: 0x00
      type: integer
    brightness_address: 
      description: "读取/写入颜色亮度的地址。"
      required: false
      default: None
      type: integer
    color_temp_address:
      description: "读取/写入色温的地址。"
      required: false
      default: None
      type: integer
    min_temp:
      description: "以开尔文为单位的最低色温级别。"
      required: false
      default: 2000
      type: integer
    max_temp:
      description: "以开尔文为单位的最高色温级别。"
      required: false
      default: 7000
      type: integer
    write_type:
      description: "写入请求的类型。"
      required: false
      default: holding
      type: list
      keys:
        holding:
          description: "写单个寄存器（功能码 06）。"
        holdings:
          description: "写多个寄存器（功能码 16）。"
        coil:
          description: "写单个线圈（功能码 05）。"
        coils:
          description: "写多个线圈（功能码 15）。"
    verify:
      description: "从 Modbus 设备读取以验证灯。
        如果不带属性使用，则使用切换寄存器的配置。
        如果省略，则不进行验证，但每次切换时都会设置灯的状态。"
      required: false
      type: map
      keys:
        address:
          description: "要读取的地址。"
          required: false
          default: "Same as `address`"
          type: integer
        delay:
          description: 写入和验证之间的延迟。
          required: false
          default: 0
          type: integer
        input_type:
          description: 地址类型。
          required: false
          default: "Same as `write_type`"
          type: list
          keys:
            coil:
              description: "线圈：一个可读可写的单个位。"
            discrete_input:
              description: "离散输入：一个只能读取的单个位。"
            holding:
              description: "保持寄存器。"
            input:
              description: "输入寄存器。"
        state_on:
          description: "灯打开时的值。"
          required: false
          default: "Same as `command_on`"
          type: integer
        state_off:
          description: "灯关闭时的值。"
          required: false
          default: "Same as `command_off`"
          type: integer

{% endconfiguration %}

#### 示例：灯配置

```yaml
# Example configuration.yaml entry
modbus:
  - type: tcp
    host: IP_ADDRESS
    port: 502
    lights:
      - name: "light1"
        address: 13
        write_type: coil
      - name: "light2"
        slave: 2
        address: 14
        write_type: coil
        brightness_address: 1006
        verify:
      - name: "light3"
        slave: 2
        address: 14
        write_type: coil
        brightness_address: 1006
        color_temp_address: 2006
      - name: "light4"
        slave: 2
        address: 14
        write_type: coil
        brightness_address: 1006
        color_temp_address: 2006
        min_temp: 2500
        max_temp: 5500
        verify:
      - name: "Register1"
        address: 11
        command_on: 1
        command_off: 0
        verify:
            input_type: holding
            address: 127
            state_on: 25
            state_off: 1
```

### 配置传感器实体

`modbus` 传感器允许您从 [Modbus](http://www.modbus.org/) 寄存器收集数据。

对于不能一起使用的参数，请参阅[参数使用矩阵](#parameters-usage-matrix)。

{% configuration %}
sensors:
  description: "此 Modbus 集线器中所有传感器的列表。"
  required: true
  type: map
  keys:
    count:
      description: "要读取的寄存器数量。
      **仅对 `data_type: custom` 和 `data_type: string` 有效**，其他数据类型的数量会自动计算。"
      required: false
      type: integer
    data_type:
      description: "响应的表示形式。"
      required: false
      default: int16
      type: list
      keys:
        custom:
          description: "用户定义的格式，必须配置 `structure:` 和 `count:`。"
        float16:
          description: "16 位有符号浮点数（1 个寄存器保存 1 个值）。"
        float32:
          description: "32 位有符号浮点数（2 个寄存器保存 1 个值）。"
        float64:
          description: "64 位有符号浮点数（4 个寄存器保存 1 个值）。"
        int:
          description: "**已弃用** 会被静默转换为 `int16`"
        int16:
          description: "16 位有符号整数（1 个寄存器保存 1 个值）。"
        int32:
          description: "32 位有符号整数（2 个寄存器保存 1 个值）。"
        int64:
          description: "64 位有符号整数（4 个寄存器保存 1 个值）。"
        string:
          description: "8 位字符集合，必须配置 `count:`。"
        uint:
          description: "**已弃用** 会被静默转换为 `uint16`"
        uint16:
          description: "16 位无符号整数（1 个寄存器保存 1 个值）。"
        uint32:
          description: "32 位无符号整数（2 个寄存器保存 1 个值）。"
        uint64:
          description: "64 位无符号整数（4 个寄存器保存 1 个值）。"
    device_class:
      description: "传感器的[类型/类别](/home-assistant/integrations/sensor/#device-class)，用于设置前端的图标。"
      required: false
      type: device_class
      default: None
    input_type:
      description: "传感器的 Modbus 寄存器类型。"
      required: false
      default: holding
      type: list
      keys:
        holding:
          description: "保持寄存器。"
        input:
          description: "输入寄存器。"
    min_value:
      description: "传感器允许的最小值。如果值 < min_value --> min_value。可以是浮点数或整数"
      required: false
      type: float
    max_value:
      description: "传感器允许的最大值。如果值 > max_value --> max_value。可以是浮点数或整数"
      required: false
      type: float
    nan_value:
      description: 如果 Modbus 传感器定义了 NaN 值，则可以将此值设置为以 `0x` 开头、包含一个或多个字节的十六进制字符串（例如 `0xFFFF` 或 `0x80000000`），或直接以整数形式提供。如果触发，传感器将变为 `unknown`。`nan_value` 从十六进制到整数的转换不使用 `data_type`、`structure` 或 `swap` 选项。
      required: false
      type: [string, integer]
    zero_suppress:
      description: 抑制接近零的值。如果 -zero_suppress <= 值 <= +zero_suppress --> 0。可以是浮点数或整数
      required: false
      type: float
    offset:
      description: "最终偏移量（输出 = scale * 值 + offset）。"
      required: false
      type: float
      default: 0
    precision:
      description: "有效小数位数。"
      required: false
      type: integer
      default: 0
    scale:
      description: "缩放因子（输出 = scale * 值 + offset）。"
      required: false
      type: float
      default: 1
    slave_count:
      description: "与 `virtual_count` 相同。"
      required: false
      type: integer
    virtual_count:
      description: "创建此传感器以及此数量的额外传感器。所有它们的寄存器通过单个请求读取。"
      required: false
      type: integer
    state_class:
      description: "传感器的 [state_class](/home-assistant/integrations/sensor/#state-class)。"
      required: false
      type: string
    structure:
      description: "如果指定了 `data_type: custom`，则需要一个双引号括起来的 Python struct，
      用于格式化字符串以解包值。详情请参阅 Python 文档。
      示例：`>i`。"
      required: false
      type: string
      default: ">f"
    swap:
      description: "交换字节/字的顺序，**对 `custom` 和 `datatype: string` 无效**"
      required: false
      default: none
      type: list
      keys:
        byte:
          description: "交换字节 AB -> BA。"
        word:
          description: "交换字 ABCD -> CDAB，**对数据类型 `int16`、`uint16` 无效**"
        word_byte:
          description: "交换字 ABCD -> DCBA，**对数据类型 `int16`、`uint16` 无效**"
    unit_of_measurement:
      description: "附加到值的单位。设置 `device_class` 时，单位必须是[该设备类别所列单位](/home-assistant/integrations/sensor/#list-of-available-device-classes)之一。"
      required: false
      type: string
    unique_id:
      description: 唯一标识实体的 ID。如果两个传感器具有相同的唯一 ID，Home Assistant 将引发异常。
      required: false
      type: string
{% endconfiguration %}

{% note %}
如果您将 scale 或 offset 指定为浮点值，将使用双精度浮点运算来计算最终值。对于大于 2^53 的值，这可能会导致精度损失。
{% endnote %}

#### 示例：传感器配置

```yaml
# Example configuration.yaml entry
modbus:
  - name: hub1
    type: tcp
    host: IP_ADDRESS
    port: 502
    sensors:
      - name: Sensor1
        unit_of_measurement: °C
        slave: 1
        address: 100
      - name: Sensor2
        unit_of_measurement: mg
        address: 110
        count: 2
      - name: Sensor3
        unit_of_measurement: °C
        slave: 1
        address: 120
        input_type: input
        data_type: float
        scale: 0.01
        offset: -273.16
        precision: 2
```


#### 示例：传感器完整配置

使用默认扫描间隔的温度传感器示例：

```yaml
modbus:
  - name: hub1
    type: tcp
    host: IP_ADDRESS
    port: 502
    sensors:
      - name: Room_1
        slave: 10
        address: 0x9A
        input_type: holding
        unit_of_measurement: °C
        state_class: measurement
        count: 1
        scale: 0.1
        offset: 0
        precision: 1
        data_type: integer
```

### 配置开关实体
`modbus` 开关平台允许您控制 [Modbus](http://www.modbus.org/) 线圈（coil）或寄存器。

对于不能一起使用的参数，请参阅[参数使用矩阵](#parameters-usage-matrix)。

{% configuration %}
switches:
  description: "此 Modbus 集线器中所有开关的列表。"
  required: true
  type: map
  keys:
    command_on:
      description: "打开开关时写入的值。"
      required: false
      default: 0x01
      type: integer
    command_off:
      description: "关闭开关时写入的值。"
      required: false
      default: 0x00
      type: integer
    write_type:
      description: 写入请求的类型。
      required: false
      default: holding
      type: list
      keys:
        holding:
          description: "写单个寄存器（功能码 06）。"
        holdings:
          description: "写多个寄存器（功能码 16）。"
        coil:
          description: "写单个线圈（功能码 05）。"
        coils:
          description: "写多个线圈（功能码 15）。"
    verify:
      description: "从 Modbus 设备读取以验证开关。
        如果不使用属性，则使用切换寄存器配置。
        如果省略，则不进行验证，但每次切换时都会设置开关的状态。"
      required: false
      type: map
      keys:
        address:
          description: "要读取的地址。"
          required: false
          default: "与 `write address` 相同"
          type: integer
        delay:
          description: "写入和验证之间的延迟。"
          required: false
          default: 0
          type: integer
        input_type:
          description: 地址的类型。
          required: false
          default: 与 `write_type` 相同
          type: list
          keys:
            coil:
              description: "线圈：一个可读可写的单个位。"
            discrete_input:
              description: "离散输入：一个只能读取的单个位。"
            holding:
              description: "保持寄存器。"
            input:
              description: "输入寄存器。"
        state_on:
          description: "开关打开时的值。该值必须是一个 `integer` 或整数列表。"
          required: false
          default: "与 `command_on` 相同"
          type: [integer, list]
        state_off:
          description: "开关关闭时的值。该值必须是一个 `integer` 或整数列表。"
          required: false
          default: "与 `command_off` 相同"
          type: [integer, list]

{% endconfiguration %}

#### 示例：开关配置

```yaml
# Example configuration.yaml entry
modbus:
  - type: tcp
    host: IP_ADDRESS
    port: 502
    switches:
      - name: Switch1
        address: 13
        write_type: coil
      - name: Switch2
        slave: 2
        address: 14
        write_type: coil
        verify:
      - name: Register1
        address: 11
        command_on: 1
        command_off: 0
        verify:
            input_type: holding
            address: 127
            state_on: 25
            state_off: 1
```


#### 示例：开关完整配置

```yaml
# Example configuration.yaml entry
modbus:
  - type: tcp
    host: IP_ADDRESS
    port: 502
    switches:
      - name: Switch1
        address: 13
        write_type: coil
      - name: Switch2
        slave: 2
        address: 14
        write_type: coil
        verify:
      - name: Register1
        address: 11
        command_on: 1
        command_off: 0
        verify:
            input_type: holding
            address: 127
            state_on: 25
            state_off: 1
```

### 参数使用矩阵

某些参数会与其他参数互斥，下表显示了哪些参数可以组合使用：

| 数据类型：      | custom | string | *16 | *32 | *64 |
| --------------- | ------ | ------ | --- | --- | --- |
| count           | 是     | 是     | 否  | 否  | 否  |
| structure       | 是     | 否     | 否  | 否  | 否  |
| slave_count     | 否     | 否     | 是  | 是  | 是  |
| virtual_count   | 否     | 否     | 是  | 是  | 是  |
| swap: byte      | 否     | 否     | 是  | 是  | 是  |
| swap: word      | 否     | 否     | 否  | 是  | 是  |
| swap: word_byte | 否     | 否     | 否  | 是  | 是  |


{% include integrations/actions.md %}

## 提交问题

当您提交问题时，请附上您当前的配置或其简化版本，至少包含：

- Modbus 配置行
- 实体行，例如传感器的配置

为了帮助开发者找到问题，请附上调试日志：

1. 将以下几行添加到您的 {% term "`configuration.yaml`" %} 文件中：

   ```yaml
   logger:
     default: warning
     logs:
       homeassistant.components.modbus: debug
       pymodbus: debug
   ```

2. 重启 Home Assistant。
3. 复现该问题。
4. 将日志添加到问题中。

## 在 Modbus 之上构建

唯一推荐的方式是继承所需的实体。
