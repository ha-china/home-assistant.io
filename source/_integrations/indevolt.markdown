---
description: 有关如何将 Indevolt 设备与 Home Assistant 集成的说明。
ha_release: 2026.3
ha_domain: indevolt
---

**Indevolt** {% term integration %} 集成使 Home Assistant 能够与您的 [Indevolt](https://www.indevolt.com/) 储能设备进行直接的本地通信。

## 使用场景

通过此集成，您可以实时监控能源生产、消耗和电池状态。您还可以管理电池工作模式、控制实时充放电行为，以及配置功率限制和其他电池保护设置。

除了基本的监控功能外，Indevolt 集成还支持在 Home Assistant 中实现高级能源管理自动化。例如，您可以：

- 根据太阳能发电预测优化电池充放电
- 自动调整能源模式，以利用波动的电价
- 在高峰电价时段通过动态限制输出功率来防止向电网馈电
- 在适用情况下通过调整放电限制，为备用场景保持最低电池电量
- 将电池行为与其他 Home Assistant 能源设备协调，实现全屋优化

## 支持的设备

此集成支持以下设备：

- BK1600 / BK1600 Ultra
- SolidFlex 1200
- SolidFlex 2000 / PowerFlex 2000
- SolidFlex 3000 / PowerFlex 3000
- SolidFlex 3600 / PowerFlex 3600

## 前提条件

<!-- textlint-disable capitalize -->
1. 将您的 Indevolt 设备和 Home Assistant 连接到同一本地网络。
2. 确保 Indevolt 设备已通电并已获取网络 IP 地址。
3. 在 Indevolt 应用中，启用 **Local API** 并将协议设置为 `http`。
<!-- textlint-disable capitalize -->

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: "您设备的 IP 地址。您可以在路由器或 Indevolt 应用中找到它。"

{% endconfiguration_basic %}

默认情况下，Indevolt 传感器每 30 秒更新一次。您可以在系统选项中禁用轮询，并使用 [update entity](/home-assistant/actions/homeassistant.update_entity/) 动作来定义自己的更新频率。

{% include common-tasks/define_custom_polling.md %}

## 支持的功能

Indevolt 集成提供用于监控您设备的传感器（只读）。

### 按钮

以下按钮实体允许直接从 Home Assistant 触发设备操作。

- **启用待机模式**：将电池置于待机模式，暂停电池充电和放电。更改能源模式即可恢复正常电池活动。

### 传感器

#### 所有世代

- 额定容量（kWh）
- 设备模式（设备的整体设置，例如独立/集群）
- 能源模式（电池和能源管理策略，例如自用电优先/基于电价的策略）
- 设备加热状态（第一代专属，开/关）
- 实时模式
- 实时功率限制（W）
- 实时目标 SOC（%）
- 直流输入电压（2 通道，V）
- 直流输入电流（2 通道，A）
- 直流输入功率（2 通道，W）
- 当日发电量（kWh）
- 累计发电量（kWh）
- 交流输入总功率（W）
- 交流输入总能量（kWh）
- 交流输出总功率（W）
- 交流输出总能量（kWh）
- 直流输出总功率（W）
- 离网输出能量（kWh）
- 旁路功率（W）
- 旁路输入能量（Wh）
- 电池功率（W）
- 电池充电/放电状态
- 电池 <abbr title="State of Charge">SOC</abbr>（%）
- 电池当日充电能量（kWh）
- 电池当日放电能量（kWh）
- 电池总充电能量（kWh）
- 电池总放电能量（kWh）
- 电表连接状态
- 电表功率（W）

#### BK1600 / BK1600 Ultra（第一代）

- 逆变器温度（°C）
- MOS 温度充/放电（°C）
- 电池组 1-3 温度（°C）
- 设备加热状态（开/关）

#### SolidFlex 1200 / SolidFlex 2000 / PowerFlex 2000（第二代）

- 直流输入电压（4 通道，V）
- 直流输入电流（4 通道，A）
- 直流输入功率（4 通道，W）
- 电网电压（V）
- 电网频率（Hz）
- 等效满循环次数
- 变压器温度（°C）
- 剩余充电/放电时间（分钟）
- 主电池序列号
- 主电池循环次数
- 主电池 SOC（%）
- 主电池温度（°C）
- 主电池 MOS 温度（°C）
- 主电池电压（V）
- 主电池电流（A）
- 电池组 1-5 序列号
- 电池组 1-5 循环次数
- 电池组 1-5 SOC（%）
- 电池组 1-5 温度（°C）
- 电池组 1-5 MOS 温度（°C）
- 电池组 1-5 电压（V）
- 电池组 1-5 电流（A）
- 电池组 1-5 加热状态（开/关）

### 可配置实体（仅限第二代）

除了上面列出的只读传感器外，Indevolt 集成还为受支持的第二代设备提供以下可配置实体。您可以在 Home Assistant 中更改这些设置，它们将直接应用到您的设备上。

- 能源模式：配置电池和能源管理策略（选择）
- 放电限制：设置最低电池电量（应急电量/SOC，%）
- 最大交流输出功率：配置最大放电功率（W）
- 逆变器输入限制：设置最大光伏输入功率（W）
- 馈电功率限制：配置电网馈电功率限制（W）
- 允许电网充电：启用或禁用从电网充电（开关）
- 旁路插座：启用或禁用旁路插座（开关）
- LED 指示灯：启用或禁用 LED 指示灯（开关）

{% include integrations/actions.md %}

## Indevolt 自动化示例

### 自动化：根据预测最低温度设置应急 SOC

{% blueprint_example blueprint="indevolt/manage_auto_emergency_soc.yaml" %}

### 自动化：根据电池状态、电网购电/售电和太阳能发电动态控制电池放电

{% blueprint_example blueprint="indevolt/smart_discharge.yaml" %}

## 数据更新

Indevolt 集成通过每 30 秒轮询一次 OpenData API 来自动从您的设备获取数据，除非已启用自定义轮询（参见[配置](/home-assistant/integrations/indevolt/#configuration)部分）。如果更新失败，集成将在设定的间隔后重试（自我恢复）。

## 已知限制

- 实时配置更改在 Home Assistant 和 Indevolt 应用中可能会出现轻微延迟。
- 仅当设备不处于“户外/便携”模式时才能设置能源模式（BK1600 / BK1600 Ultra）。
- 某些传感器因设备世代而异，可能并非在所有型号上都可用。
- 应用中提供的某些传感器/配置在集成中尚不可用。
- 逆变器温度仅在逆变器工作时显示（BK1600 / BK1600 Ultra）。
- SolidFlex 1200 会将自己识别为 SolidFlex 2000 设备。

## 故障排除

### 无法添加设备或获取数据

1. 确保设备已通电且运行正常。
2. 确认设备和 Home Assistant 连接到同一本地网络。
3. 确保设备的 IP 地址正确且未发生更改。
4. 在 Indevolt 应用中检查设备设置，确保 API 已以“HTTP”模式启用。

查看 Home Assistant 日志以获取更多信息。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}
