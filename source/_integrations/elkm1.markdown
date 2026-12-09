---
description: 设置 Elk-M1 控制器以实现家庭安防和自动化的说明。
ha_release: 0.81
ha_domain: elkm1
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Elk-M1 Control** {% term integration %} 可让你将 Elk-M1 Gold 和 EZ8 报警面板连接到 Home Assistant。这些先进的家居安防和自动化控制器提供强大的警报控制面板功能，以及广泛的自动化功能，帮助你管理和保护你的家。

Elk-M1 控制器由 [Elk Products](https://www.elkproducts.com) 制造。

{% include integrations/config_flow.md %}

## 支持的功能

Home Assistant 目前支持以下设备类型：

- **警报控制面板** - Elk-M1 区域（也称为分区）表示为 `alarm_control_panel` 实体
- **二进制传感器** - 具有 4 种状态（非模拟防区）的 Elk-M1 防区表示为 `binary_sensor` 实体。`Normal` 状态为 `off`，任何其他状态为 `on`
- **气候** - Elk-M1 温控器表示为 `climate` 实体
- **灯光** - Elk-M1 灯光（X10、Insteon、UPB）表示为 `light` 实体
- **数值** - Elk-M1 数值和持续时间设置表示为 `number` 实体
- **场景** - Elk-M1 任务表示为 `scene` 实体
- **传感器** - Elk-M1 计数器、键盘、面板状态、设置和防区表示为 `sensor` 实体
- **开关** - Elk-M1 输出表示为 `switch` 实体
- **时间** - Elk-M1 时间设置表示为 `time` 实体

该实现遵循 Elk Products ElkM1 “ASCII Protocol & Interface Specification, Revision 1.84” 文档。该文档可在互联网上找到。

## 前提条件

在设置 Elk-M1 集成之前，请确保你的系统满足以下要求：

### ElkM1 版本

ElkM1 应运行：

- 版本 4.6.8，或
- 版本 5.2.0 或更高

强制外出布防和留守布防在 5.3.0 或更高版本中可用。

许多功能可在较低版本的 ElkM1 上运行。有关详细信息，请参阅 “ElkM1 RS232 Protocol” 手册。

### ELK-M1XEP 版本

ELK-M1XEP 是 ElkM1 的以太网控制器板。如果以安全模式连接集成，ELK-M1XEP 的版本决定支持哪种安全协议。

- ELK-M1XEP 版本低于 2.0.46 支持 TLS 1.0（在 UI 中使用 `secure`）
- ELK-M1XEP 版本 2.0.46 及以上支持 TLS 1.2（在 UI 中使用 `TLS 1.2`）

{% note %}
ELK-M1XEP 不支持 TLS 协议版本的自动协商。连接时必须指定正确的 TLS 版本。
{% endnote %}

## ElkM1 配置和设置

### 必需的全局设置

为获得最佳功能，请在 ElkM1 面板上配置以下全局设置：

#### 全局设置 35 - 传输事件日志

ElkM1 集成会跟踪最后一个布防或撤防面板的用户的编号和名称。`alarm_control_panel` 实体的 `changed_by` 和 `changed_by_id` 属性保存此信息。

{% important %}
必须启用全局设置 35“传输事件日志”，此功能才能正常工作。
{% endimportant %}

{% note %}
在未启用全局设置 35 的情况下，在单区域系统中，`changed_by` 和 `changed_by_id` 仅在用户在物理键盘上输入有效代码时才会更新。
{% endnote %}

#### 全局设置 36-40 - 功能特定设置

根据要使用的功能启用这些设置：

| 设置 | 选项名称                      | 说明                                                                                                                                                                                                                        |
| ------- | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 36      | 传输防区更改            | 如果使用防区则启用。允许 Home Assistant 跟踪防区状态变化。                                                                                                                                                |
| 37      | 传输输出更改          | 如果使用输出则启用。允许 Home Assistant 跟踪输出状态变化。                                                                                                                                            |
| 38      | 传输自动化任务更改 | 如果使用 ElkM1 任务则启用。允许 Home Assistant 跟踪任务状态变化。                                                                                                                                          |
| 39      | 传输灯光更改           | 如果使用 ElkM1 灯光则启用。允许 Home Assistant 跟踪灯光状态变化。                                                                                                                                        |
| 40      | 传输键盘更改          | 启用以跟踪键盘变化和警报状态。键盘按键事件以及跟踪布防/撤防/警报状态所必需。 |

## 系统故障状态

ElkM1 可以报告一般系统故障状态。这通过 Home Assistant 中面板传感器（通常命名为 `sensor.elkm1`）的 `system_trouble_status` 属性报告。

`system_trouble_status` 属性的格式为以逗号分隔的活动故障列表。列表中仅包含活动故障状态。如果故障针对某个防区，则会在故障名称后附加 `zone <number>`。

例如，如果 42 号防区的无线传感器与面板失去通信，则 `system_trouble_status` 为 “Lost Transmitter zone 42”。如果此外还发生了交流电源故障，则 `system_trouble_status` 为字符串 “AC Fail, Lost Transmitter zone 42”。

完整的故障状态列表如下：

- 交流电源故障（AC Fail）
- 箱体防拆（Box Tamper）（防区属于状态的一部分）
- 通信失败（Fail To Communicate）
- EEProm 内存错误（EEProm Memory Error）
- 低电量控制（Low Battery Control）
- 发射器电池电量低（Transmitter Low Battery）（防区属于状态的一部分）
- 过流（Over Current）
- 电话故障（Telephone Fault）
- 输出 2（Output 2）
- 键盘缺失（Missing Keypad）
- 防区扩展器（Zone Expander）
- 输出扩展器（Output Expander）
- ELKRP 远程访问（ELKRP Remote Access）
- 公共区域未布防（Common Area Not Armed）
- 闪存错误（Flash Memory Error）
- 安全警报（Security Alert）（防区属于状态的一部分）
- 串口扩展器（Serial Port Expander）
- 发射器丢失（Lost Transmitter）（防区属于状态的一部分）
- GE Smoke CleanMe
- 以太网（Ethernet）
- 键盘第 1 行显示消息（Display Message In Keypad Line 1）
- 键盘第 2 行显示消息（Display Message In Keypad Line 2）
- 火灾（Fire）（防区属于状态的一部分）

{% include integrations/config_flow.md %}

## 手动配置

或者，对于高级设置，你可以通过 {% term "`configuration.yaml`" %} 文件配置集成。

两种配置方法都支持**自动配置**，它会自动发现并仅添加在 ElkM1 面板上配置了“名称”的元素。例如，如果面板上的 11 号计数器配置了名称“Test counter”，它将出现在 Home Assistant 中。除非禁用自动配置，否则没有名称的元素不会出现。

```yaml
# Example configuration.yaml entry
elkm1:
  - host: elk://IP_ADDRESS_1
  ...
  - host: elk://IP_ADDRESS_2
    prefix: gh  # for guest house controller
```

{% configuration %}
host:
  description: 用于连接 Elk 的连接字符串，格式为 `<method>://<address>[:port]`。`<method>` 中，`elk` 用于非安全连接，`elks` 用于安全 TLS 1.0 连接，`elksv1_2` 用于安全 TLS 1.2 连接，`serial` 用于串口连接。`<address>` 是 IP 地址或域名，或者对于 `serial`，是 Elk 所连接的串口。可选的 `<port>` 是要在 Elk 上连接的端口，`elk` 默认 2101，`elks` 和 `elksv1_2` 默认 2601。对于 `serial` 方法，_address_ 是 tty 路径，例如 _/dev/ttyS1_，而 `[:baud]` 是连接所用的波特率（Elk 系统默认 115200 波特，但可在 Elk 系统配置期间更改）。有关选择适当安全版本的信息，请参阅上面的 ELK-M1XEP 部分。你可以有多个 host 部分来连接多个控制器。
  required: true
  type: string
username:
  description: 用于登录 Elk 的用户名。使用安全连接方法时必需。
  required: false
  type: string
password:
  description: 用于登录 Elk 的密码。使用安全连接方法时必需。
  required: false
  type: string
prefix:
  description: 用于为此控制器创建的所有设备的可选前缀。最多一个 host 可以省略前缀，所有其他 host 在 Home Assistant 实例中必须具有唯一前缀。
  require: false
  type: string
auto_configure:
  description: 通过仅添加 ElkM1 在初始同步时报告的元素，自动配置 `area`、`counter`、`keypad`、`output`、`setting`、`task`、`thermostat`、`plc` 和 `zone`。
  required: false
  type: boolean
  default: false
area:
  description: 要包含在 Home Assistant 中的 Elk 区域。
  required: false
  default: 全部包含。
  type: map
  keys:
    enabled:
      description: 启用此配置部分。
      type: boolean
      required: false
      default: true
    include:
      description: 要包含的列表，格式为 `<value>` 或 `<value>-<value>`，其中 `<value>` 是正整数或 X10 housecode。有关范围示例，请参阅下面的配置。
      type: list
      required: false
      default: 全部包含。
    exclude:
      description: 要排除的列表，格式为 `<value>` 或 `<value>-<value>`，其中 `<value>` 是数字或 X10 housecode。有关范围示例，请参阅下面的配置。
      type: list
      required: false
      default: 不排除任何内容。
counter:
  description: 要包含在 Home Assistant 中的 Elk 计数器。
  required: false
  default: 全部包含。
  type: map
  keys:
    enabled:
      description: 启用此配置部分。
      type: boolean
      required: false
      default: true
    include:
      description: 要包含的列表，格式为 `<value>` 或 `<value>-<value>`，其中 `<value>` 是正整数或 X10 housecode。有关范围示例，请参阅下面的配置。
      type: list
      required: false
      default: 全部包含。
    exclude:
      description: 要排除的列表，格式为 `<value>` 或 `<value>-<value>`，其中 `<value>` 是数字或 X10 housecode。有关范围示例，请参阅下面的配置。
      type: list
      required: false
      default: 不排除任何内容。
keypad:
  description: 要包含在 Home Assistant 中的 Elk 键盘。
  required: false
  default: 全部包含。
  type: map
  keys:
    enabled:
      description: 启用此配置部分。
      type: boolean
      required: false
      default: true
    include:
      description: 要包含的列表，格式为 `<value>` 或 `<value>-<value>`，其中 `<value>` 是正整数或 X10 housecode。有关范围示例，请参阅下面的配置。
      type: list
      required: false
      default: 全部包含。
    exclude:
      description: 要排除的列表，格式为 `<value>` 或 `<value>-<value>`，其中 `<value>` 是数字或 X10 housecode。有关范围示例，请参阅下面的配置。
      type: list
      required: false
      default: 不排除任何内容。
output:
  description: 要包含在 Home Assistant 中的 Elk 输出。
  required: false
  default: 全部包含。
  type: map
  keys:
    enabled:
      description: 启用此配置部分。
      type: boolean
      required: false
      default: true
    include:
      description: 要包含的列表，格式为 `<value>` 或 `<value>-<value>`，其中 `<value>` 是正整数或 X10 housecode。有关范围示例，请参阅下面的配置。
      type: list
      required: false
      default: 全部包含。
    exclude:
      description: 要排除的列表，格式为 `<value>` 或 `<value>-<value>`，其中 `<value>` 是数字或 X10 housecode。有关范围示例，请参阅下面的配置。
      type: list
      required: false
      default: 不排除任何内容。
setting:
  description: 要包含在 Home Assistant 中的 Elk 设置。
  required: false
  default: 全部包含。
  type: map
  keys:
    enabled:
      description: 启用此配置部分。
      type: boolean
      required: false
      default: true
    include:
      description: 要包含的列表，格式为 `<value>` 或 `<value>-<value>`，其中 `<value>` 是正整数或 X10 housecode。有关范围示例，请参阅下面的配置。
      type: list
      required: false
      default: 全部包含。
    exclude:
      description: 要排除的列表，格式为 `<value>` 或 `<value>-<value>`，其中 `<value>` 是数字或 X10 housecode。有关范围示例，请参阅下面的配置。
      type: list
      required: false
      default: 不排除任何内容。
task:
  description: 要包含在 Home Assistant 中的 Elk 任务。
  required: false
  default: 全部包含。
  type: map
  keys:
    enabled:
      description: 启用此配置部分。
      type: boolean
      required: false
      default: true
    include:
      description: 要包含的列表，格式为 `<value>` 或 `<value>-<value>`，其中 `<value>` 是正整数或 X10 housecode。有关范围示例，请参阅下面的配置。
      type: list
      required: false
      default: 全部包含。
    exclude:
      description: 要排除的列表，格式为 `<value>` 或 `<value>-<value>`，其中 `<value>` 是数字或 X10 housecode。有关范围示例，请参阅下面的配置。
      type: list
      required: false
      default: 不排除任何内容。
thermostat:
  description: 要包含在 Home Assistant 中的 Elk 温控器。
  required: false
  default: 全部包含。
  type: map
  keys:
    enabled:
      description: 启用此配置部分。
      type: boolean
      required: false
      default: true
    include:
      description: 要包含的列表，格式为 `<value>` 或 `<value>-<value>`，其中 `<value>` 是正整数或 X10 housecode。有关范围示例，请参阅下面的配置。
      type: list
      required: false
      default: 全部包含。
    exclude:
      description: 要排除的列表，格式为 `<value>` 或 `<value>-<value>`，其中 `<value>` 是数字或 X10 housecode。有关范围示例，请参阅下面的配置。
      type: list
      required: false
      default: 不排除任何内容。
plc:
  description: 要包含在 Home Assistant 中的 Elk PLC 灯光。
  required: false
  default: 全部包含。
  type: map
  keys:
    enabled:
      description: 启用此配置部分。
      type: boolean
      required: false
      default: true
    include:
      description: 要包含的列表，格式为 `<value>` 或 `<value>-<value>`，其中 `<value>` 是正整数或 X10 housecode。有关范围示例，请参阅下面的配置。
      type: list
      required: false
      default: 全部包含。
    exclude:
      description: 要排除的列表，格式为 `<value>` 或 `<value>-<value>`，其中 `<value>` 是数字或 X10 housecode。有关范围示例，请参阅下面的配置。
      type: list
      required: false
      default: 不排除任何内容。
zone:
  description: 要包含在 Home Assistant 中的 Elk 防区。
  required: false
  default: 全部包含。
  type: map
  keys:
    enabled:
      description: 启用此配置部分。
      type: boolean
      required: false
      default: true
    include:
      description: 要包含的列表，格式为 `<value>` 或 `<value>-<value>`，其中 `<value>` 是正整数或 X10 housecode。有关范围示例，请参阅下面的配置。
      type: list
      required: false
      default: 全部包含。
    exclude:
      description: 要排除的列表，格式为 `<value>` 或 `<value>-<value>`，其中 `<value>` 是数字或 X10 housecode。有关范围示例，请参阅下面的配置。
      type: list
      required: false
      default: 不排除任何内容。
{% endconfiguration %}

上述配置的示例：

```yaml
elkm1:
  host: elks://IP_ADDRESS
  username: USERNAME
  password: PASSWORD
  area:
    exclude: [5-8]
  zone:
    exclude: [11-16, 19-192, 199-208]
  plc:
    include: [a1-d16, 192]
    exclude: [b12-d5]
```

使用 `auto_configure` 的配置示例：

```yaml
elkm1:
  host: elks://IP_ADDRESS
  username: USERNAME
  password: PASSWORD
  auto_configure: true
```

在 /dev/ttyUSB0 上以 115200 波特率连接的串口实例示例：

```yaml
elkm1:
  - host: serial:///dev/ttyUSB0:115200
    # Elk doesn't know which areas/zones/etc are unused, so it can generate
    # many unwanted Home Assistant Entities.  Be liberal in excluding them:
    area:
      exclude: [2-8]
    zone:
      exclude: [17-192, 195-208]
    plc:
      enabled: false
    task:
      enabled: false
    counter:
      exclude: [1-64]
    keypad:
      exclude: [3-16]
    setting:
      exclude: [1-20]
    output:
      enabled: false
    thermostat:
      enabled: false
```

## 事件

ElkM1 集成支持以下事件：`elkm1.keypad_key_pressed`。每当在 ElkM1 键盘上按下按键时，都会生成该事件。`event_data` 包含以下内容：

- `keypad_id`：报告按键的键盘编号。
- `key_name`：按下的按键名称。
- `key`：按下的按键编号。

{% include integrations/actions.md %}

## 调试

如果你遇到 ElkM1 集成问题，调试日志可帮助识别问题。有关启用调试日志的详细说明，请参阅[启用调试日志](/home-assistant/docs/configuration/troubleshooting/#enabling-debug-logging)。

或者，你可以在 {% term "`configuration.yaml`" %} 文件中手动启用调试日志：

1. 将以下内容添加到你的 {% term "`configuration.yaml`" %} 文件中：

   ```yaml
   logger:
     logs:
       elkm1_lib: debug
       homeassistant.components.elkm1: debug
   ```

2. 重启 Home Assistant。
3. 在 Home Assistant `config` 目录中的 `homeassistant.log` 文件里检查调试日志。

## 移除集成

此集成遵循标准的集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
