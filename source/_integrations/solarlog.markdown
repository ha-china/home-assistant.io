---
description: 关于如何在 Home Assistant 中集成 Solar-Log 传感器的说明。
ha_release: 0.101
ha_domain: solarlog
---

**Solar-Log** {% term integration %} 集成使用 [Solar-Log 光伏监控系统](https://www.solar-log.com/) 上的开放 JSON 接口，从您的 Solar-Log 设备获取详细信息，并将其集成到您的 Home Assistant 安装中。通过该集成，您可以监控 Solar-Log 设备所记录的太阳能发电量和用电量。

## 支持的设备

该集成应适用于所有运行 [3.x 固件](#known-limitations) 的 Solar-Log 设备。

## 前提条件

在使用该集成之前，您需要 Solar-Log 用户的密码，或者必须在您的 Solar-Log 设备上启用开放 JSON 接口。
- 要在 Solar-Log 设备上启用 JSON 接口，请在设备上进入 Configuration | System | Access control 菜单。
- 启用该接口时，会显示一个带有安全信息和风险的红色警告三角形。出于安全原因，建议启用密码保护，并使用相应密码配合该集成。

如果您未指定主机地址，`solarlog` 集成将使用默认主机地址 "http://solar-log"。如果您的设备无法通过该地址访问，请改用其 IP 地址。

{% important %}
如果普通用户的密码保护已停用，则开放 JSON 接口默认处于启用状态。出于安全原因，建议启用用户密码。
开放 JSON 接口仅暴露有限的数据。即使开放 JSON 接口已启用，在没有用户密码的情况下，集成中也只能获取有限的数据 [参见可用传感器](#sensors)。要获得 [完整功能](#additional-data)，您需要用户密码，或者应停用用户密码（不推荐）。
{% endimportant %}

{% include integrations/config_flow.md %}

要设置该集成，您需要以下信息：

{% configuration_basic %}
Name:
  description: "您的 Solar-Log 设备在 Home Assistant 中的名称。这也将用作实体名称的前缀。"
Host:
  description: "您的 Solar-Log 的 URL 或 IP 地址。"
User password available:
  description: "如果您拥有 Solar-Log 用户的密码以安全访问 [所有数据](#additional-data)，请勾选此复选框。"
Password:
  description: "Solar-Log 用户的密码。只有在第一步中勾选了复选框时，才会在第二步中要求输入。"
{% endconfiguration_basic %}

## 配置选项

该集成没有额外的配置选项。

## 支持的功能
### 传感器

通过开放 JSON 接口可以使用以下传感器：

| name                  | 单位   | 描述   |
|-----------------------|--------|:-------------------------------------------|
| last_update           |        | 最近一次数据更新的时间。                |
| power_ac              | W      | 所有逆变器和处于逆变器模式的电表的总输出 PAC。 |
| power_dc              | W      | 所有逆变器的总输出 PAC。 |
| voltage_ac            | V      | 逆变器的平均交流电压。 |
| voltage_dc            | V      | 逆变器的平均直流电压 |
| yield_day             | kWh    | 当天所有逆变器的总发电量 |
| yield_yesterday       | kWh    | 前一天所有逆变器的总发电量。 |
| yield_month           | kWh    | 本月所有逆变器的总发电量。 |
| yield_year            | kWh    | 今年所有逆变器的总发电量。 |
| yield_total           | kWh    | 所有逆变器的累计总发电量。 |
| consumption_ac        | kWh    | 所有用电电表的当前总交流用电量。 |
| consumption_day       | kWh    | 当天所有用电电表的总用电量。 |
| consumption_yesterday | kWh    | 前一天所有用电电表的总用电量。 |
| consumption_month     | kWh    | 本月所有用电电表的总用电量。 |
| consumption_year      | kWh    | 今年所有用电电表的总用电量。 |
| consumption_total     | kWh    | 所有用电电表的累计总用电量。 |
| installed_peak_power  | W      | 已安装的太阳能峰值功率。 |
| alternator_loss       | W      | 交流转换损耗（等于 power_dc - power_ac） |
| capacity              | %      | 容量（等于 power_dc / 总功率） |
| efficiency            | %      | 效率（等于 power_ac / power_dc） |
| power_available       | W      | 可用功率（等于 power_ac - consumption_ac） | 
| usage                 | %      | 使用率（等于 consumption_ac / power_ac） |

{% note %}
solarlog 集成使用 solarlog_cli pypi 包从您的 Solar-Log 设备获取数据。最后五个传感器并非由您的 Solar-Log 设备直接报告，而是由该库计算得出。
{% endnote %}

### 附加数据

{% important %}
只有在拥有用户密码（或密码保护已停用）的情况下才能访问附加数据。显然，停用密码保护存在安全风险，只应在特定情况下进行。无论如何，您需自行承担风险。
{% endimportant %}

以下附加传感器将变为可用：

| Name                  | 单位   | 描述   |
|-----------------------|--------|:-------------------------------------------|
| charge_level          | %      | 电池的当前充电电量。*          |
| charging_power        | W      | 当前为电池充电的功率。*        |
| discharging_power     | W      | 当前电池放电的功率。*        |
| self_consumption_year | kWh    | 年度自用太阳能电量。          |

*仅在电池连接到 solarlog 时可用。

此外，连接到 Solar-Log 设备的设备信息也将变为可用。以下附加传感器将变为可用（所有值均针对每个逆变器/设备）：

| Name                  | 单位   | 描述   |
|-----------------------|--------|:-------------------------------------------|
| current_power         | W      | 设备当前提供/使用的功率。 |
| consumption_year      | kWh    | 设备提供/使用的总能量。  |

### 附加模板传感器

如果您想获得额外的计算传感器，例如可用的太阳能剩余电量或回馈到电网的电量，可以使用 [template 平台](/home-assistant/integrations/template/)。

```yaml
# Example configuration.yaml entry for sensor template platform
template:
  - sensor:
    - name: "Solarlog return to grid"
      state: "{{ states('sensor.solarlog_consumption_year') | float(0) - states('sensor.self_consumption_year') | float(0) }}"
```

## 数据更新

该集成每分钟从设备获取一次数据。

## 动作

该集成不提供额外的动作。

## 已知限制

该集成仅提供通过 JSON 接口暴露的（有限的）数据。这也意味着自用电量的数值会四舍五入到整 kWh。
不支持低于 3.x 的固件版本，因为它们不提供 JSON 接口。如果您在更新 Solar-Log 设备固件时需要帮助，请联系 Solar-Log 支持。

## 移除集成

按照以下步骤可以移除此集成：

{% include integrations/remove_device_service.md %}
