---
title: E3/DC
description: 有关如何通过 Modbus TCP 将 E3/DC 家庭电站与 Home Assistant 集成的说明。
ha_categories:
  - energy.solar_batteries
ha_release: "2026.12"
ha_iot_class: Local Polling
ha_codeowners:
  - '@AlCalzone'
ha_domain: e3dc
ha_config_flow: true
ha_integration_type: device
ha_platforms:
  - binary_sensor
  - diagnostics
  - sensor
ha_quality_scale: bronze
ha_zeroconf: true
---

**E3/DC** {% term integration %} 通过 Modbus TCP 将 Home Assistant 连接到 HagerEnergy 的 E3/DC 家庭电站。它会读取太阳能、电池、家庭、电网和壁挂式充电桩之间的功率流。

## 使用场景

- 查看电能流向。太阳能发电、电池充电和放电、家庭用电以及电网取电和馈电都是实时传感器。
- 利用多余太阳能运行电器。当太阳能功率超过家庭用电量时，启动大功率负载。
- 了解家庭何时使用备用电源。应急电源传感器显示电站何时在电网故障期间为家庭供电。
- 注意备用电源何时未就绪。**应急电源就绪**二进制传感器显示电站能否切换到应急电源。切换后能为家庭供电多久取决于电池的荷电状态，这由**电池**传感器显示。

## 支持的设备

该集成支持 Modbus 接口使用 E3/DC 协议（“Simple Mode”）的 E3/DC 家庭电站，例如 S10 E、S10 E PRO、S10 X、S20 X PRO 和 E3/DC one，以及运行 Q10 和 P10 固件系列的系统。

较新的固件版本会增加寄存器：版本 2025_06 引入的故障安全超时，版本 2025_43 引入的逆变器模式，以及版本 2026_04 引入的电池限制和储能电量。SG Ready 状态随 32 位功率表数值提供。集成会在设置期间检查你的固件提供其中哪些寄存器，并只添加匹配的实体。固件更新后，请重新加载集成。

## 不支持的设备

不支持 Modbus 接口的 SunSpec 协议模式。仅能通过 RSCP 协议访问的 E3/DC 系统也不受支持。

## 先决条件

1. 在电站上，转到 **主菜单** > **智能功能** > **智能家居** > **Modbus**。
2. 开启 **Modbus**，并将 **协议** 设置为 **E3DC**。
3. 记下端口。默认值为 `502`。

电站只应答来自其自身子网内设备的 Modbus 请求。

{% include integrations/config_flow.md %}

{% configuration_basic %}
主机:
  description: "电站的主机名或 IP 地址。"
端口:
  description: "在电站的智能家居菜单中设置的 Modbus TCP 端口。默认值为 `502`。"
{% endconfiguration_basic %}

发现的电站会在默认端口 `502` 上设置。如果你设置了其他端口，请手动添加集成。

{% note %}
Home Assistant 可以在多个集成之间共享 Modbus 连接。如果另一个集成已经与同一电站通信，则会共享该连接，而不是再打开第二个连接。
{% endnote %}

## 重新配置

如果电站获得新的 IP 地址，或你更改了它的 Modbus 端口，你可以在不移除集成的情况下更新条目：

1. 转到 {% my integrations title="**Settings** > **Devices & services**" %}，然后选择 **E3/DC** 集成。
2. 在电站条目旁边，选择三点菜单 {% icon "mdi:dots-vertical" %}，然后选择 **重新配置**。
3. 更新 **主机** 和 **端口**，然后选择 **提交**。

集成会再次读取序列号，并且仅当这些设置指向同一电站时才接受新设置。

当 Home Assistant 在新的 IP 地址发现该电站时，它会自行更新主机。

## 支持的功能

### 传感器

电站设备具有以下传感器：

- **光伏功率**、**电池功率**、**家庭用电功率**和**电网功率**，单位为瓦特。电池功率在放电时为正，在充电时为负。电网功率在从电网取电时为正，在向电网馈电时为负。
- **电池**：电池的荷电状态。
- **自给自足率**和**自用电率**，单位为百分比。

这些传感器取决于已安装的硬件：

- **壁挂式充电桩功率**和**壁挂式充电桩太阳能功率**，单位为瓦特，前提是配置了壁挂式充电桩。
- **附加馈线功率**，单位为瓦特，前提是功率表测量附加馈线，例如第二个光伏逆变器。
- **应急电源**，前提是电站支持应急电源。它显示应急电源是活动、非活动还是不可用。在 S10 E 和 S10 E PRO 上，**电机开关关闭**表示应急电源电机开关未处于开启位置。

集成在启动时会检查壁挂式充电桩和功率表。添加壁挂式充电桩或功率表后，请重新加载集成。

这些传感器取决于固件：

- **储能电量**、**电池容量**、**最大充电功率**和**最大放电功率**，前提是电站报告其电池容量。最大放电功率为负值。除储能电量外，其余都是诊断传感器。
- **逆变器模式**，一个诊断传感器。它显示正常运行，或空闲、离网节能模式。
- **有功功率故障安全超时**和**无功功率故障安全超时**，默认禁用的诊断传感器。它们显示有功功率或无功功率设定值保持多长时间。超时为 0 会关闭故障安全功能。
- **SG Ready 状态**，默认禁用的诊断传感器。它显示 SG Ready 运行状态：**阻断**、**正常运行**、**建议开启**或**强制开启**。任何其他值都显示为未知。

### 二进制传感器

电站设备具有以下二进制传感器：

- **充电已锁定**和**放电已锁定**：能量管理系统已阻止电池工作。
- **应急电源就绪**：电池充电后即可使用应急电源。
- **充电受预测限制**：天气预报会根据预期日照限制充电容量。这显示当前是否正在发生这种情况，并不表示预测设置是否已开启。
- **馈入受限**：由于达到最大馈入量，输出受到限制。
- **充电锁定时间段**和**放电锁定时间段**：来自 **Smart Charge** 的锁定时间处于活动状态。默认禁用。

## 数据更新

集成每 5 秒轮询一次电站。

## Examples

### Energy dashboard

The power station reports power, but no energy totals. The **Energy** dashboard can create the energy sensors from the power sensors. Those sensors start counting when you create them.

**PV power** is never negative, so the dashboard can use it directly:

1. Go to {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}.
2. Under **Solar panels**, select **Add solar production**.
3. Select **PV power** as the power sensor, and select **Save**.
4. Select **Create** to create the energy sensor.

**Grid power** and **Battery power** change sign with the direction of the flow. The dashboard needs one power sensor per direction, so split each of them in two first:

1. Go to {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %} and select **Create helper** > **Template** > **Sensor**.
2. Create one sensor for each template below. Set the unit to **W**, the device class to **Power** and the state class to **Measurement**. Replace the entity IDs with those of your power station.
   - Grid import: {% raw %}`{{ max(states('sensor.e3_dc_s10_x_grid_power') | float(0), 0) }}`{% endraw %}
   - Grid export: {% raw %}`{{ max(-(states('sensor.e3_dc_s10_x_grid_power') | float(0)), 0) }}`{% endraw %}
   - Battery charging: {% raw %}`{{ max(-(states('sensor.e3_dc_s10_x_battery_power') | float(0)), 0) }}`{% endraw %}
   - Battery discharging: {% raw %}`{{ max(states('sensor.e3_dc_s10_x_battery_power') | float(0), 0) }}`{% endraw %}
3. In each form, under **Additional options**, set **Availability** to {% raw %}`{{ has_value('sensor.e3_dc_s10_x_grid_power') }}`{% endraw %} for the grid sensors, or to {% raw %}`{{ has_value('sensor.e3_dc_s10_x_battery_power') }}`{% endraw %} for the battery sensors. The sensors are then unavailable while the power station is unreachable. Without this, the energy sensors count that time as 0 W.
4. Go to {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}.
5. Under **Electricity grid**, select **Add grid connection**. Set **Type of power measurement** to **Two sensors**, select the grid import and export sensors, and select **Save**. Then select **Create** to create the energy sensors.
6. Under **Home battery storage**, select **Add battery system**. Under **What does your battery measure?**, select **Only total in and out**. Set **Type of power measurement** to **Two sensors**, select the battery discharging and charging sensors, and select **Save**. Then select **Create** to create the energy sensors.

## Known limitations

- 该集成只从电站读取数据。它无法更改电站的设置，也无法控制电池。
- 电站不报告电能计数器。要跟踪电能，例如在能源仪表盘中，请基于功率传感器创建一个 [Integral](/home-assistant/integrations/integration/) 辅助元素。
- **壁挂式充电桩功率**和**壁挂式充电桩太阳能功率**是所有壁挂式充电桩的总和。电站不报告每个壁挂式充电桩的功率。
- 电站只报告 E3/DC 自家的壁挂式充电桩。其他制造商的壁挂式充电桩不会显示。
- 某些固件（例如 E3/DC One 上的 H20_2026_44）报告的电池容量为 0。此时集成不会创建 **储能电量**、**电池容量**、**最大充电功率**或**最大放电功率**传感器。

## 故障排查

{% details "Setup reports that the device is not an E3/DC power station" %}

### 症状：“设备已应答，但它不是处于 E3/DC 协议模式的 E3/DC 电站”

添加集成时，表单会显示此错误。已设置的集成会停止，并显示“设备不是处于 E3/DC 协议模式的 E3/DC 电站”。

#### 描述

集成会检查寄存器 40001 中的 E3/DC 标识符。只有当电站的 Modbus 接口使用 E3/DC 协议时，电站才会报告该标识符。

#### 解决方法

1. 在电站上，转到 **主菜单** > **智能功能** > **智能家居** > **Modbus**。
2. 将 **协议** 设置为 **E3DC**，而不是 **SUN_SPEC**。
3. 再次添加集成，或重新加载它。

{% enddetails %}

{% details "Setup fails to connect" %}

### 症状：“连接失败”

添加集成时，表单会显示此错误。已设置的集成会持续重试，并且其传感器不可用。

#### 描述

Home Assistant 在输入的主机和端口上未收到电站的应答。

#### 解决方法

1. 检查电站的**智能家居**菜单中是否已开启 Modbus，以及端口是否匹配。
2. 检查 Home Assistant 是否与电站处于同一子网。电站只应答来自其自身子网内设备的 Modbus 请求。
3. 检查主机是否为电站当前的 IP 地址。如果已更改，请用新地址[重新配置](#reconfiguration)该条目。为防止地址再次变化，请在路由器中为电站分配固定 IP 地址。

{% enddetails %}

{% details "Setup reports a different serial number" %}

### 症状：“此地址上的设备序列号为 …，而不是 …”

之前正常工作的集成会因该错误而停止。

#### 描述

Home Assistant 通过添加集成时读取的序列号来识别你的电站。现在，此条目的主机和端口上有另一台电站应答。例如，你的路由器将该 IP 地址分配给了另一台 E3/DC 电站。

#### 解决方法

1. 如果此条目的电站已移至新的 IP 地址，请用该地址[重新配置](#reconfiguration)该条目。在路由器中设置固定 IP 地址可防止它再次移动。
2. 如果要改用现在应答的电站，请将其添加为新条目，并删除此条目。

{% enddetails %}

## 移除集成

此集成遵循标准集成移除流程。

{% include integrations/remove_device_service.md %}

移除集成后，如果没有其他用途，请在电站的**智能家居**菜单中关闭 Modbus。
