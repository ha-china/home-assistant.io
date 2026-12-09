---
description: 在 Home Assistant 中集成 Solax 传感器的说明。
ha_release: 0.94
ha_domain: solax
---

**SolaX Power** {% term integration %} 将 Home Assistant 连接到 Solax 太阳能逆变器。Solax 逆变器可以连接到家庭 Wi-Fi 网络并暴露 REST API。此集成会获取诸如光伏发电量、电池电量和功率，以及回馈到电网的电量等信息。

{% include integrations/config_flow.md %}

### 逆变器型号选择

此集成会自动检测您的逆变器型号。如果自动检测出多个兼容的逆变器型号，您可以在设置过程中从下拉列表中手动选择您的逆变器型号。

### 可选的模板传感器

如果您想转换来自多个面板的数值，或查看房屋的总用电量，可以使用[模板平台](/home-assistant/integrations/template)。

```yaml
# Example configuration.yaml entry for template platform
template:
- sensor
  - name: Total PV power
    unit_of_measurement: "W"
    state: "{{ (states('sensor.pv1_power') | float(default=0)) + (states('sensor.pv2_power') | float(default=0)) }}"
  - name: Load power
    unit_of_measurement: "W"
    state: "{{ (states('sensor.power_now') | float(default=0)) - (states('sensor.exported_power') | float(default=0)) }}"
```

### 配置能源仪表盘

通常，您需要在能源仪表盘中配置来自逆变器的至少 3 个传感器：

- 用于**电网用电**（Grid Consumption）的用电传感器（单位为 kWh）。
- 用于**回馈电网**（Return to grid）的馈电传感器（单位为 kWh），例如您未消耗而是回馈到电网的太阳能电池板电量。
- 用于**太阳能发电**（Solar production）的并网发电量传感器（单位为 kWh）。

如果您的逆变器报告电池电量和功率，您还可以将电池添加到能源仪表盘中。配置可用的电池充电和放电能量传感器，以及用于**当前**（Now）标签页上**能源分布**卡片的电池功率传感器。

请检查电池功率传感器报告的方向。如果它在充电时报告正值、放电时报告负值，请将**功率测量类型**设置为**反向**（Inverted）。这会使**当前**（Now）标签页上的**能源分布**卡片使用预期的电池功率方向。
