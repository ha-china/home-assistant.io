---
description: 将您的 SMA 太阳能逆变器连接到 Home Assistant 的说明。
ha_release: 0.36
ha_domain: sma
---

**SMA Solar** {% term integration %} 集成（integration）会轮询 [SMA](http://www.sma-solar.com/) [(US)](https://www.sma-america.com/) 太阳能逆变器、电能表或电池逆变器，并将数值作为传感器呈现在 Home Assistant 中。


{% include integrations/config_flow.md %}

### 安装详情

当 Home Assistant 发现新的 SMA 设备，或者您手动添加设备时，会显示以下表单：

- **Host**：主机名或 IP 地址（如果通过 DHCP 发现，则不会显示此字段，因为已通过发现获知）
- 使用 SSL 证书
- 验证 SSL 证书
- **Group**：选择 **user** 或 **installer**（默认：**user**）。如果不确定该使用哪个，请咨询您的安装人员
- **Password**：使用您的密码，或向您的安装人员询问已设置的默认密码

## 支持的设备

并非 SMA 的所有逆变器、电能表和电池都受支持。

该集成使用设备的网页界面（称为 webconnect）。在开始之前，请确保您可以从常用的网页浏览器连接到太阳能逆变器。搭载 ennexos 操作系统的设备（如 Tripower X 系列）以及所有电能表（SMA Energy Meter 和 SMA Sunny Home Manager）均不受支持。

## 传感器

SMA WebConnect 模块支持多种传感器，但并非所有传感器都已在 `pysma` 库中映射。当前可用的传感器如下所示。欢迎向 [pysma 库](https://github.com/rklomp/pysma/blob/master/pysma/definitions.py) 提交其他传感器，以便将其添加为标准传感器。

### 太阳能逆变器

| name | Unit | Description |
| --- | --- | --- |
| status | | 设备状态 |
| pv_power | W | 所有太阳能板当前向交流侧提供的功率 |
| pv_power_a | W | 太阳能板在直流侧（A 侧）当前产生的功率 |
| pv_power_b | W | 太阳能板在直流侧（B 侧）当前产生的功率 |
| pv_voltage_a | V | 太阳能板（A 侧）当前产生的电压 |
| pv_voltage_b | V | 太阳能板（B 侧）当前产生的电压 |
| pv_current_a | A | 太阳能板（A 侧）当前产生的电流 |
| pv_current_b | A | 太阳能板（B 侧）当前产生的电流 |
| grid_power | W | 逆变器向电网提供的功率。grid_power = power_l1 + power_l2 + power_l3 |
| frequency | Hz | 电网频率 |
| current_l1 | A | 第 1 相的电流 |
| current_l2 | A | 第 2 相的电流 |
| current_l3 | A | 第 3 相的电流 |
| voltage_l1 | V | 第 1 相的电压 |
| voltage_l2 | V | 第 2 相的电压 |
| voltage_l3 | V | 第 3 相的电压 |
| power_l1 | W | 第 1 相的功率 |
| power_l2 | W | 第 2 相的功率 |
| power_l3 | W | 第 3 相的功率 |
| total_yield | kWh | 太阳能装置的总发电量 |
| daily_yield | Wh | 太阳能电站今日的发电量 |
| pv_gen_meter | kWh | 迄今为止的总发电量（kWh） |

#### 通过逆变器连接的优化器

| name | Unit | Description |
| --- | --- | --- |
| optimizer_power_x | W | 优化器 X 提供的功率 |
| optimizer_current_x | A | 优化器 X 提供的电流 |
| optimizer_voltage_x | V | 优化器 X 提供的电压 |
| optimizer_temp_x | C | 优化器 X 的温度 |

#### 通过逆变器连接的电能表

| name | Unit | Description |
| --- | --- | --- |
| metering_power_supplied | W | 提供的功率 |
| metering_power_absorbed | W | 吸收的功率 |
| metering_frequency | Hz | 电网频率 |
| metering_total_yield | kWh | 向电网提供的总电量 |
| metering_total_absorbed | kWh | 从电网获取的总电量 |
| metering_current_l1 | A | 第 1 相的电流 |
| metering_current_l2 | A | 第 2 相的电流 |
| metering_current_l3 | A | 第 3 相的电流 |
| metering_voltage_l1 | V | 第 1 相的电压 |
| metering_voltage_l2 | V | 第 2 相的电压 |
| metering_voltage_l3 | V | 第 3 相的电压 |
| metering_active_power_l1 | W | 第 1 相的有功功率 |
| metering_active_power_l2 | W | 第 2 相的有功功率 |
| metering_active_power_l3 | W | 第 3 相的有功功率 |
| metering_active_power_consumed_l1 | W | 第 1 相消耗的有功功率 |
| metering_active_power_consumed_l2 | W | 第 2 相消耗的有功功率 |
| metering_active_power_consumed_l3 | W | 第 3 相消耗的有功功率 |

### 电能表

| name | Unit | Description |
| --- | --- | --- |
| status | | 设备状态 |
| grid_power | W | 向电网提供的功率。grid_power = power_l1 + power_l2 + power_l3 |
| frequency | Hz | 电网频率。 |
| current_l1 | A | 第 1 相的电流 |
| current_l2 | A | 第 2 相的电流 |
| current_l3 | A | 第 3 相的电流 |
| voltage_l1 | V | 第 1 相的电压 |
| voltage_l2 | V | 第 2 相的电压 |
| voltage_l3 | V | 第 3 相的电压 |
| power_l1 | W | 第 1 相的功率 |
| power_l2 | W | 第 2 相的功率 |
| power_l3 | W | 第 3 相的功率 |

### 电池逆变器

| name | Unit | Description |
| --- | --- | --- |
| operating_status_general | | 总体运行状态 |
| inverter_condition | | 逆变器状况 |
| inverter_system_init | | 逆变器系统初始化 |
| grid_connection_status | | 电网连接状态 |
| grid_relay_status | | 电网继电器状态 |
| insulation_residual_current | mA | 绝缘剩余电流 |
| current_l1 | A | 第 1 相的电流 |
| current_l2 | A | 第 2 相的电流 |
| current_l3 | A | 第 3 相的电流 |
| current_total | A | 总电流。 |
| voltage_l1 | V | 第 1 相的电压 |
| voltage_l2 | V | 第 2 相的电压 |
| voltage_l3 | V | 第 3 相的电压 |
| grid_reactive_power | var | 总无功功率 |
| grid_reactive_power_l1 | var | 第 1 相的无功功率 |
| grid_reactive_power_l2 | var | 第 2 相的无功功率 |
| grid_reactive_power_l3 | var | 第 3 相的无功功率 |
| grid_apparent_power | VA | 总视在功率 |
| grid_apparent_power_l1 | VA | 第 1 相的视在功率 |
| grid_apparent_power_l2 | VA | 第 2 相的视在功率 |
| grid_apparent_power_l3 | VA | 第 3 相的视在功率 |
| grid_power_factor | | 电网功率因数 |
| grid_power_factor_excitation | | 电网功率因数励磁 |
| battery_soc_total | % | 电池总荷电状态 |
| battery_soc_a | % | 电池 A 的荷电状态 |
| battery_soc_b | % | 电池 B 的荷电状态 |
| battery_soc_c | % | 电池 C 的荷电状态 |
| battery_voltage_a | V | 电池 A 的电压 |
| battery_voltage_b | V | 电池 B 的电压 |
| battery_voltage_c | V | 电池 C 的电压 |
| battery_current_a | A | 电池 A 的电流 |
| battery_current_b | A | 电池 B 的电流 |
| battery_current_c | A | 电池 C 的电流 |
| battery_temp_a | C | 电池 A 的温度 |
| battery_temp_b | C | 电池 B 的温度 |
| battery_temp_c | C | 电池 C 的温度 |
| battery_status_operating_mode | | 电池状态运行模式 |
| battery_capacity_total | % | 电池总容量 |
| battery_capacity_a | % | 电池 A 的容量 |
| battery_capacity_b | % | 电池 B 的容量 |
| battery_capacity_c | % | 电池 C 的容量 |
| battery_charging_voltage_a | V | 电池 A 的充电电压 |
| battery_charging_voltage_b | V | 电池 B 的充电电压 |
| battery_charging_voltage_c | V | 电池 C 的充电电压 |
| battery_power_charge_total | W | 总充电功率 |
| battery_power_charge_a | W | 电池 A 的充电功率 |
| battery_power_charge_b | W | 电池 B 的充电功率 |
| battery_power_charge_c | W | 电池 C 的充电功率 |
| battery_charge_total | kWh | 总充电量 |
| battery_charge_a | kWh | 电池 A 的充电量 |
| battery_charge_b | kWh | 电池 B 的充电量 |
| battery_charge_c | kWh | 电池 C 的充电量 |
| battery_power_discharge_total | W | 总放电功率 |
| battery_power_discharge_a | W | 电池 A 的放电功率 |
| battery_power_discharge_b | W | 电池 B 的放电功率 |
| battery_power_discharge_c | W | 电池 C 的放电功率 |
| battery_discharge_total | kWh | 总放电量 |
| battery_discharge_a | kWh | 电池 A 的放电量 |
| battery_discharge_b | kWh | 电池 A 的放电量 |
| battery_discharge_c | kWh | 电池 A 的放电量 |
| inverter_power_limit | W | 逆变器的功率限制 |
