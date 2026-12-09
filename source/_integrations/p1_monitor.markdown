---
description: 关于如何在 Home Assistant 中集成 P1 Monitor 的说明。
ha_release: 2021.9
ha_domain: p1_monitor
---

**P1 Monitor** {% term integration %} 集成允许您从 [P1 Monitor](https://www.ztatz.nl/p1-monitor/) 设备收集数据并在 Home Assistant 中使用。

P1 Monitor 是一款可以安装在 Raspberry Pi 或其他基于 Linux 的系统上的软件。它通过串口（P1）读取智能电表的数据，例如您的用电量，也包括燃气表或水表的数据。

{% note %}
如果您使用的不是 **P1 Monitor** 软件，您可能要找的是 [DSMR Smart Meter](/home-assistant/integrations/dsmr/) 集成，它可以直接连接兼容 DSMR 的智能电表。
{% endnote %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
  description: 您的 P1 Monitor 实例的 IP 地址或主机名。
Port:
  description: 您的 P1 Monitor 实例的端口号。默认端口为 `80`。
{% endconfiguration_basic %}

## 数据更新

该集成将每 5 秒轮询一次您的 P1 Monitor 实例，以更新 Home Assistant 中的数据。

## 传感器

P1 Monitor 平台主要提供可在您的[能源仪表盘](/home-assistant/energy)中使用的传感器。

### SmartMeter

读取您的用电量/发电量读数，查看您当前的用电量以及您当前所处的电价时段。

- 燃气消耗量（m3）
- 用电功率 / 发电功率（W）
- 低/高峰时段用电量（kWh）
- 低/高峰时段发电量（kWh）
- 电价时段（低/高峰）

{% note %}
默认情况下，燃气消耗实体（entity）处于禁用状态。要使用它，您需要先启用它。
{% endnote %}

### Phases

查看每个相位的电压、电流和用电/发电功率。

- L1/2/3 相位电压（V）
- L1/2/3 相位电流（A）
- L1/2/3 相位消耗功率（W）
- L1/2/3 相位产出功率（W）

### WaterMeter

{% important %}
要使用水表，您需要运行至少 **1.1.0** 版本的 P1 Monitor。
{% endimportant %}

查看您每天消耗多少水、总消耗量以及统计到的脉冲数。

- 用水量 - 每天（升）
- 用水量 - 总计（m3）
- 脉冲计数

### Settings

您可以使用在 P1 Monitor 中设置的价格，用于 Home Assistant 中的计算。

- 燃气消耗价格
- 低/高峰时段用电价格
- 低/高峰时段发电价格

## 示例

### 自动化：用电量过高时收到提醒

此示例在 P1 Monitor 报告用电功率超过 4 kW 并持续两分钟时发送通知。

```yaml
alias: "P1 Monitor high power consumption"
triggers:
  - trigger: numeric_state
    entity_id: sensor.p1_monitor_power_consumption
    above: 4000
    for:
      minutes: 2
actions:
  - action: notify.send_message
    target:
      entity_id: notify.my_device
    data:
      message: "P1 Monitor reports sustained power consumption above 4 kW."
```

## 移除集成

该集成遵循标准的集成移除流程，无需执行任何额外步骤。

{% include integrations/remove_device_service.md %}
