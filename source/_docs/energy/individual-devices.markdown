---
title: "集成单个设备的能耗"
description: "了解如何在 Home Assistant 家庭能源管理中添加单个设备能耗的信息。"
---

Home Assistant 可以将单个设备的能耗集成到 Home Assistant 中。这样你就可以看到单个设备对总能耗的影响。除了能耗之外，Home Assistant 还支持跟踪单个水表和燃气设备的用量，让你可以监控家中特定设备的用水量和燃气消耗量。

## 用于能源监测的硬件

### 智能插座

智能插座位于设备与电源插座之间，测量流经设备的电能。

根据你家中使用的协议，可以使用基于 Zigbee、Z-Wave 或 Wi-Fi 的插座。

### 智能继电器

智能继电器安装在你“普通”开关的后面，使其变得智能。它让你可以通过 Home Assistant 以及连接的按钮/开关来控制设备。

## 用于用水监测的硬件

要跟踪单个用水设备，你可以使用：

- 具备设备级监测功能的智能水表。
- 测量流向特定电器水流量的管道式流量计。
- 能自行上报用水量的智能电器（如洗衣机和洗碗机）。

有关水表硬件和集成的更多信息，请参阅[用水量文档](/home-assistant/docs/energy/water/)。

## 用于燃气监测的硬件

许多使用燃气的智能电器（如热泵）会将其消耗量上报给 Home Assistant。

有关燃气表硬件和集成的更多信息，请参阅[燃气用量文档](/home-assistant/docs/energy/gas/)。

## 带有功率（W）传感器的设备

一些智能设备（如空调机组和锅炉）只提供以瓦特为单位的功率传感器。你可以将此类设备及其功率传感器添加到**能源**仪表盘中，并创建一个根据功率计算能耗的能量传感器。详情请参阅[使用功率传感器或流量传感器](/home-assistant/docs/energy/faq/#using-a-power-sensor-or-a-flow-rate-sensor)。如果你想自行选择该传感器的设置，可以先使用 [Integration (Riemann sum integral) 集成](/home-assistant/integrations/integration/#energy)创建它，然后将其作为单个设备添加。有关设置用于**能源**仪表盘的实体的信息，请参阅[排查缺失的实体](/home-assistant/docs/energy/faq/#symptom-the-sensor-doesnt-appear-in-the-selection-list)。

<img src='/home-assistant/images/docs/energy/devices.png' alt='Graphic showing energy flowing from the home to individual devices.' style='border: 0;box-shadow: none; display: block; max-height: 400px; margin: 0 auto;'>

## 上游设备与层级关系

你可以通过将一个设备设置为另一个设备的“上游设备”来创建设备层级。这意味着你可以在能源配置中建立设备之间的父子关系。这适用于能源、水和燃气设备。

例如，假设有一个断路器监测某条电路的总能耗，同时也单独跟踪连接到该电路的各个设备。

对于用水量，你可能有一个主水管水表，以及洗衣机或洗碗机等电器的独立水表。如果不设置设备层级，Home Assistant 可能会重复计算这些用量。通过设置层级，它能理解这些关系，并准确显示单个设备的用量而不会重复计算。
要设置上游设备关系：

1. 将一个能源、水或燃气消耗实体添加为单个设备。
2. 然后，在配置其他单个设备时，你可以选择之前添加的单个实体作为它们的上游设备。

这种层级视图帮助你了解哪些设备从哪些来源消耗能源、水或燃气，并防止用量被重复计算。

{% important %}
要设置层级关系，你必须先将所有相关实体作为单个设备添加到能源仪表盘中。只有已列在单个设备下的设备才能被选为其他设备的“上游设备”。
{% endimportant %}

## Names of individual devices

On the Energy dashboard, an individual device is shown with the name of the device its sensor belongs to.
For a [child device](/docs/configuration/customizing-entities/#parent-and-child-devices), such as an outlet on a power strip, the name of the parent device comes first, unless the child device has its own area.
If two individual devices would get the same name, for example, because you added two sensors of the same device, the entity name is added to tell them apart.
A sensor that doesn't belong to a device is shown with its entity name. A statistic provided directly by an integration is shown with the statistic's name.

To show a different name on the Energy dashboard, set a display name:

1. Go to {% my config_energy title="**Settings** > **Dashboards** > **Energy**" %}.
2. Under **Individual electrical devices**, **Individual water devices**, or **Individual gas devices**, select the device.
3. Enter a **Display name**.
   - If the field is empty, it shows the name that is used by default.
4. Select **Save**.

The display name doesn't rename the device or its entities.
