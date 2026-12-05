---
description: 在 Home Assistant 中集成 IAMMETER 传感器的说明。
ha_release: 0.107
ha_domain: iammeter
related:
  - docs: /docs/configuration/
    title: 配置文件
---

[IAMMETER](https://www.iammeter.com/) 同时提供双向单相电能表（[WEM3080](https://www.iammeter.com/products/single-phase-meter)）和双向三相电能监测仪（[WEM3080T](https://www.iammeter.com/products/three-phase-meter)）。两者都可以集成到 Home Assistant 中。
[WEM3050T](https://www.iammeter.com/products/3phase-meter-3050t) 是 IAMMETER 于 2023 年 11 月发布的最新三相/分相电能表。
WEM3050T 几乎提供了 WEM3080T 的所有功能，唯一例外是云服务。
WEM3050T 可以通过 WEM3080T 支持的[所有方法](https://community.home-assistant.io/t/485520)集成到 Home Assistant 中。
由于默认没有云服务，WEM3050T 比 WEM3080T 便宜得多。

## 配置

要在您的安装中使用此{% term integration %}，请将以下内容添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry
sensor:
  - platform: iammeter
    host: IP_ADDRESS_OF_HOST
```

{% configuration %}
host:
  description: 您的 IAMMETER 的 IP 地址。
  required: true
  type: string
port:
  description: 您的 IAMMETER 的端口。
  required: false
  default: 80
  type: integer
name:
  description: 传感器实体的名称。
  required: false
  type: string
  default: IamMeter
{% endconfiguration %}

## 传感器

库中可用的传感器：

### 单相电能表（WEM3080/WEM3162）

| name                 | 单位 | 描述                  |
| -------------------- | ---- | :--------------------------- |
| wem3080_voltage      | V    | 电压。                     |
| wem3080_current      | A    | 电流。                     |
| wem3080_power        | W    | 有功功率。                |
| wem3080_importenergy | kWh  | 从电网消耗的电能 |
| wem3080_exportgrid   | kWh  | 输出到电网的电能        |

### 三相电能表（WEM3080T）

| name                    | 单位 | 描述           |
| ----------------------- | ---- | :-------------------- |
| wem3080t_voltage_a      | V    | A 相电压       |
| wem3080t_current_a      | A    | A 相电流       |
| wem3080t_power_a        | W    | A 相有功功率  |
| wem3080t_importenergy_a | kWh  | A 相输入电能 |
| wem3080t_exportgrid_a   | kWh  | A 相输出电能 |
| wem3080t_frequency_a    | Hz   | A 相频率     |
| wem3080t_pf_a           |      | A 相功率因数  |
|                         |      |                       |
| wem3080t_voltage_b      | V    | B 相电压       |
| wem3080t_current_b      | A    | B 相电流       |
| wem3080t_power_b        | W    | B 相有功功率  |
| wem3080t_importenergy_b | kWh  | B 相输入电能 |
| wem3080t_exportgrid_b   | kWh  | B 相输出电能 |
| wem3080t_frequency_b    | Hz   | B 相频率     |
| wem3080t_pf_b           |      | B 相功率因数  |
|                         |      |                       |
| wem3080t_voltage_c      | V    | C 相电压       |
| wem3080t_current_c      | A    | C 相电流       |
| wem3080t_power_c        | W    | C 相有功功率  |
| wem3080t_importenergy_c | kWh  | C 相输入电能 |
| wem3080t_exportgrid_c   | kWh  | C 相输出电能 |
| wem3080t_frequency_c    | Hz   | C 相频率     |
| wem3080t_pf_c           |      | C 相功率因数  |
