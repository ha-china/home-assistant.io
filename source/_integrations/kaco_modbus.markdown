---
description: 通过 Modbus TCP 将 KACO 太阳能逆变器与 Home Assistant 集成的说明。
ha_release: '2026.10'
ha_domain: kaco_modbus
---

**KACO Modbus** {% term integration "integration 集成" %} 将 Home Assistant 连接到
[KACO new energy](https://kaco-newenergy.com/) 太阳能逆变器，并显示其发电情况。
逆变器通过您的本地网络直接读取，因此无需云账户或制造商门户。

## 支持的设备

通过 Modbus TCP 提供 SunSpec 的 KACO 逆变器，涵盖当前的三相产品系列，包括 NX3、TL3 和 NH3 系列。

## 前提条件

- 逆变器需要通过其以太网端口与 Home Assistant 建立网络连接。
- 需要在逆变器上启用 Modbus TCP。这是逆变器本身的一项设置，可以通过其显示屏或 Web 界面访问，通常位于 SunSpec 或 Modbus 协议设置中。
- 逆变器一次只接受一个 Modbus 连接，因此任何其他通过 Modbus 轮询它的程序都需要先停止。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "逆变器的主机名或 IP 地址。"
Port:
  description: "要连接的 Modbus TCP 端口。除非已更改，KACO 逆变器使用 `502`。"
Modbus unit ID:
  description: "逆变器的 Modbus 单元 ID，也称为其设备地址。除非逆变器通过 RS485 转 TCP 网关访问（此时需要使用在该网关上配置的地址），否则请保持为 `1`。"
{% endconfiguration_basic %}

如果逆变器的 Modbus 单元 ID 发生变化，请前往 {% my integrations title="**Settings** > **Devices & services**" %}，打开集成卡片上的三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **Reconfigure**。

## 支持的功能

### 传感器

- **AC power（交流功率）**：逆变器当前馈入电网的功率。
- **AC current（交流电流）**：逆变器正在输出的电流，涵盖所有相。
- **DC power（直流功率）**：来自太阳能电池板、转换前的功率。
- **Total energy produced（总发电量）**：逆变器的生命周期电能计数器。按照[集成您的太阳能电池板](/home-assistant/docs/energy/solar-panels/)中的说明，将其作为太阳能发电来源添加到[能源仪表盘](/home-assistant/docs/energy/)。
- **Temperature（温度）**：逆变器机柜内的温度。
- **Operating state（运行状态）**：**Off（关闭）**、**Asleep（休眠）**、**Starting up（启动中）**、**Producing（发电中）**、**Throttled（受限）**、**Shutting down（关机中）**、**Fault（故障）**或 **Standby（待机）**。在自动化中，请使用底层值，例如 **Shutting down** 对应 `shutting_down`。

以下传感器默认禁用：

- **Apparent power（视在功率）**、**Reactive power（无功功率）**和 **Power factor（功率因数）**：逆变器输出与电网的关系。
- **Grid frequency（电网频率）**：其馈入电网的频率。
- **DC voltage（直流电压）**和 **DC current（直流电流）**：来自电池板的输入。
- **Voltage L1**、**Voltage L2**、**Voltage L3**：每相的相电压。线电压不可用。
- **Current L1**、**Current L2**、**Current L3**：每相的电流。

当逆变器处于休眠状态时，它会停止测量，因此 **Temperature**、**Power factor**、**Grid frequency** 以及各相电压在夜间会显示为未知。真正为零的读数（例如 **AC power**）仍会报告为零。

### MPP 追踪器

逆变器中的每个最大功率点（MPP）追踪器都有自己的设备：**MPPT 1**、**MPPT 2** 等。MPP 追踪器是一个直流输入，通常连接着自己的一串太阳能电池板。这些设备是逆变器的子设备。它们的传感器以其命名；例如 **MPPT 1 DC power**。

- **DC power**：此输入上的输入功率。
- **DC voltage** 和 **DC current**：此输入上的电压和电流。
  [默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

各 MPP 追踪器的 **DC power** 之和等于逆变器的 **DC power**。不通过 SunSpec 报告其 MPP 追踪器的逆变器不会生成这些设备。

## 数据更新

**KACO Modbus** {% term integration "integration 集成" %} 每 30 秒{% term polling "polling 轮询" %}一次逆变器。

## 已知限制

仅支持提供 Modbus TCP 的逆变器。仅提供制造商串口协议的 KACO 逆变器无法与此集成一起使用。

## 诊断

诊断下载包含逆变器的原始寄存器映射，可以帮助开发人员在没有硬件的情况下重现问题。序列号会被隐去。报告问题时请附上下载的文件。更多信息，请参阅[下载诊断](/home-assistant/docs/configuration/troubleshooting/#download-diagnostics)。

## 移除集成

此集成遵循标准的集成移除流程。之后在逆变器上禁用 Modbus TCP 是可选的。

{% include integrations/remove_device_service.md %}
