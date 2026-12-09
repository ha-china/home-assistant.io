---
description: 将 RFXtrx 集成到 Home Assistant 的说明。
ha_release: pre 0.7
ha_domain: rfxtrx
---

**RFXCOM RFXtrx** {% term integration %} 支持 [RFXCOM](http://www.rfxcom.com) 的 RFXtrx 设备，这些设备在 433.92 MHz 频率范围内通信。

目前 Home Assistant 支持以下设备类型：

- [卷帘](#covers)
- [事件](#events)
- [灯](#lights)
- [开关](#switches)
- [传感器](#sensors)
- [二进制传感器](#binary-sensors)
- [警报器](#sirens)

{% include integrations/config_flow.md %}

## 调试日志

要从 RFXCOM 设备接收调试日志，请将以下几行添加到 {% term "`configuration.yaml`" %}：

```yaml
logger:
  default: warning
  logs:
    homeassistant.components.rfxtrx: debug
    RFXtrx: debug
```

**请注意**：`RFXtrx` 区分大小写。

## 支持的协议

收发器初始设置时并未启用所有宣传的协议。也不建议启用所有协议。启用的协议越多，RFXcom 收发器的灵敏度就会显著下降。**警告**：启用 "BlindsT0" 协议将阻止接收任何其他协议。

如果您的 433.92 MHz 产品没有出现在日志中，您可能需要启用其他协议。您可以使用 [RFXmgmr](http://www.rfxcom.com/epages/78165469.sf/en_GB/?ViewObjectPath=%2FShops%2F78165469%2FCategories%2FDownloads) 配置设备本身以启用所需的协议，或者您可以通过配置[协议](#protocols)在 Home Assistant 中配置设备。

## ser2net

您可以通过设置 ser2net 将设备托管在另一台计算机上，ser2net 的示例配置如下所示，然后在 Home Assistant 配置中使用主机/端口。

ser2net 4.x.x 之前版本的配置示例（使用命令 `ser2net -v` 检查）：

```text
50000:raw:0:/dev/ttyUSB0:38400 8DATABITS NONE 1STOPBIT
```

ser2net 4.x.x 的配置示例：

```yaml
# Example /etc/ser2net.yaml for proxying USB/serial connections
connection: &rfxtrx
    accepter: tcp,5000
    enable: on
    options:
      kickolduser: true
      telnet-brk-on-sync: true
    connector: serialdev,
              /dev/ttyUSB0,
              38400n81,local
```

## 设置选项

要配置 RFXtrx 集成的选项，请前往 **设置** > **设备与服务**，并在 RFXtrx 卡片上选择 **选项**。

<img src='/home-assistant/images/integrations/rfxtrx/options.png' />

### 自动添加

在选项菜单中，选择*启用自动添加*以启用自动添加检测到的设备。这是从物理设备检测二进制传感器、传感器或开关的最简单方法。启用自动添加后，新检测到的设备将被自动添加，可以通过点击 RFXtrx 集成卡片上的设备来找到它们。

#### 卷帘

RFXtrx 集成支持在 433.92 MHz 频率范围内通信的 Siemens/LightwaveRF 和 Somfy RTS 卷帘。

#### 事件

RFXtrx 集成将为控制灯的遥控器以及安防设备公开事件实体。

#### 灯

RFXtrx 集成支持在 433.92 MHz 频率范围内通信的灯。

请确保触发一个调光命令，以便将开关检测为灯，否则它们将显示为开关。

#### 开关

RFXtrx 集成支持在 433.92 MHz 频率范围内通信的开关。

#### 传感器

RFXtrx 集成支持在 433.92 MHz 频率范围内通信的传感器。

此外，一些开关和其他设备也会公开带有电池状态和信号电平的传感器实体。

#### 二进制传感器

RFXtrx 集成支持在 433.92 MHz 频率范围内通信的二进制传感器。RFXtrx 二进制传感器集成为它们提供支持。如今网上销售的许多廉价传感器都基于一种名为 *PT-2262* 的特定射频芯片。根据 RFXcom 盒子上运行的固件，其中一些可能在 X10 协议下被识别，但大多数是在 *Lighting4* 协议下被识别。RFXtrx 二进制传感器集成为它们提供了一些特殊选项，而其他 RFXtrx 协议也应该可以工作。

#### 警报器

RFXtrx 集成为少数几种安防系统和门铃提供警报器实体。该实体允许从 Home Assistant 触发门铃或警报器，并监控它们的状态。大多数门铃和安防系统需要配置关闭延迟才能正常工作，因为它们只在激活时发送信号。

### 通过事件代码添加设备

要手动添加设备，请在选项窗口的*输入要添加的事件代码*字段中添加事件代码。

有关如何生成事件代码，请参阅[生成代码](#generate-codes)。

#### Somfy RTS

需要 [RFXtrx433e](http://www.rfxcom.com/RFXtrx433E-USB-43392MHz-Transceiver/en) 或更高版本（如 [RFXtrx433XL](http://www.rfxcom.com/epages/78165469.sf/en_GB/?ObjectPath=/Shops/78165469/Products/18103)）才能获得支持，但是，它不支持接收 Somfy RTS 协议——因此无法自动添加设备。相反，请在 [rfxmngr](http://www.rfxcom.com/downloads.htm) 工具中配置设备。记下分配的 ID 和单元代码（Unit Code），然后使用以下 id `071a0000[id][unit_code]` 将设备添加到配置中。例如，如果 id 是 `0a` `00` `01`，单元代码是 `01`，那么完整的 id 将是 `071a00000a000101`；如果您在 rfxmngr 中将 id/代码设置为单个数字，例如 id：`1` `02` `03`，单元代码：`1`，则需要在其前面添加 `0`，因此 `102031` 变为 `071a000001020301`。

要添加设备，请在事件代码字段中输入未经修改的值，然后点击提交。

#### 将开关事件转换为调光事件

要将标准开关转换为灯，请使用 [Light Switch](/home-assistant/integrations/light.switch/) 集成。

要将开关转换为可调光灯，请确保事件包含调光命令。通常您可以通过更改一个字节来转换命令。

<img src='/home-assistant/images/integrations/rfxtrx/switch_light.png' />

从开关的状态属性中复制事件代码，点击开关实体时它会显示在窗口底部。字节更改示例：

*ARC:*<br>
0b11000248bc0cfe09 **01** 0f70<br>
0b11000248bc0cfe09 **02** 0f70

*LightwaveRF:*<br>
0a14000101f20302 **01** 0080<br>
0a14000101f20302 **10** 0080

*Waveman:*<br>
710030e4102 **01** 50<br>
710030e4102 **02** 50

### 协议

当设备配置中未选择任何协议时，RFXtrx 设备将使用其非易失性存储器中启用的协议。您可以使用 [RFXmgmr](http://www.rfxcom.com/epages/78165469.sf/en_GB/?ViewObjectPath=%2FShops%2F78165469%2FCategories%2FDownloads) 进行设置。

如果您在设备配置中选择了协议，则每次连接设备时都会启用这些协议。它们不会存储在 RFXtrx 设备的非易失性存储器中。

某些协议（如 `undecoded`）无法在非易失性存储器中启用，必须在每次连接时启用。要启用这些协议，您必须使用设备配置而不是 RFXmgr。

### 配置设备选项

要配置设备选项，请在*选择要配置的设备*列表中选择一个设备。按下*提交*后，将根据设备类型显示一个包含设备选项的窗口。

{% important %}
如果设备不在列表中，请关闭选项窗口，然后确保设备发送命令，或通过事件代码手动重新添加设备。
{% endimportant %}

#### 关闭延迟

二进制传感器只有两种状态——“开”和“关”。许多门窗传感器会在门窗打开或关闭时发送信号。但是，根据其硬件或用途，某些传感器只能发出“开”状态信号：

- 大多数运动传感器在每次检测到运动时都会发送信号。它们保持“开”状态几秒钟，然后回到休眠状态，准备发出其他运动事件信号。通常，它们在回到休眠状态时不会发送信号。
- 有些门铃可能只在其拨动开关被按下时发送“开”信号，而在开关松开时不发送“关”信号。

对于这些设备，请使用 *off_delay* 参数。它定义了一个延迟，之后设备将回到“关”状态。该“关”状态将由 Home Assistant 在内部触发，就像设备自己触发一样。如果运动传感器每 5 秒只能发送一次信号，请将 *off_delay* 参数设置为 *seconds: 5*。

### 百叶窗模式

仅适用于 Somfy RTS 卷帘设备。启用百叶窗叶片的倾斜控制。

控制叶片倾斜的百叶窗电机可以配置为两种模式之一——美式（短按上/下按钮打开/关闭百叶窗，长按控制倾斜角度）或欧式（短按上/下按钮控制倾斜角度，长按打开/关闭百叶窗）。您可以根据您的百叶窗选择以下设置之一：

- **未知** - 默认值，未启用倾斜控制。如果卷帘不是百叶窗，请保持此设置。
- **US** - 为美式倾斜模式的百叶窗启用倾斜控制。
- **EU** - 为欧式倾斜模式的百叶窗启用倾斜控制。

#### Lighting4 协议下 PT-2262 设备的选项

当 PT-2262 设备使用 Lighting4 协议发送数据包时，无法自动从数据包中提取设备标识符和命令。每个设备都有自己的 id/命令长度组合，且字段长度不包含在数据中。发送 2 个不同命令的一个设备在 Home Assistant 中会被视为 2 个设备。对于这种情况，可以使用以下选项来规避该问题：

- **data_bits**
- **command_on**
- **command_off**

让我们尝试使用 "automatic_add" 选项添加一个新的 PT-2262 传感器，并查看 Home Assistant 系统日志。

让您的传感器第一次触发“开”状态。
会出现一些消息：

```text
INFO (Thread-6) [homeassistant.components.binary_sensor.rfxtrx] Added binary sensor 0913000022670e013970 (Device_id: 22670e Class: LightingDevice Sub: 0)
```

这里传感器的 id 是 *22670e*。

现在让您的传感器触发“关”状态，并在 Home Assistant 日志中查找以下消息。您应该会看到您的设备在触发“关”状态时被检测为*新*设备：

```text
INFO (Thread-6) [homeassistant.components.binary_sensor.rfxtrx] Added binary sensor 09130000226707013d70 (Device_id: 226707 Class: LightingDevice Sub: 0)
```

这里设备 id 是 *226707*，与几秒钟前“开”事件中的 *22670e* 几乎相似。

从这两个值，您可以猜测设备的实际 id 是 *22670*，而 *e* 和 *7* 分别是“开”和“关”状态的命令。由于一个十六进制数字使用 4 位，我们可以得出结论，该设备使用 4 个数据位。

所以，这里是二进制传感器的实际配置部分：

```yaml
data_bits: 4
command_on: 0xe
command_off: 0x7
```

*automatic_add* 选项使 RFXtrx 二进制传感器集成为您计算并在 Home Assistant 日志中显示配置选项：

```text
INFO (Thread-6) [homeassistant.components.rfxtrx] rfxtrx: found possible device 226707 for 22670e with the following configuration:
data_bits=4
command_on=0xe
command_off=0x7
INFO (Thread-6) [homeassistant.components.binary_sensor.rfxtrx] Found possible matching deviceid 22670e.
```

这种自动猜测大多数时候应该有效，但不能保证。您应该只在想要配置新设备时启用它，其他情况下请将其关闭。

#### 替换设备

一些电池供电的设备使用随机生成的 id 发送命令或数据。更换电池后，id 会改变。要使用该设备，需要通过自动添加或手动方式重新添加它。这将创建一个新设备。要转移旧设备的用户配置名称和实体 id，请在选项菜单的*选择要配置的设备*下选择旧设备。在设备选项菜单中，从*选择要替换的设备*菜单中选择新设备并按下*提交*。旧设备的名称和 id 将被转移到新设备，旧设备将被自动删除。

### 删除设备

要从配置中删除设备，请在设备信息页面上选择删除按钮。

## 事件

RFXtrx 集成在接收到来自 RFXtrx 设备的消息时将发出以下形式的事件。要使信号可用，必须在配置中为设备设置 `fire_event` 参数。

*来自 byron 门铃按钮的信号：*

```yaml
packet_type: 22
sub_type: 0
type_string: "Byron SX"
id_string: "00:90"
data: "0716000100900970"
values:
  Sound: 9
  Battery numeric: 0
  Rssi numeric: 7
```

*来自 Nexa 墙上插座开关的事件数据：*

```yaml
packet_type: 16
sub_type: 1
type_string: 'ARC'
id_string': 'C3'
data: '0710010143030170'
values': 
  Command: "On"
  Rssi numeric': 7
```

您可以设置自动化来响应这些事件。在设置时，不要包含超出需要的字段。始终包含设备标识字段 `packet_type`、`sub_type` 和 `id_string`。

例如，要在有人按下门铃时触发动作，您可以使用以下触发器设置自动化：

*自动化触发器：*

```yaml
- trigger: event
  event_type: rfxtrx_event
  event_data:
    packet_type: 22
    sub_type: 0
    id_string: "00:90"
    values:
      Sound: 9
```

*一个包含场景激活的更完整示例：*

```yaml
light:
  platform: demo

scene:
  name: WelcomeScene
  entities:
    light.bed_light: on
    light.ceiling_lights: off

automation:
  - alias: "Use doorbell button to trigger scene"
    triggers:
    - trigger: event
      event_type: rfxtrx_event
      event_data:
        packet_type: 22
        sub_type: 0
        id_string: "00:90"
        values:
          Sound: 9
    actions:
      - action: scene.turn_on
        target:
          entity_id: scene.welcomescene
```

{% include integrations/actions.md %}

## 生成代码

如果您需要为开关和灯生成代码，可以使用模板（例如对 COCO 开关很有用）。

- 前往：{% my tools_template title="**Settings** > **Tools** > **Template**" %}
- 使用以下代码生成事件：

### 开关：ARC

```yaml
0b11000{{ range(100,700) | random | int }}bc0cfe0{{ range(0,10) | random | int }}010f70
```

### 灯：ARC

```yaml
0b11000{{ range(100,700) | random | int }}bc0cfe0{{ range(0,10) | random | int }}020f70
```

### 灯：Lightwave RF

```yaml
0a14000{{ range(100,700) | random | int }}bc0cf{{ range(0,10) | random | int }}100f70
```

- 使用此代码在选项菜单中添加一个新开关。
- 启动您的 Home Assistant 并访问网站。
- 在您的开关上启用学习模式（即按下学习按钮或将其插入墙壁插座）
- 在 Home Assistant 界面中切换您的新开关
