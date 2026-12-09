---
title: "家庭能源管理"
description: "使用 Home Assistant 跟踪并了解您家中的能源使用情况。查看电力的去向，充分利用太阳能电池板，并节省账单开支。"
toc: false
---

Home Assistant 将您的家变成一幅清晰易读的图景，展示能源如何流入和流出。您可以查看从电网获取了多少电力以及何时获取，太阳能电池板今天产生了多少电量，家用电池的电量有多满，以及哪些电器在悄悄消耗您最多的电费。有了这些信息，您可以规划何时运行洗碗机，在电价便宜或电池板达到峰值时为汽车充电，并设置在后台悄悄为您省钱的自动化。

{% my energy badge %} {% my config_energy badge %}

能源仪表盘支持电力、燃气和水。对于每一种，您的使用情况被分为三种简单类型：您消耗的、您产生的以及您储存的。您可以从单一来源开始，甚至只是您的电表，然后逐步添加。您添加的每个来源都会让图景更加完整。

Home Assistant 是开放的，可与许多不同品牌的硬件配合使用，因此您不会被锁定在单一生态系统中。任何与 Home Assistant 集成的能源监测器、智能插头、太阳能逆变器或公用事业电表都可以向能源仪表盘提供数据。

## 设置能源仪表盘

要向仪表盘添加能源数据，请从您想要跟踪的来源或设备类型开始：

- [集成来自电网的用电量](/home-assistant/docs/energy/electricity-grid/)
- [集成您的太阳能电池板](/home-assistant/docs/energy/solar-panels/)
- [集成您的家庭用电量](/home-assistant/docs/energy/home-consumption/)
- [集成您的家用电池](/home-assistant/docs/energy/battery/)
- [集成您的燃气用量](/home-assistant/docs/energy/gas/)
- [集成您的用水量](/home-assistant/docs/energy/water/)
- [集成单个设备](/home-assistant/docs/energy/individual-devices/)

如果您有一个返回瞬时功率读数（W 或 kW）的传感器，要添加一个返回能源使用量或发电量（kWh）的传感器，请参阅 [Riemann sum integral 集成](/home-assistant/integrations/integration/#energy)。

您还可以在能源仪表盘中将功率传感器与能源传感器一起配置。功率输入接受具有 `state_class: measurement` 和适当单位（例如 `W` 或 `kW`）的传感器。

<img src='/home-assistant/images/docs/energy/energy-overview.png' alt='Visual representation of how all different energy forms relate.' style='border: 0;box-shadow: none;'>

### 添加建议的电表

Home Assistant 会建议您尚未添加到能源仪表盘的能源、燃气和水表。
您可以通过几个步骤添加建议的电表，而无需搜索其传感器。
只有已经拥有长期统计数据的电表才会被建议。
如果您期望的电表缺失，请参阅[传感器未出现在选择列表中](/home-assistant/docs/energy/faq/#symptom-the-sensor-doesnt-appear-in-the-selection-list)。

1. Go to {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}.
2. Open the **Electricity**, **Gas**, or **Water** tab.
   - If there are meters to suggest, they are listed at the top of the tab.
   - To check a meter before you add it, select its name. This opens its {% term "more info dialog" %}.
3. If a meter has an **Add as** list, choose what the meter measures, such as **Grid consumption**, **Solar production**, or **Individual device**.
4. Select **Add**.
   - The settings for that source or device open, with the meter already selected.
5. Check the settings and select **Save**.
   - Result: The meter is added to your Energy dashboard.

If you don't want to add a meter, select **Dismiss**.
The meter is no longer suggested to you, but you can still add it manually. Dismissing a meter does not delete its sensor.
When more than three meters are suggested on a tab, select **Dismiss all** to dismiss all of them at once.

To have a dismissed meter suggested again:

1. Open the tab where you dismissed the meter, select the three dots {% icon "mdi:dots-vertical" %} menu, and then select **Show dismissed meters**.
   - The menu item shows how many meters you dismissed on this tab. It is only shown if you dismissed a meter.
2. Under **Dismissed** (or **Dismissed meters** when no active suggestions remain), select **Restore** next to the meter.
   - To add the meter right away instead, select what it measures in the **Add as** list, and then select **Add**.
3. To hide the list again, select the three dots {% icon "mdi:dots-vertical" %} menu, and then select **Hide dismissed meters**.

## 自定义能源仪表盘

能源仪表盘是根据您配置的能源来源和设备生成的。您可以在不更改能源来源的情况下显示或隐藏单个卡片。这使您可以让仪表盘专注于您最常用的图表和摘要。

在自定义仪表盘之前，请至少添加一个能源来源或设备。如果没有配置任何来源或设备，**Customize energy** 对话框将没有卡片可显示。

要在能源仪表盘上显示或隐藏卡片：

1. 前往 {% my config_energy title="**Settings** > **Dashboards** > **Energy** > **Edit dashboard**" %}。
2. 在工具栏中，选择 **Customize cards**。
3. 在 **Customize energy** 对话框中，展开一个部分，例如 **Overview**、**Electricity**、**Gas**、**Water** 或 **Now**。
4. 打开或关闭每张卡片的开关。
5. 选择 **Save**。

您的卡片选择适用于整个 Home Assistant 系统的能源仪表盘，而不仅仅是您的浏览器或用户账户。您保持可见的卡片将继续使用与之前相同的能源数据和日期控件。

### 不可用的卡片

**Customize energy** 对话框中的某些卡片可能不可用。当卡片所需的能源来源或设备未配置时，该卡片不可用。例如，太阳能卡片需要太阳能电池板来源。

要使不可用的卡片可用，请在能源设置页面上添加相应的来源或设备。该对话框仅显示在您当前能源配置下至少有一张卡片可用的部分。

### 隐藏的仪表盘标签页

如果您隐藏了能源仪表盘标签页中的所有卡片，Home Assistant 会隐藏该标签页。Home Assistant 会保留至少一个可用标签页，因此仪表盘不会变空。

要重新显示隐藏的卡片或标签页，请返回 **Customize cards**，重新打开该卡片的开关，并保存您的更改。

## 合并同类型的来源

如果您有多个相同类型的来源，例如两种电网电价、多个太阳能电池板阵列或两个水表，能源仪表盘可以将它们显示为每种类型一个条目。例如，您所有的太阳能电池板将在图表中显示为一个 **Solar** 系列。这只会改变数据的显示方式。您的能源配置保持不变。

要合并同类型的来源：

1. 打开 {% my energy title="Energy dashboard" %} 并前往 **Electricity**、**Gas** 或 **Water** 标签页。
2. 在页面底部的日期选择器中，选择 **Menu** {% icon "mdi:dots-vertical" %} > **Combine sources**。

要再次单独显示每个来源，请再次选择 **Combine sources**。

**Combine sources** 选项仅在至少有一种来源类型拥有两个或更多来源的标签页上显示。只有单一来源的类型看起来始终相同。Home Assistant 会在您的浏览器中记住您的选择，并将其应用于 **Electricity**、**Gas** 和 **Water** 标签页。**Summary** 标签页始终合并来源，因此该选项不会在那里显示。
