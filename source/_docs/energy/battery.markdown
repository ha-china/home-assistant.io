---
title: "将家用电池接入 Home Assistant"
description: "了解如何将家用电池的信息添加到 Home Assistant 的家庭能源管理中。"
---

家用电池可以在太阳能发电量超过用电量时储存能量，也可以在当前电价较低时从电网储存能量。

Home Assistant 允许您追踪流入/流出电池的能量。

## 硬件

Home Assistant 需要知道流入/流出电池的能量。这些数据可以通过多种方式进行追踪。

### 由电池提供

一些电池厂商提供 API，可以将数据集成到您的 Home Assistant 实例中。例如 [Tesla Powerwall](/home-assistant/integrations/powerwall/)。

### 使用 CT 钳形传感器

{% include energy/ct_clamp.md %}

## 将电池添加到能源仪表盘

一旦电池数据在 Home Assistant 中可用，就可以将电池添加到能源仪表盘：

1. Go to {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}.
2. Under **Home battery storage**, select **Add battery system**.
3. Under **What does your battery measure?**, select the option that matches your battery's sensors. To find out which option fits, see [choose what your battery measures](#choose-what-your-battery-measures).
4. Select the energy sensors for your battery.
5. Optionally, enter a **Display name** for your battery. If you leave it empty, the name is taken from the selected statistics or the device they belong to.
6. Optionally, select power sensors and a state of charge sensor, and set the [battery capacity](#battery-capacity). Power sensors are used by the live power views, such as the **Now** tab.
7. Select **Save**.

只有兼容的统计信息可供选择。如果您有多个电池，请分别添加每个电池。每个电池可以使用不同的选项。

### 选择电池测量内容

有些电池只测量流入和流出的电量。另一些电池还会测量电量的来源和去向。检查您电池的传感器，然后选择以下选项之一：

- **Only total in and out**：您的电池有一个传感器测量流入电池的电量，另一个传感器测量流出电池的电量。
- **Separately for grid, solar and home**：您的电池有独立的传感器，分别测量从电网充电、从太阳能充电，以及向家庭放电和向电网放电。

如果您的电池有针对每个方向的传感器，请选择 **Separately for grid, solar and home**。这样能源仪表盘将显示电池实际测量的能量流向，而不是进行估算。更多信息请参阅[实测与估算的电池能量流](#measured-and-estimated-battery-flows)。

### 总流入和流出的传感器

选择 **Energy charged into the battery** 的传感器和 **Energy discharged from the battery** 的传感器。

If you add a power sensor, use the **Type of power measurement** setting to tell Home Assistant which sign your sensor uses for charging and discharging. For details, see [power measurement sign conventions](/home-assistant/docs/energy/faq/#power-measurement-sign-conventions).

If your battery only has one energy sensor that goes up when charging and down when discharging, split it into two sensors first. You can do this with [template sensors](/home-assistant/integrations/template/) that separate the increases and decreases into two cumulative sensors.

### Sensors for each direction

使用 **Separately for grid, solar and home** 时，您的电池有四个方向：

- 从电网充电：从电网流入电池的能量
- 从太阳能充电：从太阳能板流入电池的能量
- 向家庭放电：从电池流向家庭的能量
- 向电网放电：从电池流回电网的能量

为每个方向选择一个能量传感器，可选地再选择一个功率传感器。您至少需要一个充电方向和一个放电方向。

只有当某个方向的能量流永远不会发生时，才可以将该方向留空。Home Assistant 会将空方向计为零，并且不会进行估算。例如，如果您的电池从不会向电网回馈能量，则将向电网放电留空。

### 各方向的功率传感器

您可以为任意方向添加功率传感器。在实时功率视图中，没有功率传感器的方向计为 0 W。

每个功率传感器只测量一个方向，因此其值绝不能为负。如果功率传感器报告负值，Home Assistant 会显示警告。

Home Assistant 会根据这些功率传感器创建一个电池功率传感器。它显示电池的净功率：电池放电时为正，充电时为负。将电池显示为单一数值的视图（例如 [Power profile graph](/home-assistant/dashboards/energy/#power-profile-graph)）会使用此传感器。如果您更改所使用的功率传感器，Home Assistant 会创建一个新的电池功率传感器。

### 电池容量

将电池添加到能源仪表盘时，可以设置其可用容量。如果您有多个电池，Home Assistant 会使用容量来计算综合荷电状态，因此容量较大的电池权重更大。

- 选择 **Enter manually** 手动输入以 kWh 为单位的可用容量。
- 选择 **Use a sensor** 来选择一个 **Battery capacity sensor**。当容量可能变化时（例如某个集成（integration）组合了多个电池，而其中一个离线时），这会很有用。

该传感器必须报告以 Wh、kWh 或 MWh 为单位的总可用容量，而不是剩余电量或累计充电量。Home Assistant 使用传感器的当前读数。如果传感器不可用、报告为零或使用其他单位，Home Assistant 将不使用该容量。

### 关于缺失来源的警告

某些方向需要能源仪表盘中存在另一个来源。如果缺少该来源，Home Assistant 会显示警告。您仍然可以保存电池。

- 您测量了从电网充电，但没有任何电网连接配置了 **Energy imported from grid**。
- 您测量了向电网放电，但没有任何电网连接配置了 **Energy exported to grid**。
- 您测量了从太阳能充电，但没有配置 **Solar panels** 来源。

要解决警告，请添加缺失的来源。否则，能源仪表盘无法显示该能量的来源或去向。

## 实测与估算的电池能量流

能源仪表盘会显示电池能量的来源和去向。例如，能量分布卡片和 Sankey 图会显示这些能量流。

- 使用 **Separately for grid, solar and home** 时，仪表盘显示传感器实测的能量流。
- 使用 **Only total in and out** 时，仪表盘只知道流入电池和流出电池的能量，并估算这些能量的来源和去向。这种估算可能出错。示例请参阅[为什么电池的电网充电看起来像太阳能充电](/home-assistant/docs/energy/faq/#why-does-grid-charging-of-my-battery-look-like-solar-charging)。

如果您有多个电池，每个电池使用各自的选项。仪表盘使用实测的能量流，只对使用总流入流出选项的电池进行估算。
