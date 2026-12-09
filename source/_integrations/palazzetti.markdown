---
description: 如何在 Home Assistant 中集成 Palazzetti 的说明。
ha_release: 2024.11
ha_domain: palazzetti
---

**Palazzetti** {% term integration %} 集成可连接由 [Palazzetti](https://palazzettigroup.com/) 制造的颗粒炉，
以及使用相同硬件架构的 OEM 或贴牌炉具（如 Jøtul、TurboFonte 等），
这些设备均配备 [Connection Box](https://palazzettigroup.com/research-and-development/app/)。
它通过设备的本地 API 进行访问。第三方桥接器（如 [WPalaControl](https://github.com/Domochip/WPalaControl)）
实现了兼容的 API，同样受此集成支持。

## 支持的设备和品牌

此集成支持配备 Palazzetti Connection Box、OEM 等效产品或兼容桥接器（如 WPalaControl）的颗粒炉。许多制造商共享这种电子架构（Fumis 控制器）。

兼容品牌及其商用网关名称包括：

- **Casatelli**（Kit Wi-Fi）
- **Fonte Flamme**（FFBox / FFBox2）
- **Godin**（Kit Wi-Fi C-Box）
- **Invicta**（Kit Wi-Fi C-Box）
- **Jøtul**（Jøtul Connection Box / CBox）
- **Palazzetti**（Palazzetti Connection Box）
- **Royal 1915**（Connection Box）
- **TurboFonte**（Connection Box / CBox）
- **WPalaControl**（开源硬件桥接器）

### 识别兼容硬件

兼容的 Wi-Fi 模块直接连接到炉具的串行接口（RJ11/RJ12），通过本地网络 HTTP 通信（通常主机名为 `connbox`，或初始设置的 Wi-Fi SSID 为 `connboxXXXXX`），并且不需要云服务。

{% note %}
如果您的炉具配备的是 **Fumis WiRCU** Wi-Fi 模块（需要 MAC 地址和 PIN 码才能连接到 Fumis 云），请改用 [Fumis](/home-assistant/integrations/fumis) 集成。
{% endnote %}

## 前提条件

- 您需要将 Connection Box 桥接器或 WPalaControl 添加到 Home Assistant 可访问的网络中。
- 您需要：
  - 知道 Connection Box 或 WPalaControl 在网络中的 IP 地址或主机名。
  - 或者将 Connection Box 或 WPalaControl 配置为与 Home Assistant 在同一网络中使用 DHCP。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "您的 Connection Box 的 IP 地址或主机名。您可以在路由器中找到它，或在 Palazzetti 应用中的 **Settings** > **Diagnostic information** > **Ethernet** 或 **Wifi** 下找到。"
  required: true
  type: string
{% endconfiguration_basic %}

## 气候

Palazzetti 集成提供了一个气候实体（entity），可用于读取室温、启动和停止炉具、设置目标温度以及设置风扇速度。

### 集成动作

此集成支持以下动作（参见 [Climate](/home-assistant/integrations/climate/)）。

- [`set_temperature`](/home-assistant/integrations/climate/#action-set-temperature)
- [`set_hvac_mode`](/home-assistant/integrations/climate/#action-set-hvac-mode)
  - `heat` 为加热模式
  - `off` 为关闭炉具
- [`set_fan_mode`](/home-assistant/integrations/climate/#action-set-fan-mode)
  - `0` 到 `5`，风扇速度逐渐增加
  - `High` 为最高可用风扇速度
  - `Auto` 让炉具自动设置最佳风扇速度

## 按钮

对于支持的炉具，此集成提供一个“静音”按钮，用于触发静音模式。

## 数字

当设备支持时，Palazzetti 集成提供对以下元素的控制：

- 炉具的燃烧功率，范围为 `1` 到 `5`。
- 左风扇和右风扇的速度。

## 传感器

Palazzetti 集成为提供这些功能的产品提供以下传感器：

状态传感器：

- 状态（当前运行状态）可以取以下值：
  - `off`：关闭
  - `off_timer`：定时关闭
  - `test_fire`：点火测试
  - `heatup`：颗粒送料
  - `fueling`：点火中
  - `ign_test`：燃料检查
  - `burning`：运行中
  - `burning_mod`：运行中 - 调节模式
  - `unknown`：未知
  - `cool_fluid`：待机
  - `fire_stop`：关机
  - `clean_fire`：燃烧盘清洁
  - `cool`：冷却中
  - `cleanup`：最终清洁
  - `ecomode`：节能模式
  - `chimney_alarm`：烟囱报警
  - `grate_error`：炉栅错误
  - `pellet_water_error`：颗粒探针或回水错误
  - `t05_error`：T05 错误，探针断开或故障
  - `hatch_door_open`：加料口或炉门打开
  - `pressure_error`：安全压力开关错误
  - `main_probe_failure`：主探针故障
  - `flue_probe_failure`：烟气探针故障
  - `exhaust_temp_high`：排气温度过高
  - `pellet_finished`：颗粒耗尽或点火失败
  - `firewood_finished`：木柴燃尽
  - `cooling`：冷却中
  - `general_error`：一般错误
  - `door_open`：炉门打开
  - `temp_too_high`：温度过高
  - `cleaning_warning`：清洁警告
  - `fuel_error`：燃料错误
  
温度传感器：

- 出风温度（°C）
- 木材燃烧温度（°C）
- 室温（°C）
- 回水温度（°C）
- 水箱水温（°C）
- 水暖温度 1（°C）
- 水暖温度 2（°C）

燃料传感器：

- 颗粒数量（kg - 累计消耗量）
- 颗粒料位（cm - 当前料位）

## 可能的使用场景

- 控制运行、温度和风扇。
- 在颗粒料位低或耗尽时，或炉具出错时接收警报。
- 根据是否有人在家自动启动或停止炉具。

## 自动化

通过以下自动化示例快速上手。

### 当最后一个人离开家时自动降低温度

{% details "Example YAML configuration" %}

```yaml
alias: "Lower the temperature when last person leaves"
description: "Lower the temperature when last person leaves the home"
mode: single
triggers:
  - trigger: state
    entity_id:
      - zone.home
    to: 0
actions:
  - action: climate.set_temperature
    data:
      temperature: 16
    target:
      entity_id: climate.my_stove
```

{% enddetails %}

## 数据更新

Palazzetti 集成每 60 秒 {% term polling "polling 轮询" %} 一次设备以获取新数据。

## 已知限制

此集成尚**不**支持以下功能和传感器：

- 配备相应硬件的炉具型号上的灯光和炉门实体。

## 故障排除

{% details "开/关开关并不总是有效" %}
在某些操作期间，无法打开或关闭炉具。此动作仅在炉具状态处于以下状态之一时可用：`off`、`off_timer`、`burning`、`burning_mod`、`cool_fluid`、
`clean_fire`、`cooling`、`ecomode`、`firewood_finished`。
{% enddetails %}

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
