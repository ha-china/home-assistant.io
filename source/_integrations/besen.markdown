---
description: 如何在 Home Assistant 中通过低功耗蓝牙集成 Besen 电动汽车充电桩的说明。
ha_release: 2026.9
ha_domain: besen
---

**Besen** {% term integration %} 通过低功耗蓝牙将 Home Assistant 连接到 Besen 电动汽车充电桩。

此集成通过 Home Assistant 的 [蓝牙](/home-assistant/integrations/bluetooth) 协议栈直接与充电桩通信。

## 支持的设备

以下设备已验证可与此集成配合使用：

- [Besen BS20 电动汽车充电站](https://www.besen-group.com/products/ev-charging-station/bs20/)

其他使用相同 `ACP#` 蓝牙协议的 Besen 充电桩也可能可用。

## 前提条件

- 一个广播为 `ACP#...` 的 Besen 充电桩。
- 充电桩的 6 位 PIN 码。
- 一个支持主动 GATT 连接的蓝牙适配器或 ESPHome 蓝牙代理。

ESPHome 蓝牙代理需要启用主动连接。每个已连接的充电桩会占用所选代理上的一个主动 GATT 连接槽位。

{% include integrations/config_flow.md %}

Home Assistant 可以发现广播为 `ACP#...` 的充电桩。如果您的充电桩未被自动发现，请手动添加集成，并从当前通过蓝牙可见的 Besen 充电桩列表中选择它。如果未找到任何充电桩，请按照[发现故障排除步骤](#the-charger-is-not-discovered)操作。

{% configuration_basic %}
Device:
  description: "要设置的已发现的 Besen 充电桩。"
PIN:
  description: "充电桩的 6 位蓝牙 PIN 码。许多设备的默认值为 123456。"
{% endconfiguration_basic %}

## 支持的功能

### 开关

此 {% term integration %} 提供一个 **充电** 开关，用于开始或停止充电。

开关状态跟随充电桩报告的充电状态。在计划启动待执行期间，开关保持关闭。要取消计划启动，请对 **充电** 开关使用[**关闭开关**](/home-assistant/actions/switch.turn_off/)动作。由于此时开关已经处于关闭状态，仪表盘上的开关切换无法发送该命令。

### 数值

**充电电流** 数值用于设置充电桩可使用的最大电流。可用范围从 6&nbsp;A 开始，到充电桩报告的最大值结束。如果充电桩未报告最大值，Home Assistant 使用 32&nbsp;A。

### 选择

**温度单位** 选择用于将充电桩屏幕上的温度显示设置为 **摄氏度** 或 **华氏度**。此设置不会更改 Home Assistant 中的单位制或温度传感器的显示单位。

### 传感器

以下传感器默认启用：

- **充电功率**：充电桩报告的当前充电功率，单位为瓦特（W）。
- **总电量**：充电桩报告的累计电量，单位为千瓦时（kWh）。将充电桩添加到[能源仪表盘](/home-assistant/home-energy-management)时请使用此传感器。
- **本次充电电量**：当前或最近一次完成的充电会话期间输送的电量，单位为千瓦时（kWh）。此值可能会在新会话开始时重置，因此不建议用于能源仪表盘。
- **会话开始时间**：充电桩开始当前或最近一次完成的充电会话的时间。
- **会话时长**：充电桩报告的当前或最近一次完成的充电会话的已用时间，单位为秒（s）。
- **内部温度**：充电桩内部测得的温度，单位为摄氏度（°C）。
- **充电状态**：充电桩报告的高层级充电状态。
- **充电消息**：针对当前充电状态报告的附加指引。

在计划启动待执行期间，**充电状态** 传感器报告 **已计划**（`scheduled`）。如果您的自动化、脚本或模板为此状态使用了 `canceled`，请将其改为 `scheduled`。

以下传感器默认禁用：

- **会话电流限制**：为充电会话记录的电流限制，单位为安培（A）。通常与 **充电电流** 设置一致。
- **计划开始时间**：计划充电会话的开始时间。对于立即开始的会话（例如使用 **充电** 开关启动的会话），这是请求充电的时间。
- **充电时间限制**：充电桩结束充电会话的时间阈值，单位为分钟（min）。未设置限制时该值未知，包括使用 **充电** 开关启动的会话。

**计划开始时间** 和 **充电时间限制** 传感器仅在计划启动待执行或充电会话进行中时报告值。其他情况下，其状态为未知。

要在 Home Assistant 中设置计划开始时间或充电时间限制，请使用[**开始充电**动作](/home-assistant/actions/besen.start_charging/)。这些传感器也会报告在其他位置设置的值，例如充电桩的手机应用中。

以下诊断传感器默认禁用：

- **外部温度**：充电桩报告的外部温度，单位为摄氏度（°C）。
- **错误状态**：详细的充电桩故障状态。
- **插头状态**：充电插头报告的连接和锁定状态。
- **输出状态**：充电桩输出的底层状态。
- **电流状态**：充电桩报告的底层运行状态。
- **L1 电压** 和 **L1 电流**：为 L1 相报告的电压和电流。
- **L2 电压**、**L2 电流**、**L3 电压** 和 **L3 电流**：为 L2 和 L3 相报告的电压和电流。这些传感器仅为三相充电桩创建。

要使用默认禁用的实体，请从充电桩设备页面[启用该实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

## 动作

使用标准实体动作控制充电桩：

- `switch.turn_on` 开始充电。
- `switch.turn_off` 停止充电并取消计划启动。
- `number.set_value` 设置充电电流。
- `select.select_option` 更改充电桩屏幕上显示的温度单位。

{% include integrations/actions.md %}

## Besen 自动化示例

在电价最低时充电是此集成的常见用法。以下是一些帮助您入门的思路。若要让充电桩自行启动和停止，请参阅[**开始充电**](/home-assistant/actions/besen.start_charging/)动作的示例。

{% include docs/paste_yaml_tip.md %}

### 自动化：在低谷电价开始时开始充电

每晚在您的低谷电价开始时开始充电。

- **触发器**：时间：23:00
- **动作**：打开开关
  - **目标**：充电桩的充电开关（`switch.besen_charge`）

{% details "在低谷电价开始时开始充电的 YAML 示例" %}

{% example %}
automation: |
  alias: "Start EV charging off peak"
  triggers:
    - trigger: time
      at: "23:00:00"
  actions:
    - action: switch.turn_on
      target:
        entity_id: switch.besen_charge
{% endexample %}

{% enddetails %}

### 自动化：在高峰电价开始前停止充电

每天下午在您的高峰电价开始前停止充电。

- **触发器**：时间：17:00
- **动作**：关闭开关
  - **目标**：充电桩的充电开关（`switch.besen_charge`）

{% details "在高峰电价开始前停止充电的 YAML 示例" %}

{% example %}
automation: |
  alias: "Stop EV charging before peak tariff"
  triggers:
    - trigger: time
      at: "17:00:00"
  actions:
    - action: switch.turn_off
      target:
        entity_id: switch.besen_charge
{% endexample %}

{% enddetails %}

## 数据更新

登录后，充电桩会通过蓝牙通知发送状态更新。Home Assistant 保持一个活动的蓝牙连接打开，监听通知，并响应充电桩心跳。如果通知停止，集成会自动重新连接。

传感器值会在充电桩发送状态和充电会话通知时更新。温度单位选择会在命令成功发送后以及充电桩报告该设置时更新。在充电桩报告相应值之前，实体显示 `unknown` 值。当蓝牙连接不可用或身份验证未完成时，所有充电桩实体都会变为 `unavailable`。

这是一个本地推送集成。不依赖云端。

## 已知限制

此集成不支持：

- 更改充电桩设置，例如语言、LCD 亮度或设备名称。
- 将蓝牙信号强度作为实体报告。
- Wi-Fi 配网。
- 密码重置。
- 设备重置。
- 充电历史记录下载。
- 通过 Home Assistant 进行固件更新。
- 经安全认证的负载均衡。

## 故障排除

### 未发现充电桩

#### 症状：设置时缺少充电桩

Home Assistant 不会自动发现充电桩。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 确认充电桩在 **设置** > **连接性** > **蓝牙** > **广播监视器** 中显示为 `ACP#...`。
2. 将 ESPHome 蓝牙代理移近充电桩。
3. 确保代理已通过 ESPHome 集成添加到 Home Assistant。
4. 运行主动扫描，或临时将本地蓝牙适配器放置在充电桩附近。

### 没有可连接的蓝牙路径

#### 症状：“No connectable Bluetooth path is available”

在设置或加载集成时，Home Assistant 报告没有可连接的蓝牙路径。

#### 描述

充电桩可能仅通过被动或不可连接的适配器可见。充电桩只能保持一个活动的蓝牙客户端连接。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 使用启用了主动连接的 ESPHome 蓝牙代理，或使用 Home Assistant 支持的本地蓝牙适配器。
2. 停止任何可能已连接到充电桩的应用、桥接、容器、加载项或服务。

### 充电桩变为不可用

#### 症状：充电开关不可用

集成设置完成后，充电开关变为不可用。

#### 解决方法

要解决此问题，请尝试以下步骤：

1. 检查 **设置** > **连接性** > **蓝牙** > **连接监视器**。
2. 确认代理有可用的主动连接槽位。
3. 停止任何可能仍占用充电桩蓝牙连接的旧 MQTT 桥接或配套进程。
4. 尽可能优先使用以太网 ESPHome 蓝牙代理。
5. 避免将代理放置在强 Wi-Fi 或 USB 3.0 干扰源附近。

### PIN 被拒绝

#### 症状：充电桩拒绝了 PIN

在设置期间，Home Assistant 报告充电桩拒绝了 PIN。如果在设置后于充电桩上更改了 PIN，Home Assistant 会检测到被拒绝的 PIN 并启动重新认证流程。充电桩的实体将保持不可用，集成会停止重新连接，直到您输入当前 PIN。

#### 解决方法

- 在设置期间，输入当前的 6 位 PIN。
- 如果 Home Assistant 要求您重新认证，请按照重新认证通知操作并输入当前的 6 位 PIN。Home Assistant 会与充电桩核对 PIN，并重新加载集成，而不会移除您的实体或自动化。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
