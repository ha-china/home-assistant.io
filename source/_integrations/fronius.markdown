---
description: 将 Fronius SolarAPI 设备连接到 Home Assistant 的说明。
ha_release: 0.96
ha_domain: fronius
related:
  - docs: /integrations/modbus/
    title: Modbus
---

**Fronius** {% term integration %} 集成会轮询 [Fronius](https://www.fronius.com/) 太阳能逆变器或数据记录器，以获取 Fronius SolarNet 系统的详细信息，并将其集成到您的 Home Assistant 安装中。

## 支持的设备

该集成支持所有内置 Datamanager 或外置“Datalogger Web”并提供 `v0` 或 `v1` 版本 Fronius SolarAPI（JSON）接口的逆变器。其中包括：

- Agilo
- Eco
- Galvo
- Gen24
- IG Plus
- Primo
- Symo
- Symo Hybrid
- Tauro
- Verto (Plus) 

连接到这些逆变器或数据记录器的设备同样受支持。

- 电能表（Fronius Smart Meter 或连接到逆变器的 S0 电表）
- Ohmpilot
- 储能系统

## 前提条件

您应该为 Fronius 设备设置静态 IP 或分配静态 DHCP 租约，或者如果您的网络已相应配置，也可以通过本地 DNS 名称访问它。

{% note %}
对于 Gen24 设备（出厂固件 >= 1.14.1），请确保在逆变器的 Web 界面中激活“Solar API”。对于较旧的设备，Solar API 默认应已启用。
{% endnote %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "设备的主机名或 IP 地址。"
    required: true
    type: string
Modbus port:
    description: "设备 Modbus TCP 接口的端口。仅在设备上启用了 Modbus 时使用，参见 [Modbus TCP](#modbus-tcp)。默认值为 `502`。"
    required: false
    type: integer
Revert the power and battery limits if Home Assistant stops:
    description: "当逆变器停止收到 Home Assistant 的限制时，是否应放弃由 Home Assistant 设置的功率和电池限制，参见 [回退到逆变器自身设置](#falling-back-to-the-inverters-own-settings)。默认关闭。"
    required: false
    type: boolean
{% endconfiguration_basic %}

## 监控的数据

每个设备都会向 Home Assistant 添加一组传感器。

- SolarNet 设备
  
  - Logger 信息

    关于 Fronius 数据记录器的一般信息。在“Gen24”设备上不可用。
    每小时更新一次。

    - 序列号、软件和硬件平台
    - 数据记录器设置中配置的当前用电和上网电价以及 CO₂ 系数

  - Power flow

    SolarNet 系统的累计数据。
    每 10 秒更新一次。

    - 当天、当年产生的电能以及总发电量
    - 上网功率（正值）或从电网取电功率（负值）
    - 作为发电方的负载功率（正值）或作为用电方的负载功率（负值）
    - 电池充电功率（正值）或放电功率（负值）
    - 电池是否处于待机状态（适用于带电池的 Gen24 设备）
    - 系统当前是否在电网停电期间提供备用电源（适用于配置了备用电源的 Gen24、Tauro 和 Verto 设备）
    - 光伏发电量
    - 当前自发自用比例
    - 当前自给自足比例

- 逆变器

  单个逆变器当天、当年（Gen24 设备不提供）和总发电量，以及功率、电流、电压、频率和状态。
  每分钟更新一次。

- 电表

  关于功率、电流和电压的详细信息（如果支持），并按相拆分。
  每分钟更新一次。

- Ohmpilot

  关于您的 Ohmpilot 的电能、功率和温度的详细信息。
  每分钟更新一次。

- 储能系统

  关于已安装电池的电流、电压、状态、循环次数、容量等的详细信息。
  每分钟更新一次。

当某个端点未正确响应时，更新间隔将增加到 10 分钟（power flow 为 3 分钟），直到再次收到有效数据。这减少了使用夜间模式（在无光伏发电时关机）的 Fronius 设备的请求数量。

## Modbus TCP

大多数 Fronius 设备还提供使用 [SunSpec](https://sunspec.org/) 信息模型的 Modbus TCP 接口。它公开了 Solar API 不提供的每串（MPP 跟踪器）数据，因此在可用时集成会额外读取这些数据。

Modbus 是可选的。如果未启用，或逆变器已断电，则不会创建任何 Modbus 实体，集成的其余部分不受影响。集成每小时会重新检查一次，因此一旦设备响应，实体会自行出现。

要在设备的 Web 界面上启用它：

- Gen24、Tauro 和 Verto：进入 **Communication** > **Modbus** 并打开 Modbus TCP 服务器。
- 带 Datamanager 的设备：进入 **Settings** > **Modbus** 并将 **Data output via Modbus** 设置为 **TCP**。一个 Datamanager 为其 SolarNet 环中的所有逆变器服务。

{% note %}
保持数据格式设置（**float** 或 **int + SF**）不变。集成会自动检测它。
{% endnote %}

这些实体按逆变器添加，并每分钟更新一次：

- 每个 MPP 跟踪器对应 `MPPT <n> DC power` 和 `MPPT <n> energy`。
- 每个 MPP 跟踪器对应 `MPPT <n> DC current` 和 `MPPT <n> DC voltage`。[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。
- `PV energy total`：仅来自光伏组串的累计发电量。这是否为直流测量取决于设备，见下文。
- `Battery charging energy total` 和 `Battery discharging energy total`：适用于将电池作为专用 MPP 跟踪器公开的混合逆变器，例如带电池的 Gen24。

`MPPT <n> DC power` 在所有测试过的设备上都是直流测量，并且等于 `MPPT <n> DC current` 乘以 `MPPT <n> DC voltage`。

`MPPT <n> energy` 在不同设备之间并不一致，因此其名称未声明是哪一侧。Gen24 报告每串的累计发电量，这是一个直流值，因此比交流计数器 `Total energy` 高出几个百分点。SnapINverter 则报告与 `Total energy` 相同的值，因此 `PV energy total` 与它完全一致，而不是额外增加。在您自己的系统上比较这两个实体，即可看出逆变器提供的是哪一种。

### 通过 Modbus 控制逆变器

Modbus 是唯一允许 Home Assistant 更改逆变器设置（settings）的接口；Solar API 是只读的。这些设定点（setpoint）以 `number` 实体的形式添加，并显示在逆变器设备页面的 **Configuration** 下：

- `AC power limit`：限制逆变器交流输出的功率，以其标称输出功率的百分比表示。这_不是_上网限制。逆变器输出的所有功率都计入其中，无论是用于家庭内部还是输出到电网。
- `Battery charge power limit` 和 `Battery discharge power limit`：限制电池充电或放电的最大速率，以其最大速率的百分比表示。负值会反转方向并强制电池，参见[强制电池充电或放电](#forcing-the-battery-to-charge-or-discharge)。
- `Battery minimum reserve`：电池不会放电低于的荷电状态。

`AC power limit`、`Battery charge power limit` 和 `Battery discharge power limit` 设定点各有一个用于开启和关闭限制的 `switch`：`AC power limiting`、`Battery charge power limiting` 和 `Battery discharge power limiting`。`Battery grid charging` 是一个单独的开关，用于允许或阻止从电网为电池充电。

{% warning %}
**Dynamic power reduction**（动态功率降低）用于实现与电网运营商约定的上网上限，因为它在并网点进行测量。`AC power limit` 无法做到这一点，因为它只知道逆变器自身的输出。如果 Modbus 的优先级高于 **Dynamic power reduction**，将 `AC power limit` 保持开启在 `100 %` 会覆盖该上限，这可能使安装超出电网运营商允许的范围。
{% endwarning %}

{% important %}
必须先在设备上允许写入。进入 **Communication** > **Modbus**（Gen24、Tauro 和 Verto）或 **Settings** > **Modbus**（Datamanager），并打开 **Inverter control via Modbus**。

在此之前，逆变器会拒绝所有写入，集成不会创建任何控制实体，而不是创建使用时会失败的实体。开启后，请重新加载集成。
{% endimportant %}

设定点仅在其开关开启时生效。在开关关闭时设置值会将其存储在逆变器上但不应用，之后打开开关则会应用存储的值，这也是 Fronius 文档中说明的顺序。

将限制**关闭**并不会解除它。逆变器会将控制权交还给其优先级列表中的下一个来源，而该来源可能会施加自己的限制，例如 **Dynamic power reduction**。要覆盖此类来源，请保持限制**开启**并将其设置为 `100 %`。这是一个不受限制运行的主动指令，而关闭则意味着“由其他人决定”。

由逆变器决定哪个控制来源获胜。如果 **IO control** 或 **Dynamic power reduction** 在 DNO Editor 中的优先级高于 Modbus，逆变器可能会拒绝或忽略 Home Assistant 发送的内容。

根据逆变器的固件，低于 `10 %` 的 `AC power limit` 可能会强制逆变器进入待机状态，完全停止上网而不是限流。

在混合逆变器上，`AC power limit` 不会限制电池**充电**。充电不是交流输出。多余的光伏功率会进入电池而不是被浪费，这使得该限制适用于削峰。**放电**则计入其中，因为该功率以交流形式离开逆变器。

#### 回退到逆变器自身设置

设定点会一直保留在逆变器上，直到被更改，包括 Home Assistant 关机或不可达期间。移除集成也会将其留在那里，没有任何东西会将其收回。要让逆变器自行恢复，请开启 **Revert the power and battery limits if Home Assistant stops**。该选项在设置集成时提供，之后可以更改：进入 **Settings** > **Devices & services** > **Fronius**，选择条目旁边的三个点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **Reconfigure**。

逆变器会在最后一次收到这些限制一小时后放弃 `AC power limit`、`Battery charge power limit` 和 `Battery discharge power limit`，并将控制权交还给其自身的优先级列表。Home Assistant 每 15 分钟重新发送一次生效的限制，因此只有当 Home Assistant 真正停止时，这一小时才会到期——重启或短暂中断有充足的余量。被保持在 `30 %` 的逆变器会在 Home Assistant 停止发送更新一小时后不受限制地运行。

这仅适用于这三个限制。无论 Home Assistant 发生什么，`Battery minimum reserve` 和 `Battery grid charging` 都会保持其值。

#### 电池限制是功率，而不是充电水平

`Battery charge power limit` 限制的是充电_功率_。它不是“充到 80 %”的设置。逆变器完全不通过 Modbus 公开最大荷电状态；只有最小预留量。

可以改为使用电池的荷电状态传感器和充电功率限制，构建一个充电上限自动化：

```yaml
automation:
  - alias: "Stop charging the battery at 80%"
    triggers:
      - trigger: numeric_state
        entity_id: sensor.byd_battery_box_premium_hv_state_of_charge
        above: 80
    actions:
      - action: number.set_value
        target:
          entity_id: number.gen24_battery_charge_power_limit
        data:
          value: 0
  - alias: "Allow charging the battery again below 75%"
    triggers:
      - trigger: numeric_state
        entity_id: sensor.byd_battery_box_premium_hv_state_of_charge
        below: 75
    actions:
      - action: number.set_value
        target:
          entity_id: number.gen24_battery_charge_power_limit
        data:
          value: 100
```

`Battery charge power limiting` 必须开启才能生效。放电由其自身的设定点限制，因此当充电被保持在 `0 %` 时，电池仍可为房屋供电。如果 Home Assistant 停止运行，逆变器会保留最后的设定点和开关状态，直到您再次更改它们，除非 **Revert the power and battery limits if Home Assistant stops** 已开启。参见[回退到逆变器自身设置](#falling-back-to-the-inverters-own-settings)。

#### 强制电池充电或放电

电池限制的范围从 `-100 %` 到 `100 %`，负值会反转方向：它设置的是相反方向的_最小_速率，而不是最大值。`Battery discharge power limit` 为 `-100 %` 会使电池以全速率**充电**，而 `Battery charge power limit` 为 `-50 %` 会使电池至少以其速率的一半**放电**，如果房屋需要且放电限制允许则更多。这是 Fronius 文档中说明的强制电池的方式，也是其他写入这些寄存器的工具所采用的方式。

- 限制仅在其开关开启时生效：强制充电使用 `Battery discharge power limiting`，强制放电使用 `Battery charge power limiting`。
- 在 `Battery grid charging` 开启时，负的放电限制会以至少该速率充电，使用电网或（如果可用）光伏功率。关闭时，强制充电只能使用光伏功率。逆变器还必须在其自身设置中允许电网充电，在 GEN24 上位于 **Device configuration** > **Components** > **Battery**：只有两者都开启时，它才会从电网充电。根据您的型号和固件版本，此设置可能需要技术人员登录，因此您的安装商可能需要启用它。
- 在两个限制都开启时，充电限制加上放电限制不得低于 `0 %`。逆变器会拒绝任何其他情况，包括两个限制同时为负，Home Assistant 会在发送之前拒绝此类更改并报错。例如，在 `Battery charge power limit` 为 `40 %` 开启时，`-100 %` 的放电限制会被拒绝，而 `-40 %` 将强制以 `40 %` 充电。
- 强制会替换它所使用的限制的值。如果该限制之前被设置为其他值，之后请自行将其改回。

要在便宜的夜间电价期间从电网为电池充电，需在逆变器上允许电网充电（见上文）且 `Battery charge power limiting` 关闭或为 `100 %`：

```yaml
automation:
  - alias: "Charge the battery from the grid at night"
    triggers:
      - trigger: time
        at: "02:00:00"
    actions:
      - action: number.set_value
        target:
          entity_id: number.gen24_battery_discharge_power_limit
        data:
          value: -100
      - action: switch.turn_on
        target:
          entity_id:
            - switch.gen24_battery_discharge_power_limiting
            - switch.gen24_battery_grid_charging
  - alias: "Stop charging the battery from the grid in the morning"
    triggers:
      - trigger: time
        at: "06:00:00"
    actions:
      - action: number.set_value
        target:
          entity_id: number.gen24_battery_discharge_power_limit
        data:
          value: 100
      - action: switch.turn_off
        target:
          entity_id:
            - switch.gen24_battery_discharge_power_limiting
            - switch.gen24_battery_grid_charging
```

如果充电限制较低且开启，`-100 %` 会被拒绝，因为两个限制相加会低于 `0 %`。这包括上面的充电上限示例，它将充电限制保持在 `0 %`，因此这两个示例不能不加修改地组合使用：要么在夜间关闭 `Battery charge power limiting`，要么以不超过充电限制的值进行强制，例如在充电限制为 `40 %` 时使用 `-40 %`。

除非 **Revert the power and battery limits if Home Assistant stops** 已开启，否则如果 Home Assistant 停止运行，强制充电会保留在逆变器上，因此电池会继续从电网充电，直到限制再次被更改。参见[回退到逆变器自身设置](#falling-back-to-the-inverters-own-settings)。

## 能源仪表盘

推荐的[能源仪表盘](/home-assistant/docs/energy/)配置：

- 对于 _"Solar production"_：
  - 如果逆变器未连接电池：添加每个逆变器的 `Energy total` 实体。
  - 如果逆变器连接了电池：对 `SolarNet Power photovoltaics` 实体使用 [Riemann sum](/home-assistant/integrations/integration/)。
- _"Battery systems"_ 的电能值不受 Solar API 直接支持。使用 [Riemann sum](/home-assistant/integrations/integration/) 将 `SolarNet Power battery charge` 和 `SolarNet Power battery discharge` 积分为电能值（kWh）。
- 对于 _"Devices"_，使用 Ohmpilot 的 `Energy consumed` 实体。

{% important %}
对于 _"Solar production"_，优先使用逆变器的 `Energy total`。这是您可以使用或出售的交流电能。

在设备报告每串发电量的情况下，`PV energy total` 是面板在逆变器转换损耗之前输出的电量，因此读数会高出几个百分点。在不报告的情况下，它与 `Energy total` 是相同的值，不会额外增加。无论哪种情况，都应使用交流值。

`Battery charging energy total` 和 `Battery discharging energy total` 是在电池处测量的直流值。它们是从设备读取的计数器，而不是随时间积分的值，因此不会漂移，也不受 Home Assistant 重启的影响。出于同样的原因，它们与 `SolarNet Power battery charge` 和 `SolarNet Power battery discharge` 的 Riemann sum 并不完全一致。
{% endimportant %}

与 Fronius 设备集成的电能表可以安装（和配置）在两种不同的安装位置：_“上网路径”_（并网点）或_“用电路径”_。

### 上网路径电表

电表位于上网路径时推荐的能源仪表盘配置：

- 对于 _"Grid consumption"_，使用电表的 `Energy real consumed` 实体。
- 对于 _"Return to grid"_，使用电表的 `Energy real produced` 实体。

### 用电路径电表

电表位于用电路径时推荐的能源仪表盘配置：

1. 使用 [Riemann sum](/home-assistant/integrations/integration/) 将 `SolarNet Power grid import` 和 `SolarNet Power grid export` 实体积分为电能值（Wh 或 kWh）。
2. 在能源仪表盘配置中将这些电能实体用于 `Grid consumption` 和 `Return to grid`。

## 自动化示例

以下 {% term automation %} 会在太阳能发电量越过特定阈值时切换一个开关：

```yaml
description: "Turn on switch when PV power is above 1000 W and turn it off below 50 W."
mode: single
triggers:
  - trigger: state
    entity_id:
      - sensor.solarnet_power_photovoltaics
conditions: []
actions:
  - choose:
      - conditions:
          - condition: numeric_state
            entity_id: sensor.solarnet_power_photovoltaics
            above: 1000
        sequence:
          - action: switch.turn_on
            metadata: {}
            data: {}
            target:
              entity_id: switch.swtest
      - conditions:
          - condition: numeric_state
            entity_id: sensor.solarnet_power_photovoltaics
            below: 50
        sequence:
          - action: switch.turn_off
            metadata: {}
            data: {}
            target:
              entity_id: switch.swtest

```

## 注意

Fronius 经常为其系统中的 datamanager 接口和设备提供固件更新，建议定期检查并应用。此集成依赖于较新固件中存在的功能。

## 已知限制

Solar API 是只读的，因此该集成在设备上更改的所有内容都通过 [Modbus TCP](#modbus-tcp) 进行，并且仅限于 SunSpec 模型公开的内容：输出功率限制以及电池充电、放电和预留设定点。每个设定点都是百分比。Fronius 不公开绝对瓦数设置，也不公开最大荷电状态。

有关 Modbus 寄存器的详细信息，请参阅设备文档或 [Fronius 网站](https://www.fronius.com/)。

## 故障排除

### 无法设置设备

- 确保设备当前未在产生电能时处于节能模式。
- 确保设备已连接到网络，并且可以从 Home Assistant 实例访问。
- 检查设备的设置，确保 **Solar API** 已启用。

### 设置后或重启 Home Assistant 后缺少某些设备

- 确保逆变器当前未在产生电能时处于节能模式——或者等待它们开始产生电能。

### 设置后缺少某些实体

某些数据（如光伏发电量）仅在非零时才由 Fronius 设备提供。
如果在夜间添加集成，可能不会添加提供光伏相关数据的实体。实体将在日出时添加，届时 Fronius 设备开始提供更多数据。

### 没有功率限制或电池设定点

这些是 [Modbus TCP](#modbus-tcp) 下描述的 `number` 实体。

- 检查设备 Web 界面上是否启用了 **Inverter control via Modbus**，位于开启 Modbus TCP 的同一 **Modbus** 设置下。没有它，逆变器会拒绝所有写入，因此集成不会提供这些实体。
- 更改设置后重新加载集成。

### 没有 MPPT、PV 能量或电池能量实体

这些来自设备的 [Modbus TCP](#modbus-tcp) 接口。

- 检查设备 Web 界面上是否启用了 Modbus TCP。
- 检查 Home Assistant 中配置的 Modbus 端口是否与设备匹配。重新配置集成以更改它。
- 确保逆变器未处于节能模式。已断电的逆变器不会响应，实体会在其唤醒后添加。

## 移除集成

可以通过以下步骤移除此集成：

{% include integrations/remove_device_service.md %}
