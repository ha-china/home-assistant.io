---
description: 有关如何通过 Modbus TCP 将 SolarEdge 太阳能逆变器与 Home Assistant 集成的说明。
ha_release: "2026.10"
ha_domain: solaredge_modbus
---

**SolarEdge Modbus** {% term integration %} 集成通过逆变器内置的 Modbus TCP 接口，将 Home Assistant 经由您自己的网络连接到 SolarEdge 太阳能逆变器。整个过程不涉及任何账户、API 密钥或云服务，因此即使您的互联网连接中断，太阳能发电数据仍会持续传入 Home Assistant。

由于它直接与逆变器通信，读数每隔几秒就会更新一次，而不是每隔几分钟。这使它成为[能源仪表盘](#energy-dashboard)以及响应光伏板当前发电情况的自动化的理想数据来源。

如果您更愿意使用 SolarEdge 的云服务，例如查看每块光伏板的运行状况，请改用 [SolarEdge](/home-assistant/integrations/solaredge/) 集成。两者可以同时使用。

## 使用场景

直接读取逆变器，而不是通过 SolarEdge 的云端，在以下几个方面尤其值得：

- **实时查看发电情况。** 数值每隔几秒更新一次，速度足以观察云层掠过屋顶的过程，并且在互联网连接不可用时数据仍会持续更新。
- **将太阳能数据添加到[能源仪表盘](#energy-dashboard)。** 包括发电量，以及（如果装有电表）从电网获取和回馈电网的电量，以及（如果装有电池）充入和放出的电量。
- **使用自发电运行电器。** 创建自动化，在发电量足够高时启动洗碗机、洗衣机或汽车充电器，而不是在固定时间运行。
- **及时发现异常。** 逆变器停止发电可能数周都难以察觉；而这里的故障是一个状态，您可以在当天就为其创建自动化。
- **更改装置的运行方式。** 设置输出限制、电池充电方式以及逆变器的最大输出功率，无需安装人员上门，也无需使用 SolarEdge 应用。

## 支持的设备

本集成已在以下逆变器上测试过，或被报告可以正常工作：

- SE3800
- SE4K
- SE5000H
- SE8000H
- SE10K
- SE10000H
- SE15K
- SE17K
- SE4000-ER-01-NED
- SE3000H-RW000NNN2

上述列表涵盖单相和三相逆变器。任何提供 Modbus TCP 的 SolarEdge 逆变器都应该可以工作，无论是否在列表中。

您的逆变器会以部件号的形式报告自身信息，例如 `SE17K-RW0T0BNN4`。连字符前面的部分是型号，其余部分描述了其制造地区和所配备的选项。因此，与列表中型号相同的逆变器工作方式相同，与连字符后面的内容无关。

Modbus TCP 在具有网络连接的逆变器上可用。如果您在逆变器上找不到该设置，更新逆变器固件通常会添加此功能。

没有网络端口的逆变器可以通过 RS485 访问，既可以连接到运行 Home Assistant 的机器上的串行端口，也可以通过 Modbus TCP 网桥（例如串口转网络适配器）进行访问。

## 不支持的设备

以下设备不受支持：

- SolarEdge EV 充电桩，例如 SE-EV-SA-US-40P。它们会作为 Modbus 设备应答，但不提供任何测量数据。Home Assistant 会在设置过程中发现此类设备时通知您。

## 前提条件

逆变器通过网络或 RS485 访问，无论哪种方式，都必须先在逆变器本身上启用 Modbus。具体操作方式取决于您的逆变器是否有显示屏。

{% details "无显示屏的逆变器" %}

较新的逆变器没有显示屏，需要使用 SolarEdge 的 SetApp 进行配置。您不需要该应用或安装人员账户：逆变器会通过其自身的接入点提供相同的设置页面。

1. 将逆变器的红色 ON/OFF/P 开关拨到 **P** 位置并保持不到五秒，然后松开。逆变器将启动其自身的 Wi-Fi 接入点。
2. 连接到该接入点。其网络名称和密码印在逆变器上的标签上。
3. 在浏览器中打开 `http://172.16.0.1`。
4. 进入 **Site Communication**，并启用 **Modbus (TCP)**。

如果您安装了 SetApp 移动应用，同样的设置位于该应用的 **Site Communication** 下。

{% enddetails %}

{% details "带显示屏的较旧逆变器" %}

据报道，以下较旧型号使用不同的菜单操作步骤和 Modbus TCP 端口。

**SE4000-ER-01-NED**（固件 `0003.2537`）：

1. 按住逆变器的按钮，仅在菜单打开后立即松开。请在四秒内松开；按住四秒会进入配对模式。
2. 短按按钮进行滚动，按住 1–2 秒进行选择。
3. 进入 **Communication** > **LAN Conf** > **Modbus TCP**，并选择端口 `502`。启用 Modbus TCP 后，显示屏会显示所选端口。根据该型号的两份报告，无需菜单密码。

**SE3000H-RW000NNN2**（固件 `0003.2537`）：

1. 按住最右侧的 **OK** 按钮约五秒，直到出现密码提示。
2. 输入密码 `12312312`。
3. 进入 **Communication** > **LAN Conf** > **Modbus TCP**，并选择端口 `502`。选择端口即可启用 Modbus TCP。

{% enddetails %}

{% details "其他带显示屏的逆变器" %}

对于其他带显示屏的型号，请按照以下步骤操作：

1. 按住右侧的 **OK** 按钮以打开菜单。
2. 依次按 **Up**、**Down**、**OK**、**Up**、**Down**、**OK**、**Up**、**Down** 输入密码 `12312312`。
3. 进入 **Communication** > **LAN**，并启用 **Modbus TCP**。

{% enddetails %}

对于大多数 SolarEdge 逆变器，启用 Modbus TCP 会将端口设置为 `1502`。上述较旧的 SE4000-ER-01-NED 和 SE3000H-RW000NNN2 型号使用端口 `502`。逆变器的设备 ID 为 `1`，除非您自行更改过。

对于网络连接，您还需要逆变器的主机名或 IP 地址。在路由器中为其分配固定地址，可以确保 Home Assistant 始终指向正确的设备。

{% tip %}
SolarEdge 可能会在未来的固件版本中停止支持通过 Wi-Fi 使用 Modbus。使用以太网电缆将逆变器连接到网络是更可靠的选择。
{% endtip %}

对于 RS485 连接，请在相同的通信设置中将逆变器 RS485 端口的协议设置为 **SunSpec (Non-SE Logger)**，记下其波特率（`115200`，除非已更改），并确认总线连接到您机器的哪个串行端口。

{% include integrations/config_flow.md %}

设置开始时需要选择逆变器的连接方式：**Modbus TCP** 或 **Serial port (Modbus RTU)**。已发现的逆变器会跳过该问题：它已通过网络自行宣告了存在。

对于网络连接：

{% configuration_basic %}
Host:
  description: "您的 SolarEdge 逆变器的主机名或 IP 地址，或其所连接的 Modbus TCP 网桥的主机名或 IP 地址。例如，`192.168.1.100`。"
Port:
  description: "逆变器监听 Modbus 请求的端口。大多数 SolarEdge 逆变器的默认值为 `1502`。此处报告的较旧型号 SE4000-ER-01-NED 和 SE3000H-RW000NNN2 使用 `502`。"
Device ID:
  description: "逆变器的 Modbus 设备 ID，即在逆变器本身上配置的值。SolarEdge 的默认值为 `1`。只有当您的逆变器被分配了其他 ID 时才需要更改，例如多台逆变器共用一条连接的情况。"
{% endconfiguration_basic %}

对于串行连接：

{% configuration_basic %}
Serial port:
  description: "逆变器 RS485 总线所连接的串行端口。例如，`/dev/ttyUSB0`。"
Baud rate:
  description: "RS485 总线的波特率，即在逆变器上配置的值。SolarEdge 的默认值为 `115200`。"
Device ID:
  description: "逆变器的 Modbus 设备 ID，即在逆变器本身上配置的值。SolarEdge 的默认值为 `1`。链在同一条总线上的每台逆变器都需要各自独立的 ID。"
{% endconfiguration_basic %}

上述配置之后也可以通过 {% my integrations title="**Settings** > **Devices & services**" %} 进行调整，选择 {% icon "mdi:dots-vertical" %} 并选择 **Reconfigure**。

## 支持的功能

您的逆变器会作为一个设备添加，连接到它的任何电表或电池也会作为其下属的独立设备添加。Home Assistant 会在设置过程中读取序列号并使用它们来识别硬件，因此将逆变器移至其他地址不会创建第二个设备，更换电表也不会让新电表继承旧电表的历史记录。

### 逆变器传感器

- **Power**：逆变器当前馈入您家中的交流功率。如果配有直流耦合电池，其中可能包含电池放电的功率。在将其用于太阳能发电之前，请参阅[能源仪表盘](#energy-dashboard)。
- **Energy**：逆变器自安装以来输送的总交流电能。如果配有直流耦合电池，其中可能包含电池放出的电能。在将其用于太阳能发电之前，请参阅[能源仪表盘](#energy-dashboard)。
- **Current**：逆变器正在输出的交流电流。
- **Current phase A**、**Current phase B**、**Current phase C**：每相的电流。仅为按相报告数据的逆变器添加。
- **DC power**：来自太阳能光伏板的功率。
- **DC current**：来自太阳能光伏板的电流。
- **Temperature**：逆变器散热器的温度。逆变器在休眠时不报告温度，因此夜间该值为未知。
- **Status**：逆变器正在执行的操作：**Off**、**Sleeping**、**Starting**、**Producing**、**Throttled**、**Shutting down**、**Fault** 或 **Standby**。在自动化和模板中，状态以其自身的值而非此处显示的名称表示，因此 **Shutting down** 对应 `shutting_down`。

以下传感器会被添加，但处于禁用状态。它们对于故障排除或详细了解您的装置非常有用，但由于数量众多，因此在您需要之前不会造成干扰。要使用某个传感器，请在实体（entity）的设置中启用它。

- **Voltage**，以及按相的 **Voltage phase A-B**、**Voltage phase B-C**、**Voltage phase C-A**、**Voltage phase A-N**、**Voltage phase B-N** 和 **Voltage phase C-N**：交流电压。您的逆变器报告其中哪些取决于其接线方式。
- **DC voltage**：来自太阳能光伏板的电压。
- **Frequency**：逆变器所连接电网的频率。
- **Apparent power**、**Reactive power** 和 **Power factor**：逆变器输出与电网之间的关系。

### 电表传感器

电表测量流经它的电量，这是逆变器无法看到的：您的家庭从电网获取的电量以及回馈给电网的电量。连接到逆变器的每个电表都会获得一个以其在逆变器上位置命名的设备，即 **Meter 1** 到 **Meter 3**，并拥有各自的传感器。

- **Power**：电表当前测量的数值。
- **Energy imported** 和 **Energy exported**：自电表安装以来的累计总量。这些是[能源仪表盘](#energy-dashboard)上用于电网的传感器。
- **Current**：流经电表的电流。
- **Per phase**：电表测量的每一相的功率和电流。分相电表有两相而不是三相。

以下传感器会被添加，但处于禁用状态，与逆变器的传感器相同。要使用某个传感器，请在实体的设置中启用它。

- **Voltage**，以及按相的 **Voltage phase A-N**、**Voltage phase B-N**、**Voltage phase C-N**、**Voltage phase A-B**、**Voltage phase B-C** 和 **Voltage phase C-A**：交流电压。存在哪些取决于电表：三角形接法的电表没有中性线，因此无法相对中性线进行测量。
- **Frequency**：电表所在电网的频率。
- **Apparent power**、**Reactive power** 和 **Power factor**：电表测量值与电网之间的关系。
- **Energy imported** 和 **Energy exported** 按相：电表测量的每一相的累计总量。

### 电池传感器

连接到逆变器的电池会获得一个以其在逆变器上位置命名的设备，即 **Battery 1** 到 **Battery 3**，显示其存储的电量及其当前的操作。

- **State of energy**：电池的电量百分比。
- **Available energy**：电池中当前的电量。
- **Energy imported** 和 **Energy exported**：充入和放出电池的累计总量。这些是[能源仪表盘](#energy-dashboard)上用于电池的传感器。
- **Status**：电池正在执行的操作：**Off**、**Standby**、**Initializing**、**Charging**、**Discharging**、**Fault**、**Preserving charge**、**Idle** 或 **Power saving**。
- **State of health**：电池原始容量的剩余百分比。
- **DC power** 和 **DC current**：电池与逆变器之间流动的功率和电流。充电时为负值。
- **Temperature**：电池组的平均温度。

以下传感器会被添加，但处于禁用状态。要使用某个传感器，请在实体的设置中启用它。

- **Usable capacity** 和 **Rated energy**：按配置电池可容纳的电量，以及其出厂时的额定容量。
- **DC voltage**：电池与逆变器之间的电压。
- **Maximum charge power** 和 **Maximum discharge power**，以及它们的峰值对应值：电池允许的持续和瞬时功率。
- **Maximum temperature**：电池组中最热的电芯温度。

### 储能荷电状态

并非所有逆变器都允许 Home Assistant 通过 Modbus 读取其电池数据。一些 Home Hub 逆变器将这些寄存器保留给自己，因此不会为它们显示电池设备。其中一些会以另一种方式报告其储能信息，此时会在逆变器本身上添加一个单独的传感器：

- **Storage state of charge**：所连接储能系统的电量百分比。

这就是通过这种方式能获得的全部信息。没有配套的容量、健康状态或功率数据，因为逆变器在此处不报告这些内容。

仅当您的安装人员将逆变器设置为支持 IEEE 1547-2018 的电网配置文件，且未发现电池设备时，它才会显示。如果存在电池设备，则会改用该设备：它报告的信息要多得多，并且与电池自身的序列号绑定。

未连接电池的逆变器在此处报告 0%，因此当逆变器在启动时报告该值时，该传感器会被省略。

### 二进制传感器
- **Problem（故障）**：当逆变器报告故障时开启，这样自动化可以在当天就通知你，而不是等到月底。
- **Charging（充电中）**：电池正在充电时开启。Home Assistant 的电池充电触发器和条件查看的是这个实体而不是状态传感器，所以要用它们时应使用这个实体。
- **On grid（并网）**：逆变器是否连接到电网。仅为会报告此信息的逆变器固件添加。

### 数字（Number）

逆变器保存着一些自身的设置，本集成既可以读取也可以修改它们。它们位于逆变器的配置之下，而不是与其测量数据放在一起。

- **Backup reserve（备用电量）**：停电时为电池保留的电量百分比。
- **Storage charge limit（储能充电限制）**和 **Storage discharge limit（储能放电限制）**：电池允许的充放电速度。
- **Site export limit（站点输出限制）**：站点可以向电网回馈的最大电量。
- **External production maximum（外部发电最大值）**：站点上其他发电设备可以提供的电量，逆变器需要知道这个值才能将站点保持在输出限制之内。
- **Active power limit（有功功率限制）**：逆变器可使用的容量百分比。
- **Power factor setpoint（功率因数设定值）**：逆变器瞄准的功率因数（cos phi）。默认禁用，因为这是安装人员的设置，站点很少需要更改。

### 选择（Select）

- **Storage control mode（储能控制模式）**：电池的行为方式。**Maximize self-consumption（最大化自用）**将你自己的发电留在家里，**Time of use（分时）**遵循在逆变器上设置的时间表，**Backup only（仅备用）**将电池留作停电时使用，**Remote control（远程控制）**则把决定权交给下方写入命令模式的任何对象。
- **Storage default mode（储能默认模式）**和 **Storage command mode（储能命令模式）**：告知电池执行的操作，以及远程命令超时后回退到的模式。选项范围包括从太阳能或电网充电，到放电以供自用或输出到电网。
- **Storage AC charge policy（储能交流充电策略）**：电池是否可以以及可以从电网（而非太阳能板）充电多少。
- **Export limitation（输出限制）**：站点如何限制其向电网回馈的电量。**Production control（发电控制）**限制逆变器本身；基于电表的选项在并网点进行测量，需要电表，因此仅在连接了电表时才会提供。逆变器当前设置的值始终会提供，即使缺少相应的硬件，因为寄存器中记录的就是这个值。
- **Export limit type（输出限制类型）**：输出限制按每相计算还是按总量计算。默认禁用。

### 开关（Switch）

这些开关是输出控制上的标志。安装人员会设置它们来描述站点的情况，它们[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

- **External production（外部发电）**：告知逆变器站点上存在它自己无法看到的发电设备，以便它将整个站点保持在输出限制之内。
- **Negative site limit（负站点限制）**：允许站点限制低于零，这会将其从最大输出转变为最小输入。它需要并网点有电表才有意义。

{% important %}
这些设置存储在逆变器的闪存中，闪存设计为偶尔写入而非持续写入。每隔几分钟写入一次的自动化会将其磨损。只在真正发生变化时才修改它们。

它们还可能影响你的安装被允许执行的操作。输出限制尤其通常是与你电网运营商协议的一部分，更改它们可能使你的站点超出协议范围，或改变你的计费方式。
{% endimportant %}

## 能源仪表盘

你可以在[能源仪表盘](/home-assistant/docs/energy/solar-panels/)中使用本集成的传感器。

{% important %}
如果你的电池是直流耦合的，即与太阳能板连接在逆变器的同一侧，那么逆变器的 **Energy（电量）**和 **Power（功率）**传感器不会单独测量太阳能发电。电池放电可能被计入逆变器的输出，而直接用于给电池充电的太阳能电量则不会经过其交流输出。因此，将这些传感器选为太阳能发电可能会把电池放电算作太阳能发电，并漏掉储存在电池中的太阳能电量。

本集成不会为这种配置计算单独的太阳能发电传感器。仅减去电池放电并不能计入直接用于给电池充电的太阳能电量。
{% endimportant %}

如果你的逆变器没有直流耦合电池，请按以下方式添加其太阳能发电：

1. 前往 {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}。
2. 在 **Solar panels（太阳能板）**下，选择 **Add solar production（添加太阳能发电）**。
3. 对于 **Solar production energy（太阳能发电量）**，选择逆变器的 **Energy（电量）**传感器。
4. 对于 **Solar production power（太阳能发电功率）**，选择逆变器的 **Power（功率）**传感器。此项为可选，实时功率流卡片和 **Now（现在）**标签页使用它来实时显示你的发电情况。
5. 选择 **Save（保存）**。

Home Assistant 从实体出现的那一刻起就为 **Energy（电量）**传感器记录长期统计信息，因此仪表盘也会填入你在此添加它之前的日子。

**Electricity grid（电网）**部分需要电表，因为逆变器测量的是它的发电量，而不是你的家庭从电网取用或回馈的电量。如果有一块 SolarEdge 电表连接到逆变器，本集成也能提供这些数据：

1. 在 **Electricity grid（电网）**下，选择 **Add grid connection（添加电网连接）**。
2. 对于 **Grid consumption（电网消耗）**，选择电表的 **Energy imported（输入电量）**传感器。
3. 对于 **Return to grid（回馈电网）**，选择电表的 **Energy exported（输出电量）**传感器。
4. 选择 **Save（保存）**。

没有电表的话，也可以用其他能源监测器（例如读取你电表的设备）来填写这些内容。

电池同样以相同方式添加到 **Home battery storage（家庭电池储能）**下：

1. 在 **Home battery storage（家庭电池储能）**下，选择 **Add battery system（添加电池系统）**。
2. 对于 **Energy charged into the battery（充入电池的电量）**，选择电池的 **Energy imported（输入电量）**传感器。
3. 对于 **Energy discharged from the battery（电池放出的电量）**，选择其 **Energy exported（输出电量）**传感器。
4. 对于 **Battery state of charge sensor（电池电量状态传感器）**，选择其 **State of energy（能量状态）**传感器。
5. 选择 **Save（保存）**。

## SolarEdge Modbus 自动化示例

你的逆变器对你的太阳能发电的了解，远比任何月度报告要多。以下是一些帮助你入门的想法。

{% include docs/paste_yaml_tip.md %}

### 自动化：逆变器报告故障时收到通知

屋顶上的太阳能装置很容易被遗忘，而一台停止发电的逆变器会在每个晴天让你损失金钱。此自动化在逆变器报告故障的那一刻发送通知，让你当天就能知道，而不是等到下一张账单。

- **触发器**：状态改变
  - **实体**：Solaredge se10000h problem 传感器
  - **到**：On
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）

{% details "YAML example for a fault notification" %}

{% example %}
automation: |
  alias: "Solar inverter fault"
  triggers:
    - trigger: state
      entity_id: binary_sensor.solaredge_se10000h_problem
      to: "on"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          The solar inverter reports a fault and has stopped producing.
{% endexample %}

{% enddetails %}

### 自动化：用自己的太阳能电力运行洗碗机

不在乎何时运行的电器是用自己的发电而非出售它的最便宜方式。此自动化在你的太阳能板持续发电超过 2 kW 十分钟后启动洗碗机，这个时长足以确认这不是云层遮挡造成的短暂间隙。

- **触发器**：数值状态超过阈值
  - **实体**：Solaredge se10000h power
  - **高于**：`2000`
  - **至少持续**：`00:10:00`
- **动作**：打开开关
  - **目标**：洗碗机开关

{% details "YAML example for running the dishwasher on solar power" %}

{% example %}
automation: |
  alias: "Dishwasher on solar power"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.solaredge_se10000h_power
      above: 2000
      for: "00:10:00"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.dishwasher
{% endexample %}

{% enddetails %}

## 数据更新

**SolarEdge Modbus** 集成每 10 秒{% term polling "polling 轮询" %}一次逆变器及其连接的任何设备。逆变器的设置则改为每 5 分钟读取一次：它们只有在有东西写入时才会变化，而每次读取都会占用一个本就稀缺的连接槽位。

每 15 分钟，Home Assistant 还会询问逆变器连接了哪些设备。如果检测到电表或电池被添加或移除，它会自动重新加载集成。

Home Assistant 为每个地址保留一个 Modbus 连接，并在使用它的集成之间共享。如果多台逆变器在同一地址上以不同的设备 ID 应答，例如因为它们通过一个 Modbus TCP 桥接器串联，它们会共享一个连接，而不是各自打开自己的连接。

在 {% term "`configuration.yaml`" %} 中的 [Modbus](/home-assistant/integrations/modbus/) 设置与此是分开的。它会打开自己到逆变器的连接，这会占用逆变器接受的客户端数量。

如果安装中的某一部分没有应答轮询，只有它的{% term entity "entity 实体" %}会变为不可用：一台无响应的电表或电池不会影响逆变器的传感器。Home Assistant 不会一直显示最后已知的读数并当作当前值。

## 已知限制

- 逆变器有哪些设置取决于具体安装。储能设置需要电池，输出设置需要逆变器已启用它们；缺失的部分不会被添加。
- SolarEdge 没有公开控制寄存器的文档，而且并非每个固件都以相同方式暴露它们。某个设置的作用由逆变器决定，它会拒绝不接受的数据。
- 在 Home Assistant 运行期间接入或断开的电表或电池，最多需要 15 分钟才会出现或消失，因为询问逆变器连接情况就是这个频率。识别到变化会重新加载集成，因此其实体会短暂不可用。如果你等不及，自己重新加载会更快。
- Modbus 只提供逆变器自身测量的数据。每个优化器或每块太阳能板的数据只能通过 SolarEdge 的云服务获取，[SolarEdge](/home-assistant/integrations/solaredge/) 集成使用的就是它。
- **Storage state of charge（储能电量状态）**传感器在启动时确定。如果当时电池读数恰好为 0%，则与没有电池的逆变器无法区分，因此不会添加该传感器。等电池充过电后重新加载集成即可添加它。
- 逆变器同时接受的 Modbus TCP 连接数量有限。如果网络上的另一个系统已经在轮询逆变器，Home Assistant 可能无法连接。

## 故障排除

{% details "The inverter cannot be reached" %}

### 症状：设置失败，或实体停止更新

设置集成超时，或者一个原本正常工作的条目变为不可用并一直如此。

#### 描述

集成轮询的地址上没有任何东西应答。逆变器可能已断开网络，其上的 Modbus 可能已被关闭，或者另一个系统可能占用了它需要的连接。

#### 解决方法

1. 确保逆变器已通电并且在你的网络上可访问，例如在路由器中查找它。
2. 检查逆变器上的 Modbus TCP 是否仍然启用。逆变器固件更新或安装人员的到访可能会再次将其关闭。
3. 检查端口。大多数 SolarEdge 逆变器使用 `1502`；此处报告的较旧的 SE4000-ER-01-NED 和 SE3000H-RW000NNN2 型号使用 `502`。Modbus 设备通常使用 `502`。
4. 检查是否有另一个系统已经在轮询逆变器，并在测试期间将其停止。

在 RS485 连接上，对照逆变器的设置检查波特率和设备 ID，并确认其 RS485 端口使用的是 SunSpec 协议，而不是在与 SolarEdge 记录仪通信。

{% enddetails %}

{% details "Setup says the device does not answer as a SolarEdge inverter" %}

### 症状：表单报告该设备不是 SolarEdge 逆变器

设置在该地址上连接到了某个设备，然后报告它不是 SolarEdge 逆变器。

#### 描述

该地址和设备 ID 上有设备应答，但它没有将自己标识为 SolarEdge 逆变器。你网络上的另一个 Modbus 设备同样可能应答。

#### 解决方法

1. 检查设备 ID，SolarEdge 逆变器上为 `1`。同一地址上的另一个 Modbus 设备可能以不同的 ID 应答。
2. 检查主机是否属于逆变器，而不是属于另一个接管了其地址的设备。

{% enddetails %}

{% details "Setup says this is a different inverter" %}

### 症状：重新配置时报告这是另一台逆变器

重新配置条目或重新设置条目时，报告应答的逆变器不是该条目所属的那台。

#### 描述

Home Assistant 通过序列号而不是地址来识别你的逆变器。此消息意味着该地址现在属于另一台逆变器，通常是因为地址在你的网络上被重新分配了。

#### 解决方法

1. 查找逆变器当前的地址，并顺便为它设置一个固定地址。
2. 在集成条目上选择 **Reconfigure（重新配置）**并输入新地址。

{% enddetails %}

{% details "The inverter has a battery, but there is no battery device" %}

### 症状：连接了电池，但没有出现电池设备

逆变器连接了电池，但 Home Assistant 没有为它显示电池设备。

#### 描述

并非每台逆变器都通过 Modbus 提供其电池寄存器。一些 Home Hub 逆变器无论连接了什么都将这些寄存器保留给自己，对此没有可配置的解决办法。

#### 解决方法

1. 检查逆变器是否有 **Storage state of charge（储能电量状态）**传感器。这是[储能电量状态](#storage-state-of-charge)下描述的回退方案，而电量状态就是这类逆变器报告的全部电池信息。
2. 如果该传感器也缺失，检查集成启动时电池是否为 0%。等电池充过电后重新加载集成。
3. 否则，询问你的安装人员逆变器是否可以运行支持 IEEE 1547-2018 的电网配置文件，这会使这些寄存器可用。

{% enddetails %}

### 查看逆变器报告的内容
该集成的诊断信息包含逆变器报告的关于自身以及所连接硬件（包括电表和电池）的全部内容，无论是否有对应的实体。要下载诊断信息，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，选择该集成，然后使用 {% icon "mdi:dots-vertical" %} > **Download diagnostics**。序列号会被隐去。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}

Modbus TCP 设置在逆变器上保持启用状态。如果没有其他用途，您可以在逆变器自身的设置中将其关闭。
