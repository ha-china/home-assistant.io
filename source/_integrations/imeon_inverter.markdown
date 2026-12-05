---
description: 关于在 Home Assistant 中使用 Imeon Inverter 集成连接 Imeon 逆变器的说明。
ha_release: 2025.5
ha_domain: imeon_inverter
related:
  - url: https://imeon-energy.com/
  - title: Imeon Energy website
---

**Imeon Inverter** {% term integration %} 将在 Home Assistant 中轮询 [Imeon](https://imeon-energy.com/) 太阳能逆变器。

## 先决条件

- Imeon 逆变器必须连接到本地网络。
- [OS One](https://imeon-energy.com/os-one/) 版本必须为 **1.8.1.4** 或更高。
- 必须在 Imeon 逆变器的 OS One 面板上激活 *ModuleAPI* 应用程序。
   - 为此，请连接到 **OS One** > **Applications**，将鼠标悬停在 *ModuleAPI* 上，然后选择 **Activate**。

{% include integrations/config_flow.md %}

{% configuration_basic %}
主机:
  description: "逆变器的主机名或 IP 地址。当 Home Assistant 在网络中发现该逆变器时，不会显示此字段。"
用户名:
  description: "你的 OS One 账户的用户名。"
密码:
  description: "你的 OS One 账户的密码。"
{% endconfiguration_basic %}

## 支持的功能

本文档概述了 Imeon Inverter 集成中可用的传感器，并详细说明其功能、单位和用途。

### 电池传感器

| 传感器键         | 描述                                      | 单位 |
| ------------------ | ------------------------------------------------ | ---- |
| `battery_power`    | 电池当前使用或提供的功率。 | W    |
| `battery_soc`      | 电池的荷电状态。                  | %    |
| `battery_status`   | 电池的当前状态。                   | —    |
| `battery_stored`   | 电池中存储的功率。                     | W    |
| `battery_consumed` | 从电池消耗的功率。                 | W    |

### 电网传感器

| 传感器键        | 描述                   | 单位 |
| ----------------- | ----------------------------- | ---- |
| `grid_current_l1` | 电网线路 1 上的电流。       | A    |
| `grid_current_l2` | 电网线路 2 上的电流。       | A    |
| `grid_current_l3` | 电网线路 3 上的电流。       | A    |
| `grid_frequency`  | 电网供电频率。 | Hz   |
| `grid_voltage_l1` | 电网线路 1 上的电压。       | V    |
| `grid_voltage_l2` | 电网线路 2 上的电压。       | V    |
| `grid_voltage_l3` | 电网线路 3 上的电压。       | V    |

### 交流输入传感器

| 传感器键          | 描述            | 单位 |
| ------------------- | ---------------------- | ---- |
| `input_power_l1`    | 线路 1 的输入功率。 | W    |
| `input_power_l2`    | 线路 2 的输入功率。 | W    |
| `input_power_l3`    | 线路 3 的输入功率。 | W    |
| `input_power_total` | 总输入功率。     | W    |

### 逆变器设置传感器

| 传感器键                        | 描述                           | 单位 |
| --------------------------------- | ------------------------------------- | ---- |
| `inverter_charging_current_limit` | 逆变器的充电电流限制。   | A    |
| `inverter_injection_power_limit`  | 逆变器的注入功率限制。    | W    |
| `manager_inverter_state`          | 逆变器的当前状态（枚举）。 | —    |

### 逆变器设置选择

| 选择键              | 描述                                   | 单位 |
| ----------------------- | --------------------------------------------- | ---- |
| `manager_inverter_mode` | 查看或更改逆变器运行模式。   | —    |

### 电表传感器

| 传感器键    | 描述                      | 单位 |
| ------------- | -------------------------------- | ---- |
| `meter_power` | 电表当前测得的功率。 | W    |

### 交流输出传感器

| 传感器键           | 描述               | 单位 |
| -------------------- | ------------------------- | ---- |
| `output_current_l1`  | 线路 1 的输出电流。 | A    |
| `output_current_l2`  | 线路 2 的输出电流。 | A    |
| `output_current_l3`  | 线路 3 的输出电流。 | A    |
| `output_frequency`   | 输出频率。  | Hz   |
| `output_power_l1`    | 线路 1 的输出功率。   | W    |
| `output_power_l2`    | 线路 2 的输出功率。   | W    |
| `output_power_l3`    | 线路 3 的输出功率。   | W    |
| `output_power_total` | 总输出功率。       | W    |
| `output_voltage_l1`  | 线路 1 的输出电压。 | V    |
| `output_voltage_l2`  | 线路 2 的输出电压。 | V    |
| `output_voltage_l3`  | 线路 3 的输出电压。 | V    |

### 太阳能板传感器

| 传感器键       | 描述                     | 单位 |
| ---------------- | ------------------------------- | ---- |
| `pv_consumed`    | 本地消耗的光伏功率。 | W    |
| `pv_injected`    | 注入电网的光伏功率。 | W    |
| `pv_power_1`     | 光伏组串 1 的功率。         | W    |
| `pv_power_2`     | 光伏组串 2 的功率。         | W    |
| `pv_power_total` | 光伏总发电功率。      | W    |

### 温度传感器

| 传感器键                   | 描述                        | 单位 |
| ---------------------------- | ---------------------------------- | ---- |
| `temp_air_temperature`       | 环境空气温度。           | °C   |
| `temp_component_temperature` | 逆变器组件温度。 | °C   |

### 监控传感器（过去 24 小时）

| 传感器键                    | 描述                  | 单位 |
| ----------------------------- | ---------------------------- | ---- |
| `monitoring_self_produced`    | 自发自用功率。         | W    |
| `monitoring_self_consumption` | 自用率百分比。 | %    |
| `monitoring_self_sufficiency` | 自给自足率百分比。 | %    |

### 监控传感器（即时分钟数据）

| 传感器键                               | 描述                  | 单位 |
| ---------------------------------------- | ---------------------------- | ---- |
| `monitoring_minute_building_consumption` | 建筑用电功率。  | W    |
| `monitoring_minute_grid_consumption`     | 电网用电功率。      | W    |
| `monitoring_minute_grid_injection`       | 注入电网的功率。      | W    |
| `monitoring_minute_grid_power_flow`      | 与电网之间的净功率流。 | W    |
| `monitoring_minute_solar_production`     | 太阳能发电功率。      | W    |

### 时间线传感器

| 传感器键          | 描述              | 单位 |
| ------------------- | ------------------------ | ---- |
| `timeline_type_msg` | 当前时间线状态。 | —    |

### 每日电能计数器（为 Home Assistant 能源面板而设）

| 传感器键                    | 描述                         | 单位 |
| ----------------------------- | ----------------------------------- | ---- |
| `energy_pv`                   | 今日光伏发电量。        | Wh   |
| `energy_grid_injected`        | 今日注入电网的电量。      | Wh   |
| `energy_grid_consumed`        | 今日从电网消耗的电量。    | Wh   |
| `energy_building_consumption` | 今日建筑用电量。  | Wh   |
| `energy_battery_stored`       | 今日电池存储的电量。     | Wh   |
| `energy_battery_consumed`     | 今日从电池消耗的电量。 | Wh   |

### 预测

| 传感器键                      | 描述                                             | 单位 |
| ------------------------------- | ------------------------------------------------------- | ---- |
| `forecast_cons_remaining_today` | 今日剩余用电量预测。 | Wh   |
| `forecast_prod_remaining_today` | 今日剩余发电量预测。  | Wh   |

## 数据更新

该集成每 60 秒{% term polling polls %}逆变器一次。

## 故障排除

### 我的域名是什么？

域名是 Home Assistant 为你的逆变器指定的内部名称。它基于你最初为设备指定的名称，但经过格式化以避免内部问题。

- 例如，名称 `Imeon Inverter number 57` 会生成域名 `imeon_inverter_number_57`。
- 如果仍然找不到域名，请检查设备下实体的内部名称。每个变量的名称为 `DOMAIN_variable-name`，例如 `neo_110_inverter_software_version` 表明域名为 `neo_110`。

## 移除集成

此集成遵循标准集成移除流程。无需额外步骤。

{% include integrations/remove_device_service.md %}
