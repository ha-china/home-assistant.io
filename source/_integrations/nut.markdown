---
description: 在 Home Assistant 中设置 NUT 传感器的说明。
ha_release: 0.34
ha_domain: nut
related:
  - url: https://www.networkupstools.org
    title: Network UPS Tools
---

**Network UPS Tools (NUT)** {% term integration %} 集成允许您通过 [NUT](https://networkupstools.org/) 服务器监控和管理用于电池备份的不间断电源（UPS）、电源分配单元（PDU）或其他类似的电源设备。它让您可以查看状态、接收重要事件的通知，并作为一个或多个此类设备的设备动作执行命令。

此集成无法直接与 UPS 或电源设备通信。
因此，需要一台 NUT 服务器。该集成使用 NUT 协议与
NUT 服务器通信，以获取数据和状态信息。

## 支持的设备

此集成支持与 NUT 兼容的硬件设备。NUT 的硬件兼容性列表可在 [Network
UPS Tools](https://networkupstools.org/) 网站上获取。

## 前提条件

您必须已配置一台 NUT 服务器来监控一台或多台受支持的
电源设备。

无法自动检测 NUT 服务器 IP 地址的
变化。因此，您应该为 NUT 服务器配置静态
IP 地址、通过 DHCP 分配固定的 IP 地址保留，或根据您的网络情况
使用 DNS。

此外，如果需要身份验证，您还需要
用户名和密码才能登录 NUT 服务器。

{% include integrations/config_flow.md %}

设置此集成需要以下信息：

{% configuration_basic %}
Host:
  description: "您的 NUT 服务器的 IP 地址或主机名。"
Port:
  description: "您的 NUT 服务器的网络端口。NUT 服务器的默认端口为 '3493'。"
Username:
  description: "登录您的 NUT 服务器所用的用户名。用户名是可选的。"
Password:
  description: "登录您的 NUT 服务器所用的密码。密码是可选的。"
{% endconfiguration_basic %}

您可以在安装后更新这些设置。为此，请通过
{% my integrations title="**Settings** > **Devices & services**" %} 重新配置 NUT 设备，
选择要更新的 NUT 设备对应的 {% icon "mdi:dots-vertical" %}，
然后选择 **Reconfigure**。

## 支持的功能

{% note %}
此 NUT 集成使用 NUT 协议从 NUT 服务器获取“变量”。
只有您的设备可用的传感器和诊断传感器才会被添加到 Home Assistant 中。
{% endnote %}

{% important %}
为使用按钮和开关，为设备配置的用户名和密码必须在 NUT 服务器上被授予
`instcmds` 权限。如果未指定用户
凭据，按钮和开关将不可用。有关配置信息，请参阅 [NUT 服务器
文档](https://networkupstools.org/documentation.html)。
{% endimportant %}

### 传感器

传感器提供有关 NUT 设备的信息。

以下传感器可能可用：

- **Alarms**：UPS 报警
- **Battery charge (%)**：电池电量
- **Charging status**：电池充电器的状态，可用状态为：`charging`、`discharging`、`floating`、`resting`、`unknown`、`disabled` 和 `off`
- **Input current (A)**：输入电流
- **Input load (%)**：（ePDU）输入上的负载
- **Input voltage (V)**：输入电压
- **Load (%)**：UPS 上的负载
- **Outlet apparent power (VA)**：所有插座的视在功率
- **Outlet current (A)**：所有插座的电流
- **Outlet real power (W)**：所有插座的有功功率
- **Outlet voltage (V)**：所有插座的电压
- **Output phases**：输出相位
- **Output voltage (V)**：输出电压
- **Status**：“Status data”的人类可读版本（见下文）
- **Status data**：UPS 状态

**Status data** 传感器会被转换为一个名为 **Status** 的人类可读虚拟
传感器。

一些电源设备提供关于单个插座的监控信息。以下传感器可能对每个此类插座可用：

- **Outlet NAME current (A)**：指定插座的电流
- **Outlet NAME description**：指定插座的描述
- **Outlet NAME power (VA)**：指定插座的视在功率
- **Outlet NAME real power (W)**：指定插座的有功功率

有关这些传感器报告值的更多信息，可参阅 Network UPS Tools 仓库中关于
[变量名称](https://github.com/networkupstools/nut/blob/master/docs/nut-names.txt)的文档。

### 诊断传感器

诊断传感器提供有关 NUT 设备的附加信息。

{% important %}
为减少 Home Assistant 的存储开销，此集成的大多数诊断传感器默认处于禁用状态。
标有星号 \* 的诊断传感器默认启用。要使用已禁用的
传感器，您需要先启用它们。有关如何操作的说明，请参阅[启用或禁用
实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)
文档。
{% endimportant %}

{% note %}
某些诊断传感器的值在下表和 NUT 的文档中被描述为“opaque by mfg”（由制造商定义的不透明值）。
这意味着传感器返回的值可能因制造商而异。
{% endnote %}

以下诊断传感器可能可用：

- **Ambient humidity (%)**\*：环境相对湿度
- **Ambient humidity status**\*：相对于阈值的环境湿度状态，可用状态为：`good`、`warning-low`、`critical-low`、`warning-high` 和 `critical-high`
- **Ambient temperature (°C)**\*：环境温度
- **Ambient temperature status**\*：相对于阈值的环境温度状态，可用状态为：`good`、`warning-low`、`critical-low`、`warning-high` 和 `critical-high`
- **Apparent power (VA)**：视在功率的当前值
- **Battery alarm threshold**：电池报警阈值
- **Battery capacity (Ah)**：电池容量
- **Battery chemistry**：电池化学类型（opaque by mfg）
- **Battery current (A)**：电池电流
- **Battery date**：电池安装或上次更换日期（opaque by mfg）
- **Battery manuf date**：电池制造日期（opaque by mfg）
- **Battery runtime (secs)**：设备估算的剩余电池续航时间
- **Battery temperature (°C)**：电池温度
- **Battery voltage (V)**：电池电压
- **Beeper status**：UPS 蜂鸣器状态，可用状态为：`enabled`、`disabled` 和 `muted`
- **Efficiency (%)**：UPS 的效率（输出电流与输入电流之比）
- **External contacts**：UPS 外部接触传感器（opaque by mfg）
- **High battery voltage (V)**：最大电池电压（100% 电量）
- **High voltage transfer (V)**：高电压转换点
- **Input L1 current (A)**：输入 L1 电流
- **Input L1 line frequency (Hz)**：输入 L1 线路频率
- **Input L1 real power (W)**：输入 L1 所有（ePDU）相位有功功率的总和值
- **Input L1-N voltage (V)**：输入 L1-N 电压
- **Input L2 current (A)**：输入 L2 电流
- **Input L2 line frequency (Hz)**：输入 L2 线路频率
- **Input L2 real power (W)**：输入 L2 所有（ePDU）相位有功功率的总和值
- **Input L2-N voltage (V)**：输入 L2-N 电压
- **Input L3 current (A)**：输入 L3 电流
- **Input L3 line frequency (Hz)**：输入 L3 线路频率
- **Input L3-N voltage (V)**：输入 L3-N 电压
- **Input L3 real power (W)**：输入 L3 所有（ePDU）相位有功功率的总和值
- **Input bypass L1 current (A)**：输入旁路 L1 电流
- **Input bypass L1 real power (W)**：输入旁路 L1 的有功功率值
- **Input bypass L1-N voltage (V)**：输入旁路 L1-N 电压
- **Input bypass L2 current (A)**：输入旁路 L2 电流
- **Input bypass L2 real power (W)**：输入旁路 L2 的有功功率值
- **Input bypass L2-N voltage (V)**：输入旁路 L2-N 电压
- **Input bypass L3 current (A)**：输入旁路 L3 电流
- **Input bypass L3 real power (W)**：输入旁路 L3 的有功功率值
- **Input bypass L3-N voltage (V)**：输入旁路 L3-N 电压
- **Input bypass current (A)**：输入旁路电流
- **Input bypass frequency (Hz)**：输入旁路线路频率
- **Input bypass phases**：输入旁路线路相位
- **Input bypass real power (W)**：输入旁路的有功功率值
- **Input bypass voltage (V)**：输入旁路电压
- **Input current status**：相对于阈值的电流状态，可用状态为：`good`、`warning-low`、`critical-low`、`warning-high` 和 `critical-high`
- **Input frequency (Hz)**：输入线路频率
- **Input frequency status**：频率状态，可用状态为：`good` 和 `out-of-range`
- **Input nominal frequency (Hz)**：标称输入线路频率
- **Input phases**：输入线路相位
- **Input power (VA)**：所有（ePDU）相位视在功率的总和值
- **Input power sensitivity**：输入电源灵敏度
- **Input real power (W)**：所有（ePDU）相位有功功率的总和值
- **Input voltage status**：相对于阈值的状态
- **Language**：前面板使用的语言（opaque by mfg）
- **Load reboot timer (secs)**：负载重启前的等待时间
- **Load restart delay (secs)**：重启负载前的等待间隔
- **Load shutdown timer (secs)**：负载关闭前的等待时间
- **Load start timer (secs)**：负载启动前的等待时间
- **Low battery runtime (secs)**：UPS 切换到低电量（LB）时的剩余电池续航时间
- **Low battery setpoint (%)**：UPS 切换到低电量（LB）时的剩余电池电量
- **Low battery voltage (V)**：触发 FSD 状态的最低电池电压
- **Low voltage transfer (V)**：低电压转换点
- **Minimum battery runtime to start (secs)**：断电后 UPS 重启所需的最小电池续航时间
- **Minimum battery to start (%)**：断电后 UPS 重启所需的最小电池电量
- **Nominal battery voltage (V)**：标称电池电压
- **Nominal input voltage (V)**：标称输入电压
- **Nominal output current (A)**：标称输出电流
- **Nominal output frequency (Hz)**：标称输出频率
- **Nominal output power (VA)**：标称输出视在功率
- **Nominal output real power (W)**：标称输出有功功率
- **Nominal output voltage (V)**：标称输出电压
- **Nominal power (VA)**：标称视在功率值
- **Nominal real power (W)**：标称有功功率值
- **Number of bad batteries**：损坏电池组的数量
- **Number of batteries**：内部电池组的数量
- **Output L1 current (A)**：输出 L1 电流
- **Output L1 power percent (%)**：输出 L1 相对于最大负载的视在功率百分比
- **Output L1 real power (W)**：输出 L1 有功功率
- **Output L1-N voltage (V)**：输出 L1-N 电压
- **Output L2 current (A)**：输出 L2 电流
- **Output L2 power percent (%)**：输出 L2 相对于最大负载的视在功率百分比
- **Output L2 real power (W)**：输出 L2 有功功率
- **Output L2-N voltage (V)**：输出 L2-N 电压
- **Output L3 current (A)**：输出 L3 电流
- **Output L3 power percent (%)**：输出 L3 相对于最大负载的视在功率百分比
- **Output L3 real power (W)**：输出 L3 有功功率
- **Output L3-N voltage (V)**：输出 L3-N 电压
- **Output apparent power (VA)**：输出视在功率
- **Output current (A)**：输出电流
- **Output frequency (Hz)**：输出频率
- **Output phases**：输出相位
- **Output real power (W)**：输出有功功率
- **Overload setting (%)**：UPS 切换到过载状态时的负载
- **Real power (W)**：有功功率的当前值
- **Reboot on battery**：UPS 从电池冷启动
- **Self test date**：上次自检的日期（opaque by mfg）
- **Self test interval (secs)**：自检之间的间隔
- **Self test result**：上次自检的结果（opaque by mfg）
- **Shutdown ability**：启用或禁用 UPS 的关机能力
- **Start on ac**：UPS 在通电或重新通电时启动
- **Start on battery**：允许 UPS 从电池启动
- **System identifier**：UPS 系统标识符（opaque by mfg）
- **Total battery current (A)**：电池总电流
- **UPS reboot delay (secs)**：重启 UPS 前的等待间隔
- **UPS shutdown delay (secs)**：使用延迟关机命令后关机的等待间隔
- **UPS temperature (°C)**：UPS 温度
- **UPS type**：UPS 类型（opaque by mfg）
- **Voltage transfer reason**：上次转换到电池的原因（opaque by mfg）
- **Warning battery setpoint (%)**：UPS 切换到“Warning”状态时的电池电量
- **Watchdog status**：UPS 看门狗状态

以下诊断传感器可能对每个单独监控的插座可用：

- **Outlet NAME current status**：指定插座相对于阈值的电流状态

### 按钮

此 NUT 集成将为您的设备可用的 NUT 服务器命令添加按钮。

以下按钮对每个可开关的插座可用：

- **Power cycle outlet NAME**：对指定插座执行电源循环

### 开关

此 NUT 集成将为您的设备可用的 NUT 服务器命令添加开关。

以下开关对每个可开关的插座可用：

- **Power outlet NAME**：打开/关闭指定插座的电源

## 数据更新

此集成使用 {% term polling %} 从 NUT
服务器获取数据。默认轮询间隔为每 60 秒一次。如有需要，您也可以
[定义自定义轮询
间隔](/home-assistant/common-tasks/general/#defining-a-custom-polling-interval)。

## NUT 设备命令

{% important %}
为使用按钮、开关和设备 {% term actions %}，为设备配置的用户名和密码必须在 NUT 服务器上被授予 `instcmds` 权限。如果未指定用户凭据，这些实体和设备动作将不可用。有关配置信息，请参阅 [NUT 服务器文档](https://networkupstools.org/documentation.html)。
{% endimportant %}

Home Assistant 会为每个受支持的无参数 NUT [命令](https://networkupstools.org/docs/user-manual.chunked/apcs03.html)创建一个设备动作。对于受支持的插座命令，您还可以在 UI 中使用开关实体、按钮实体，或在自动化中使用标准的[按钮按下动作](/home-assistant/actions/button.press/)。

## NUT 自动化示例

您可以在 Home Assistant {% term automations %} 中使用 NUT 传感器来响应电源事件，例如 UPS 切换到电池供电，或电池电量降至您选择的水平以下。以下示例首先展示 UI 操作步骤，随后展示相同的 YAML 自动化。

在使用这些示例之前，请确保 NUT 集成已配置，并且您的通知目标可用。这些示例使用 `notify.my_device` 作为移动设备通知目标。请将其替换为您自己的 Home Assistant 设置中使用的通知目标。

{% include docs/paste_yaml_tip.md %}

### 自动化：UPS 切换到电池供电时发送通知

当 UPS 状态传感器变为 **On Battery, Battery Discharging** 时，此自动化会发送通知。

在可视化自动化编辑器中：

- **触发器**：状态改变
  - **实体**：UPS 状态（`sensor.ups_status`）
  - **到**：`On Battery, Battery Discharging`
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：`The UPS lost power and is now on battery.`

{% details "YAML example for notifying when the UPS switches to battery" %}

{% example %}
automation: |
  alias: "Notify when the UPS switches to battery"
  triggers:
    - trigger: state
      entity_id: sensor.ups_status
      to: "On Battery, Battery Discharging"
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The UPS lost power and is now on battery."
{% endexample %}

{% enddetails %}

### 自动化：UPS 电池电量低时发送通知

当 UPS 电池电量降至 25% 以下时，此自动化会发送通知。

在自动化编辑器中：

- **触发器**：数值状态越过阈值
  - **实体**：UPS 电池电量（`sensor.ups_battery_charge`）
  - **低于**：`25`
- **动作**：发送通知消息
  - **目标**：My Device（`notify.my_device`）
  - **消息**：`The UPS battery charge is below 25 percent.`

{% details "YAML example for notifying when the UPS battery is low" %}

{% example %}
automation: |
  alias: "Notify when the UPS battery is low"
  triggers:
    - trigger: numeric_state
      entity_id: sensor.ups_battery_charge
      below: 25
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The UPS battery charge is below 25 percent."
{% endexample %}

{% enddetails %}

## 已知限制

并非所有 NUT 功能都可通过此集成使用。以下是
已知限制：

- 此 NUT 集成仅支持 NUT“变量”和
“命令”的一个子集。
- 此 NUT 集成仅支持读取，而不支持设置 NUT
“变量”。
- 此 NUT 集成不支持需要
参数的 NUT“命令”。

## 故障排除

### 使用 NUT 列出所有变量

NUT 服务器提供关于您的电源设备的“变量”。如果您
对运行 NUT 服务器的系统有命令行访问权限，您
可以使用 `upsc` 命令直接查询 NUT。

以下示例中，NUT 服务器配置了一个名为 `my_ups` 的设备：

```shell
$ upsc my_ups
ups.timer.reboot: 0
battery.voltage: 27.0
ups.firmware.aux: L3 -P
ups.mfr: American Power Conversion
battery.runtime.low: 120
ups.delay.shutdown: 20
ups.load: 19
ups.realpower.nominal: 600
battery.charge.warning: 50
battery.charge.low: 10
ups.vendorid: 051d
ups.timer.shutdown: -1
ups.test.result: No test initiated
ups.firmware: 868.L3 -P.D
battery.mfr.ups.serial: 3B1519X19994
ups.productid: 0002
battery.runtime: 2552
battery.voltage.nominal: 24.0
battery.type: PbAc
ups.mfr.ups.status: OL
ups.model: Back-UPS RS1000G
ups.beeper.status: disabled
battery.charge: 100
input.sensitivity: medium
input.transfer.low: 88
input.transfer.high: 147
input.voltage: 121.0
input.voltage.nominal: 120
input.transfer.reason: input voltage out of range
output.current: 1.10
output.frequency: 60.20
output.voltage: 121.50
output.voltage.nominal: 120
```

### 使用 NUT 列出所有命令

NUT 服务器提供用于控制您的电源设备的命令。如果您
对运行 NUT 服务器的系统有命令行访问权限，您
可以使用 `upscmd -l` 直接查询 NUT 以获取可用的远程命令。

以下示例中，NUT 服务器配置了一个名为 `my_ups` 的设备：

```bash
$ upscmd -l my_ups
Instant commands supported on UPS [my_ups]:
beeper.disable - Disable the UPS beeper
beeper.enable - Enable the UPS beeper
test.battery.start.quick - Start a quick battery test
test.battery.stop - Stop the battery test
```

### 用户凭据和权限

要通过 NUT 集成执行设备动作，您必须在配置中指定用户凭据。这些凭据存储在 `upsd.users` 文件中，该文件是 NUT 服务器配置的一部分。此文件定义了访问 UPS 设备的用户的用户名、密码和权限。

如果未为给定设备指定用户凭据，则不会有任何动作可用。

请确保您指定的用户具有执行所需命令的必要权限。以下是 `upsd.users` 文件中具有命令权限的用户示例：

```text
[my_user]
    password = my_password
    actions = SET
    instcmds = ALL
```

在此示例中，用户 `my_user` 有权执行所有命令（`instcmds = ALL`）。

Home Assistant 无法在不执行动作的情况下判断用户是否可以访问某个特定动作。如果您尝试执行用户没有权限执行的动作，将在运行时抛出异常。

## 移除集成

此集成遵循标准的集成移除流程。无需
额外步骤。

{% include integrations/remove_device_service.md %}
