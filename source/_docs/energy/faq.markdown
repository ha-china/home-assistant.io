---
title: "家庭能源管理常见问题"
description: "家庭能源管理是一个庞大的主题，并非所有内容都一目了然。本页面尝试澄清一些问题。"
---

## 能量与功率

人们经常将[功率](https://en.wikipedia.org/wiki/Electric_power)与[能量](https://en.wikipedia.org/wiki/Energy)混淆；它们是不同的物理量。功率是能量传递或转换的速率（有多快），而能量是已经传递或转换的量（有多少）。

功率以瓦特（W）为单位测量，能量通常以千瓦时（kWh）为单位测量。可以将其类比为速度和距离：功率就像你行进的速度，能量就像行驶的距离。

从数学上讲，能量是功率对时间的积分。在处理采样的功率值时，某个区间内的能量是功率的时间积分（或根据采样值计算的数值近似值）。

这一区别很重要，因为你需要在能源仪表盘中使用正确的实体。

## 从功率传感器创建能量传感器

由于 Home Assistant 处理的是功率的离散采样值，而不是连续的功率函数，因此无法通过从单一、稀疏采样的数据流进行积分来获得精确的能量值。相反，你必须根据可用的采样值来近似计算积分。

如果你能够足够频繁地采样功率值（例如每隔几秒），就可以使用诸如[黎曼和](https://en.wikipedia.org/wiki/Riemann_sum)之类的数值近似方法可靠地估算传递的能量。

## 使用功率传感器或流量传感器

**能源**仪表盘以 kWh 跟踪能量，以体积跟踪燃气和水。如果设备只报告以瓦特为单位的功率或流量，Home Assistant 可以为你计算总量。

1. 前往 {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}。
2. 添加单个设备、太阳能电池板、家庭用电、燃气或水，并选择功率传感器或流量传感器。
3. 选择 **Save**。
   - 结果：对话框会建议一个可以从你选择的传感器创建的传感器。
   - 如果已经存在一个从同一传感器计算总量的传感器，对话框会列出该传感器，以避免重复。
4. 选择 **Create**，如果对话框只列出现有传感器，则选择 **Use sensor**。
   - 结果：传感器被创建或复用，并添加到**能源**仪表盘中。

新传感器从创建时开始计数，因此不包含更早的值。Home Assistant 创建的传感器是一个[积分（黎曼和积分）](/home-assistant/integrations/integration/)辅助元素。你可以在 {% my helpers title="**Settings** > **Devices & services** > **Helpers**" %} 下找到它。

## 按费率拆分用电量

如果你使用的是第三方设备（例如，不是直接从公用事业电表或公用事业提供商的云服务读取数据），你需要 Home Assistant 根据你的公用事业提供商合同，将你的能量测量值拆分为两个或多个费率。

为此，你可以使用 [utility_meter 集成](/home-assistant/integrations/utility_meter/)。通过此集成，你可以定义公用事业提供商所需的任意数量的费率。

## Power measurement sign conventions

When you add a power sensor to a **Grid** or **Home battery storage** source, Home Assistant needs to know how your sensor represents the direction of flow. You set this with the **Type of power measurement** option in the source's configuration dialog.

Three options are available:

- **Standard**: a single sensor that uses positive and negative values for the two directions of flow. Home Assistant expects these signs:
  - For a **grid** source, positive values mean energy imported from the grid, and negative values mean energy exported to the grid.
  - For a **home battery** source, positive values mean the battery is discharging, and negative values mean the battery is charging.
- **Inverted**: the same as **Standard**, but with the signs reversed. Select this when your device reports the opposite sign, for example a battery that reports charging as a positive value. Using this option avoids having to create a template sensor to invert the value.
- **Two sensors**: two separate sensors that both report positive values, one for each direction of flow. For a battery, you select a separate charge power and discharge power sensor. For a grid source, you select separate import and export power sensors.

If you set up a battery with **Separately for grid, solar and home**, you don't use this setting. Each direction has its own power sensor that reports positive values. For details, see [power sensors for each direction](/home-assistant/docs/energy/battery/#power-sensors-for-each-direction).

This setting applies only to the real-time power sensor. For grid and battery energy (in kWh), you add separate non-negative sensors for each direction of flow: import and export, or charge and discharge.

## Setting up a dedicated solar export connection in the Energy dashboard

如果你的太阳能装置具有专用的并网连接，仅用于输出发电量——与家庭主要用电的并网连接分开——你可以按如下方式配置能源仪表盘：

1. 如果尚未配置，请将你的家庭主要并网连接添加为 **Grid** 来源，并照常配置 **Energy imported from grid**、**Energy exported to grid** 和 **Power measurement**。不要为该连接添加任何用于单独太阳能发电的传感器。
2. 像往常一样，将你的逆变器发电能量和功率传感器添加为 **Solar panels** 来源。
3. 将专用的太阳能并网连接添加为 **Grid** 来源。
    - 配置 **Energy exported to grid**，并将 **Energy imported from grid** 留空，因为此连接从不输入电能。
    - 将此连接的 **Power measurement** 传感器设置为读取输出功率的传感器。
    - 将 **Type of power measurement** 设置为 **Inverted**，以便在向电网输出电能时数值为负。大多数逆变器将输出功率报告为正值。
    - 在 **Export compensation** 设置中，选择所需的一种成本跟踪选项。将 **Cost tracking** 设置为 **Do not track costs**。

通过此设置，仪表盘会将通过专用连接输出的太阳能发电量正确地归类为 **Solar → Grid**。

## 为什么我的能源仪表盘显示的总数偏高？

如果你将多个按计划重置的传感器相加，例如使用模板传感器或对两个 `utility_meter` 传感器求和的 **Group** 辅助元素，并将该组合传感器用作能源仪表盘的来源，你的总数可能会偏高。各个传感器不太可能在完全相同的时刻重置为零，因此在一个已重置而另一个尚未重置的短暂间隙中，组合传感器会报告一个虚假的临时值。Home Assistant 会将该值记录在长期统计中，很容易被忽略，并且需要手动修正。

为避免这种情况，请将每个累计传感器作为其单独的来源添加到能源仪表盘中，而不是先将它们组合成一个求和传感器。

如果已经记录了偏高的数据，你可以从 {% my tools_statistics title="**Settings** > **Tools** > **Statistics**" %} 中查看并调整它。

## 为什么我的电池的电网充电看起来像太阳能充电？

如果你的电池只测量输入和输出的总能量，能源仪表盘无法知道这些能量来自哪里。它会根据你的电网、太阳能电池板和电池的总量来估算电池的流动。

仪表盘会为每个时间段进行此估算。当你查看一天时，每个时间段为一小时。当你查看一周或一个月时，每个时间段为一天。当你查看一年时，每个时间段为一个月。当你的太阳能电池板在电池充电的同一时间段内发电时，仪表盘会尽可能多地将充电计为太阳能充电。

例如，你的电池在夜间电价便宜时从电网充电。白天，你的太阳能电池板为你的家庭供电。在周视图中，每个时间段是一整天，因此夜晚和白天落在同一时间段内。这样，仪表盘可能会将部分或全部电网充电显示为太阳能充电。

要查看真实的流动情况，如果你的电池提供相应传感器，请使用分别测量每个方向的传感器。这样仪表盘将显示测量的流动情况而不是估算值。要进行此设置，请参阅[每个方向的传感器](/home-assistant/docs/energy/battery/#sensors-for-each-direction)。

## 能源仪表盘不可见

如果你在侧边栏中看不到能源仪表盘，请确保你没有从 {% term "`configuration.yaml`" %} 中移除 [`default_config:`](/home-assistant/integrations/default_config/)。如果已移除，你需要启用仪表盘显示所需的集成和 UI 元素。

## 故障排除

{% details "Sensor is missing from the Energy dashboard" %}

### 症状：传感器未出现在选择列表中

你正在尝试将传感器添加到能源仪表盘，但它没有出现在选择列表中。

#### 描述

能源仪表盘只列出可用于你所填写字段的传感器。如果传感器具有错误的属性、不是 `sensor` 实体，或者存在统计错误，则不会显示。

#### 解决方法

要找出传感器未显示的原因，请检查以下几点：

- 传感器必须具有适当的属性。在 {% my tools_states title="**Settings** > **Tools** > **States**" %} 中检查你的实体属性。所需的属性取决于传感器测量的内容：
  - **能量**：`device_class: energy` 以及 `state_class: total` 或 `state_class: total_increasing`。
  - **功率**：`device_class: power` 以及 `state_class: measurement`。
  - **电池电量状态**：`device_class: battery`、`state_class: measurement` 以及 `unit_of_measurement: "%"`。
  - **燃气**：`device_class: gas` 以及 `state_class: total` 或 `state_class: total_increasing`。
  - **水**：`device_class: water` 以及 `state_class: total` 或 `state_class: total_increasing`。
  - 传感器必须使用受支持的 `unit_of_measurement`。请参阅能源仪表盘字段的帮助文本以了解可接受的单位。包含指数的单位必须与上标字符完全匹配。

  如果缺少属性或属性不正确，请参阅[传感器缺少能源仪表盘所需的属性](#symptom-the-sensor-is-missing-an-attribute-that-the-energy-dashboard-needs)。
- 实体必须是 `sensor`。如果你尝试添加来自其他域的内容（例如 `input_number`），则必须先从中[创建模板传感器](/home-assistant/integrations/template/#creating-a-template-helper-from-the-user-interface)。
- 实体不得有任何统计错误。前往 {% my tools_statistics title="**Settings** > **Tools** > **Statistics**" %} 检查你的特定实体。如果你的单位在此处列有问题，请先解决该问题。

{% enddetails %}

{% details "Sensor is missing the device class or state class" %}

### 症状：传感器缺少能源仪表盘所需的属性

在 {% my tools_states title="**Settings** > **Tools** > **States**" %} 中，你的传感器的设备类、状态类或测量单位缺失或不正确。你无法在实体设置中更改它。

#### 描述

提供传感器的集成会设置这些属性。你无法在实体设置中更改传感器的设备类或状态类。

#### 解决方法

创建一个模板传感器辅助元素，复制你的传感器的值并具有正确的属性：

1. 创建一个模板传感器辅助元素。有关步骤，请参阅[从用户界面创建模板辅助元素](/home-assistant/integrations/template/#creating-a-template-helper-from-the-user-interface)。
2. 在 **State** 中，输入一个读取你的传感器的模板，例如 `{{ states('sensor.garden_water_meter') | float(none) }}`。
   - [`float(none)`](/home-assistant/template-functions/float/) 过滤器可在你的传感器没有值时（例如 Home Assistant 启动期间）保持模板传感器正常工作。
3. 选择能源仪表盘所需的 **Unit of measurement**、**Device class** 和 **State class**。
4. 将新的模板传感器添加到能源仪表盘中。

同时，请向提供你的传感器的集成提交一个 issue，以便它能够设置正确的属性。

{% enddetails %}
