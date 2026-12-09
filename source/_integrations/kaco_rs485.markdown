---
description: 关于如何通过 RS485 将 KACO Powador 太阳能逆变器与 Home Assistant 集成的说明。
ha_release: 2026.11
ha_domain: kaco_rs485
---

**KACO RS485** {% term integration %}（集成）通过 RS485 串行总线将 Home Assistant 连接到 [KACO new energy](https://kaco-newenergy.com/) Powador 太阳能逆变器，并显示它们的发电情况。这些逆变器没有网络端口，也没有云服务，因此串行总线是读取它们数据的唯一途径。

最多可有 32 台逆变器共享一条总线，并且它们会被一起设置。

## 使用场景

这一代 Powador 逆变器早于网络连接技术。如果没有串行总线，查看它们发电情况的唯一方法就是走到每台逆变器前读取其显示屏。KACO RS485 集成为你读取总线：它将每台逆变器的发电量显示在能源（Energy）仪表盘上，让你在有盈余时运行电器，并在逆变器停止发电的当天通知你。

## 支持的设备

使用 KACO 串行协议的 KACO Powador xi 逆变器。该集成是针对 Powador 6400xi 和 8000xi 开发的。其他 xi 型号，如 2500xi、3600xi、4200xi 和 5000xi，预计也能正常工作。

较新的 KACO 逆变器，包括 blueplanet、TL3 和 NX3 系列，在同一条线路上使用不同的协议。本集成不支持它们；请改用 [KACO Modbus](/home-assistant/integrations/kaco_modbus/) 集成。如果在设置过程中只有这些设备应答，Home Assistant 会报告它们所在的地址。如果它们与受支持的逆变器共享一条总线，它们将被静默跳过。

## 前提条件

- 逆变器与 Home Assistant 之间的 RS485 连接。可以是插入运行 Home Assistant 的机器上的 USB RS485 适配器，也可以是配置为串行代理的 [ESPHome](/home-assistant/integrations/esphome/) 设备，这样逆变器可以位于网络中的其他位置。
- 每台逆变器都需要在 1 到 32 范围内有自己独立的地址。该地址在逆变器本身的显示屏菜单中的 **Inverter address**（逆变器地址）下设置。
  - 对于同时提供 RS232 和 RS485 的逆变器，必须先将 **Interface**（接口）菜单项设置为 RS485。
  - 不要将其与 **Sym-Bus** 地址混淆，后者是同一菜单中的另一项设置，编号同样为 1 到 32，用于逆变器之间的相位平衡。设置该项在此处没有任何作用。
- 不得有其他设备轮询该总线。RS485 只允许一个控制器，第二个控制器会破坏所有设备的通信。如果你连接了 KACO 数据记录器（例如 Powador-proLOG），请先断开该控制器。

{% include integrations/config_flow.md %}

Home Assistant 会要求提供串行端口，然后扫描总线上的逆变器。扫描会检查全部 32 个地址，因此在逆变器较少的总线上需要一些时间：每个没有连接设备的地址都会消耗一次应答超时。

{% note %}
这些逆变器由其太阳能板供电。黄昏之后，它们会完全停止应答，因此请在白天进行设置。
{% endnote %}

{% configuration_basic %}
Port:
  description: "逆变器所连接的串行端口。列表中显示 Home Assistant 检测到的端口，包括 USB 适配器和 ESPHome 串行代理。"
{% endconfiguration_basic %}

扫描发现的每台逆变器都会被添加。若要排除某台逆变器，请在设置完成后禁用其设备，这也会将其从轮询周期中移除。

## 支持的功能

总线上的每台逆变器都会成为独立的设备，以其报告的型号和地址命名，例如 **KACO Powador 6400xi (1)**。

### 传感器

- **AC power（交流功率）**：逆变器当前馈入电网的功率。
- **DC power（直流功率）**：来自太阳能板的功率。
- **Temperature（温度）**：逆变器内部温度。
- **Daily yield（日发电量）**：自午夜以来产生的电能，单位为瓦时。这是应添加到[能源仪表盘](/home-assistant/docs/energy/)的数据；参见下文的[将发电量添加到能源仪表盘](#add-production-to-the-energy-dashboard)。
- **Total yield（总发电量）**：逆变器整个生命周期的电能计数器，单位为千瓦时。
- **Daily peak power（日峰值功率）**：今天达到的最高交流功率。
- **Total operating hours（总运行小时数）**：逆变器整个生命周期的运行时长。
- **Status（状态）**：逆变器当前正在执行的操作，例如 MPP 跟踪、等待，或其某种故障状态。

以下传感器[默认禁用](/home-assistant/docs/configuration/customizing-devices/#disabling-or-enabling-an-entity)：

- **AC voltage（交流电压）** 和 **AC current（交流电流）**：在电网侧测量。
- **DC voltage（直流电压）** 和 **DC current（直流电流）**：在太阳能板侧测量。
- **Daily operating hours（日运行小时数）**：逆变器今天的运行时长。

### 二进制传感器

- **Fault（故障）**：当逆变器报告其某种故障状态（如电网故障或过温关机）时开启。等待或夜间关机等正常操作状态不会使其开启。

## 示例

### 在逆变器跳闸时获得通知

要在 UI 中创建此自动化：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %} 并选择 **Create automation**（创建自动化）> **Create new automation**（创建新自动化）。
2. 为你逆变器的 **Fault**（故障）二进制传感器添加一个状态触发器，条件是变为 `on`，这表示出现故障。
3. 添加一个通知动作，选择你的通知目标，并输入消息。可用选项请参见[通知动作](/home-assistant/integrations/notify/#list-of-actions)。
4. 保存自动化。

如果你使用 YAML 管理自动化，可以选择将以下示例添加到 `configuration.yaml` 中。请将两个逆变器实体 ID 和 `notify.my_device` 替换为你自己的。

{% raw %}

```yaml
automation:
  - alias: "Notify when a KACO inverter trips"
    triggers:
      - trigger: state
        entity_id: binary_sensor.kaco_powador_6400xi_1_fault
        to: "on"
    actions:
      - action: notify.send_message
        target:
          entity_id: notify.my_device
        data:
          message: "{{ trigger.to_state.name }}: {{ state_translated('sensor.kaco_powador_6400xi_1_status') }}"
```

{% endraw %}

### 将发电量添加到能源仪表盘

按照[集成你的太阳能板](/home-assistant/docs/energy/solar-panels/)的说明，将每台逆变器的 **Daily yield**（日发电量）添加为太阳能发电来源。

请使用 **Daily yield**（日发电量）而不是 **Total yield**（总发电量）。两者都是从逆变器本身读取的电能计数器，因此都不需要黎曼求和，但它们的分辨率相差一千倍。日发电量以瓦时为单位报告。总发电量以不带小数的整千瓦时为单位报告，因此在 6400xi 上，它大约每小时的充足日照才前进一次，这会将仪表盘的每小时柱状图量化为 1 kWh，并使早晨的爬升曲线变得平缓。

总发电量确实能在 Home Assistant 宕机后保留数据，而日计数器会丢失 Home Assistant 错过的任何一天的数据。如果这对你来说比日内分辨率更重要，请改用总发电量。

## 数据更新

**KACO RS485** {% term integration %}（集成）会在每个轮询周期结束后等待约 30 秒再开始下一个周期。每个周期会{% term polling polls %}到期需要读取的已启用逆变器，一次一台。因此读取之间的时间间隔也取决于周期所需的时间。停止响应的逆变器会被较低频率地轮询。

请求之间包含一秒的停顿，包括逆变器之间，以避免干扰应答。响应时间、超时和重试都会增加周期时长。禁用一台逆变器会将其从轮询中移除，并缩短其余设备的周期。

## 已知限制

这些逆变器不报告序列号，因此 Home Assistant 通过其串行端口来标识总线。这意味着：

- 同一端口只能添加一次。
- 如果适配器或代理发生更改，你必须移除该集成并重新添加。本地 USB 适配器通过其稳定的 `/dev/serial/by-id` 路径存储，因此将其重新插入不同的插槽没有问题。
- 只有设置期间发现的逆变器会被轮询。如果你向总线添加逆变器或更改逆变器的地址，请移除该集成并重新添加。

无法从 Home Assistant 更改逆变器设置。该集成只读取。

## 故障排除

如果你报告问题，请附上[诊断](/home-assistant/integrations/diagnostics/)下载文件。其中包含串行端口、逆变器列表以及每台逆变器的最后一次读数。

### 设置期间没有逆变器应答

1. 检查一天中的时间。这些逆变器在黄昏后完全静默，在阳光重新照射到太阳能板之前不会应答任何请求。
2. 检查 A 和 B 线是否接反，这是最常见的接线故障，也会产生同样的静默。
3. 检查每台逆变器是否在其显示屏菜单中设置了地址。
4. 断开同一总线上的任何数据记录器。两个控制器无法共享该总线。

### 一台逆变器不可用而其他逆变器正常

该逆变器停止应答轮询。夜间出现这种情况是正常的，它会在早晨自行恢复。在白天，请检查其地址是否仍然设置且唯一：两台共享同一地址的逆变器会互相干扰应答，导致两者都无法被可靠读取。

### 无法打开端口

对于 USB 适配器，请检查它是否仍然插着。对于 ESPHome 串行代理，请检查设备是否在线。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
