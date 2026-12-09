---
description: 从 Home Assistant 控制您的 OpenTherm Gateway。
ha_release: 0.81
ha_domain: opentherm_gw
---

**OpenTherm Gateway** {% term integration %} 集成用于从 Home Assistant 控制 [OpenTherm Gateway](https://otgw.tclcode.com/)。

此集成会为每个已配置的网关向 Home Assistant 添加三个设备。该集成的主要控制是一个单独的 `climate` 实体，可以在添加的 `OpenTherm Thermostat` 设备上找到。所有添加的设备都有一组 `sensor` 和 `binary_sensor` 实体，默认情况下处于禁用状态。要启用它们，请按照[启用实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)中的步骤操作。

{% note %}
OpenTherm 协议基于轮询。恒温器会以特定间隔向锅炉发送请求。因此，更改在 Home Assistant 和恒温器之间传播可能需要一些时间。
{% endnote %}

{% include integrations/config_flow.md %}

以下配置选项可用：

{% configuration_basic %}
path or url:
  description: "OpenTherm Gateway 设备的路径，需符合 [PySerial](https://pythonhosted.org/pyserial/url_handlers.html) 支持的格式。如果网关通过串口或 USB 连接，这通常是 `/dev/` 中串口设备的路径；如果通过网络连接，则是 `socket://[IP address]:[port]` 形式的 URL。<br/>示例：`/dev/ttyUSB0`、`socket://192.168.0.250:25238`"
id:
  description: "此 OpenTherm Gateway 的 `gateway_id`。它用于在动作中标识此特定网关，并生成与此网关相关实体的实体 ID。输入的值将被 slug 化，即所有空格和特殊字符都将转换为下划线，并且字符上的重音符号将被移除。<br/>示例：`thermostat`、`living_room`"
{% endconfiguration_basic %}

{% important %}
请确保在 Home Assistant 连接 OpenTherm Gateway 的同时，没有其他设备或应用程序也连接到该网关。这不是受支持的场景，可能会导致意外结果。
{% endimportant %}

{% note %}
在将 `configuration.yaml` 条目导入集成面板时，configuration.yaml 条目中曾支持的 precision 和 floor_temperature 设置已丢失。您现在可以按照下面的“选项”段落中的说明进行配置。
{% endnote %}

# 选项

可以通过网页界面中的集成设置进一步配置 OpenTherm Gateway。

以下选项可用：
{% configuration_basic %}
Read Precision:
  description: "此设备所需的读取精度。用于在 climate 实体上显示当前温度。可用于匹配您实际恒温器的精度。设置为 `0` 以使用您单位偏好的默认值。"
Set Precision:
  description: "此设备所需的设置精度。用作从 climate 实体设置温度设定点的步长。可用于匹配您实际恒温器的精度。设置为 `0` 以使用您单位偏好的默认值。"
Temporary Setpoint Override Mode:
  description: "所需的设定点覆盖模式。当“临时设定点覆盖模式”设置为开启时，恒温器将能够在程序更改后取消设定点覆盖。当该选项设置为关闭时，设定点覆盖模式将为“恒定”，需要在恒温器上手动调整温度才能取消设定点覆盖。"
Floor Temperature:
  description: "某些恒温器会根据其精度将所有温度向下舍入到较低的值。Home Assistant 的默认行为是将温度舍入到最接近的值。启用此设置可覆盖此行为，并根据配置的精度向下舍入到较低的值。"
{% endconfiguration_basic %}

## 实体

### 按钮

该集成会向您的 Home Assistant 实例添加以下按钮：

#### 取消房间设定点覆盖

按下此按钮（可在 `OpenTherm Thermostat` 设备上找到）将取消活动的房间设定点覆盖。请注意，它不会更改目标温度，只是将控制权交还给恒温器。

#### 单次加热热水

按下此按钮（可在 `OpenTherm Boiler` 设备上找到）将触发一次热水 `push`（如果您的设备支持此功能，仅限 PIC16F1847 固件）。锅炉将对其热水供应进行一次加热。

#### 重启

`OpenTherm Gateway` 设备上的重启按钮可用于重启 OpenTherm Gateway。

### 数字

#### 控制设定点 1 覆盖 - 控制设定点 2 覆盖

{% warning %}
使用这些实体存在一定风险，不推荐使用。使用这些实体可能造成的后果包括：锅炉不受控地加热、家庭供暖效率低下且不准确，以及干扰恒温器的内部供暖算法。即使您停止使用这些实体，这也可能产生长期影响。

在考虑使用这些实体之前，请阅读 OpenTherm Gateway 设计者提供的[独立运行说明](https://otgw.tclcode.com/standalone.html)。

为了尽可能降低相关风险，请遵循以下准则：

- 将您的 OpenTherm Gateway 更新到固件版本 5.8/6.5 或更高版本。
- 只要有供暖需求，就以最多 1 分钟的间隔发送 8 °C（46.4 °F）或更高的值。
- 尽可能保持较低的值。

{% endwarning %}

这些数字实体（可在 `OpenTherm Gateway` 设备上找到）允许您覆盖相应中央供暖回路的控制设定点。激活时，OpenTherm Gateway 会覆盖恒温器确定的控制设定点。将该实体设置为 0 °C（32 °F）可将控制权交还给恒温器。
这些实体默认处于禁用状态。

### 选择

在 `OpenTherm Gateway` 设备上可以找到多个 `select` 配置实体。这些实体可用于配置 OpenTherm Gateway 的 LED 和 GPIO 引脚。有关可用模式的更多信息，请参阅 [LED 模式](#led-modes)和 [GPIO 模式](#gpio-modes)部分，或 OpenTherm Gateway 的[命令文档](https://otgw.tclcode.com/firmware.html#configuration)。

{% include integrations/actions.md %}

## GPIO 模式

GPIO 引脚的可能模式及其含义如下所列：
{% comment %}
    Bulletpoints and numbers to match the LED mode layout below.
{% endcomment %}

- 0\. 输入 - 新刷写芯片上两个端口的默认值。
- 1\. 接地 - 永久低电平输出（0V）。可用作电源 LED。
- 2\. Vcc - 永久高电平输出（5V）。可用作其他 GPIO 端口使用的某些外部电路的防短路电源。
- 3\. LED E - 如果您想呈现超过 4 个 LED 功能时的附加 LED。
- 4\. LED F - 如果您想呈现超过 5 个 LED 功能时的附加 LED。
- 5\. Home - 拉低时将恒温器设置为节能回退温度。
- 6\. Away - 拉高时将恒温器设置为节能回退温度。
- 7\. DS1820（仅 GPIO 端口 B）- 用于 DS18S20 或 DS18B20 温度传感器的数据线，用于测量室外温度。应在 GPIO 端口 B 和 Vcc 之间连接一个 4k7 电阻。

## LED 模式

可能的 LED 模式及其含义如下所列：

- R. 正在从恒温器或锅炉接收 OpenTherm 消息。
- X. 正在向恒温器或锅炉发送 OpenTherm 消息。
- T. 在恒温器接口上发送或接收消息。
- B. 在锅炉接口上发送或接收消息。
- O. 远程设定点覆盖处于活动状态。
- F. 火焰已点燃。
- H. 中央供暖已开启。
- W. 热水已开启。
- C. 舒适模式（生活热水启用）已开启。
- E. 检测到传输错误。
- M. 锅炉需要维护。
- P. 恒温器接口上的提升功率模式处于活动状态。

## 禁用的配置实体

{% warning %}
在考虑使用本节中的信息之前，请阅读 OpenTherm Gateway 设计者提供的[此信息](http://otgw.tclcode.com/standalone.html)。
{% endwarning %}
要对您的供暖系统进行高级控制，可以在添加的 `OpenTherm Gateway` 设备上找到一些 `switch` 配置实体。
这些实体默认处于禁用状态，因为如果使用不当，它们可能导致您的供暖系统持续运行和/或显著增加您的能耗。在大多数设置中，这些实体并非必需，应保持禁用状态。
