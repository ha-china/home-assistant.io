---
description: 关于如何在 Home Assistant 中集成 energieleser 设备的说明。
ha_release: 2026.7
ha_domain: energieleser
related:
  - docs: /docs/configuration/troubleshooting/#debug-logs-and-diagnostics
    title: 调试日志和诊断
---

energieleser {% term integration "integration 集成" %} 通过本地 HTTP API 获取 energieleser 设备（如 stromleser.one、gasleser、gasleser.pulse、wasserleser 和 wärmeleser）上报的实时消耗数据。

[energieleser](https://energieleser.de/) 是 nineti GmbH 旗下的品牌，这家德国公司提供用于公用事业仪表的智能读取器。

## 支持的设备

该集成支持以下 energieleser 设备：

- **stromleser.one**（电表读取器）
- **gasleser**（燃气表读取器）
- **gasleser.pulse**（燃气表读取器，脉冲计数版本）
- **wasserleser**（水表读取器）
- **wärmeleser**（热量表读取器）

## 前提条件

请确保您的 energieleser 设备与 Home Assistant 实例连接到同一个本地网络，并且其 IP 地址可以访问。

有关详细的硬件设置说明，请参阅 [energieleser 文档](https://docs.energieleser.de/)。

{% include integrations/config_flow.md %}

## 配置参数

{% configuration_basic %}
IP address:
  description: "您的 energieleser 设备的 IP 地址。例如，`192.168.178.100`。"
{% endconfiguration_basic %}

## 支持的功能

energieleser 集成根据所连接设备的类型，主要提供以下功能。

### stromleser.one

- **进口电能**：累计消耗的电能（kWh）
- **出口电能**：累计回馈到电网的电能（kWh）
- **有功功率**：当前有功功率（W）
- **相功率**：相 1、相 2 和相 3 的当前有功功率（W）

### gasleser

- **燃气总量**：仪表测量的燃气总体积（m³）
- **燃气流量**：当前燃气流量（m³/h）

#### 诊断传感器

- **脉冲计数**：仪表检测到的脉冲总数。

### gasleser.pulse

- **燃气总量**：仪表测量的燃气总体积（m³）
- **燃气流量**：当前燃气流量（m³/h）

#### 诊断传感器

- **脉冲计数**：仪表检测到的脉冲总数。

### wasserleser

- **用水总量**：仪表测量的用水总体积（m³）
- **水流量**：当前水流量，以升每小时为单位（L/h）
- **体积流量**：当前水流量，以立方米每小时为单位（m³/h）

#### 诊断传感器

- **今日用水**：今日累计用水量（m³）

### wärmeleser

- **能量费率**：费率 1、费率 2 和费率 3 的累计热能（MWh）
- **功率**：当前热功率（kW）
- **总体积**：仪表测量的热介质总体积（m³）
- **体积流量**：当前热介质流量（L/h）
- **温度**：供水温度和回水温度（°C）
- **温差**：供水温度与回水温度之差（K）

### 通用诊断传感器

- **信号强度**：设备的 Wi-Fi 信号强度（dBm）。[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

## 数据更新

该集成每 10 秒通过本地网络从设备{% term polling "polling 轮询" %}一次数据。

## 使用场景

您可以将 energieleser 集成用于多种智能家居场景，例如：

- 监控能源消耗：将传感器添加到 Home Assistant 能源仪表盘，以跟踪您每日、每月和每年的电、燃气、水或热量消耗。
- 基于用量的自动化：当用电量高于或低于特定阈值时触发自动化（例如，在有富余太阳能电力回馈电网时开启电器）。
- 检测泄漏和异常：为持续水流或异常燃气使用模式创建警报，以检测潜在泄漏。

## 自动化示例

以下是一个自动化示例，当检测到高耗电量时向您发送通知。

### 自动化：高耗电量警报

```yaml
automation:
  - alias: "High power consumption alert"
    triggers:
      - trigger: numeric_state
        entity_id: sensor.stromleser_one_active_power
        above: 5000
        for:
          minutes: 5
    actions:
      - action: notify.notify
        data:
          title: "High Power Usage"
          message: "Your active power consumption has been above 5kW for 5 minutes."
```

## 已知限制

速率限制：过多的 HTTP 请求可能会使 energieleser 设备不堪重负。如果您配置多个应用或集成同时轮询同一设备，设备可能会达到速率限制或暂时无响应。

## 故障排除

### 设置期间无法连接

如果您在设置期间看到“无法连接”错误，请检查：

- energieleser 设备已通电并连接到您的网络。
- 您输入的 IP 地址正确无误。
- Home Assistant 可以在本地网络上访问该设备。

大多数 energieleser 设备会通过 zeroconf 自动发现，因此很少需要手动设置。如果未发现设备，请检查您网络上的 zeroconf/mDNS 流量是否未被阻止。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
