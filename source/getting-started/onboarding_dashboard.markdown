---
title: "仪表盘简介"
description: "仪表盘是您在 Home Assistant 中查看和控制智能家居的方式。可视化构建，无需编写代码。"
---

仪表盘是您在 Home Assistant 中查看和控制智能家居的方式。它们由卡片和视图组成，您可以通过拖放以可视化方式构建，因此无需编写代码。

## 仪表盘的类型

在左侧边栏中，您会看到不同仪表盘的名称。Home Assistant 开箱即用自带[多种仪表盘类型](/home-assistant/dashboards/dashboards/)，例如：

- 概览
- 能源
- 地图
- 活动
- 历史
- 待办事项列表

## 仪表盘的元素

仪表盘的主要元素是卡片和视图。

卡片是用户界面中的一个元素，用于显示有关智能 {% term device %}、{% term service %} 或 {% term entity %} 的信息，甚至允许您控制它们，具体取决于[卡片的类别](/home-assistant/dashboards/cards/#card-categories)。有关卡片以及如何编辑它们的更多信息，请参阅[卡片](/home-assistant/dashboards/cards/)页面。

视图是仪表盘内的一个标签页，以特定布局显示卡片。布局由视图类型决定。仪表盘可以有一个或多个视图，对于每个视图，您可以选择要显示的卡片以及使用的视图类型。有关视图以及如何编辑它们的更多信息，请参阅[视图](/home-assistant/dashboards/views/)页面。

以下截图中的卡片显示在仪表盘的[分区视图](/home-assistant/dashboards/sections/)中。在上方的菜单栏中，每个图标代表一个不同的标签页，即一个视图。

<p class='img'>
    <img src="/home-assistant/images/dashboards/sections_view.png" alt="A fully populated dashboard in sections view layout"/>
    以分区视图布局显示的完整仪表盘
</p>

## 初识概览仪表盘

**概览**[仪表盘](/home-assistant/dashboards/)是您在[引导流程](/home-assistant/getting-started/onboarding)之后看到的第一个页面。

如果您刚刚完成引导，您的仪表盘几乎是空的。它采用[分区视图](/home-assistant/dashboards/sections/)布局，并显示自动检测到的设备的卡片。

以下卡片会自动出现在您的**概览**仪表盘上：

- 一个[实体（entities）](/home-assistant/dashboards/entities/)卡片，显示被定义为 Home Assistant 所有者的人员。它显示该人员的姓名和 {% term state %}。
  - 您可以跟踪人员是否在家，并基于此创建自动化。例如，当所有人都离开家时调低暖气。有关基于在场的自动化的更多信息，请从[在场检测](/home-assistant/getting-started/presence-detection/)开始。
- 一个[天气预报](/home-assistant/dashboards/weather-forecast/)卡片，显示您所在位置的天气（如果您在引导过程中提供了位置信息）。

您的仪表盘可能看起来大不相同，这取决于您家中的智能设备。例如，如果您有以下设备，它们将被检测到：

- 连接到 Wi-Fi 的智能音箱，例如 Sonos 音箱。
  - 结果：您的**概览**仪表盘上将显示一个[媒体控制](/home-assistant/dashboards/media-control/)卡片。
- 蓝牙温度传感器和 Home Assistant 中的蓝牙模块。
  - 结果：您的**概览**仪表盘上将显示[实体（entities）](/home-assistant/dashboards/entities/)卡片。
  - 请注意，如果您的 Home Assistant 尚未有蓝牙模块，您家中的蓝牙设备将不会自动显示。
- 光照传感器。
  - 结果：您的**概览**仪表盘上将显示[实体（entities）](/home-assistant/dashboards/entities/)卡片，其中包含一些灯的状态。

如果您的 Home Assistant 有其他控制器，例如 [Zigbee](/home-assistant/integrations/zha/) 或 [Z-Wave](/home-assistant/integrations/zwave_js/) 控制器，并且您有 Zigbee 或 Z-Wave 设备，这些设备可能会被检测到并显示在**概览**仪表盘上。在那里，您会看到代表控制元素的卡片，例如，允许您：

- 调节通风。
- 更改灯光的颜色。
- 打开智能电视并启动 YouTube。

不过，这些设备通常需要先进行配对。

## 创建新仪表盘

默认的**概览**仪表盘会在您添加新设备时自动更新。但是，一旦您开始编辑默认仪表盘，它就不再自动更新。因此，我们在这里从添加一个新仪表盘开始。这样我们可以保留默认的**概览**仪表盘。

按照[创建新仪表盘](/home-assistant/dashboards/dashboards/#creating-a-new-dashboard)中的步骤操作。

## 在新仪表盘中编辑卡片

本节介绍如何在最近创建的仪表盘中编辑卡片，即如何：

- 更改天气预报卡片的详细信息。
- 添加一个新的天气预报卡片。
- 更改卡片的位置。

1. 打开您的新仪表盘。它上面可能还没有太多内容。
   - 如果您家中有智能家居设备，其中一些可能已自动连接。
   - 有些卡片是默认存在的，例如天气预报卡片，以及一个显示设置系统的人员的卡片。

2. 例如，要编辑天气预报卡片，请选中它，然后选择齿轮图标 {% icon "mdi:cog-outline" %}。
3. 根据需要更改任何单位或其他详细信息，例如名称和图标。
   - 不要更改**实体 ID**。
   - 完成后，选择**更新**。

4. 对于接下来的操作，您需要编辑您的仪表盘。在屏幕右上角，选择 {% icon "mdi:pencil" %} 按钮。
5. 在**编辑仪表盘**对话框中，转到三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**接管控制**。
   - 请注意，编辑仪表盘意味着您正在接管它的控制权。当有新的 {% term entities %} 或仪表盘组件可用时，仪表盘将不再自动更新。此操作无法撤销。不过，您可以创建一个新的默认仪表盘。
   - 阅读对话框中的文本，如果您同意，请选择**接管控制**。

6. 现在您可以为这个天气 {% term service %} 添加一个新卡片。
   - 再次选择天气预报卡片，转到三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**服务信息**。
   - 在**传感器**下，选择**添加到仪表盘**。
   - 在**选择视图**对话框中，从下拉列表中选择您的仪表盘，然后选择**下一步**。
   - 在建议对话框中，选择**选择其他卡片**。

7. 在对话框的**按卡片**标签页中，选择**天气预报**卡片。
8. 在**天气预报卡片配置**对话框中：
   - 选择要在卡片上显示的详细信息，然后选择**保存**。
   - 返回编辑窗口，选择**完成**。
   - 结果：您会在仪表盘上看到新的天气预报卡片。

9. 如果您想从仪表盘中删除另一个天气预报卡片：
   - 在右上角，选择 {% icon "mdi:pencil" %} 按钮以返回编辑模式。
   - 不要选中该卡片。转到卡片右下角的三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**删除**。

10. 最后，要将天气预报卡片移动到左上角：
    - 在卡片底部，选择数字或使用减号按钮输入 `1`。
    - 如果您想移动其他卡片，请更改它们上面的数字。
    - 完成后，在右上角选择**完成**。

11. 如果您想更改另一个卡片的配置，请再次选择 {% icon "mdi:pencil" %} 按钮，然后在该卡片上选择**编辑**。

恭喜！您已经完成了第一次仪表盘自定义。

## 进一步了解仪表盘

如果您想进一步了解仪表盘、视图和卡片，请查看以下主题：

1. 查看[仪表盘简介](/home-assistant/dashboards/)并了解[仪表盘类型](/home-assistant/dashboards/dashboards)。
2. 进一步了解[视图类型](/home-assistant/dashboards/views/)
3. 学习如何向视图[添加卡片](/home-assistant/dashboards/cards/#adding-cards-to-your-dashboard)。

## 下一步：集成

要继续本教程，请选择下面的按钮以了解 {% term integrations %}。

{% include getting-started/next_step.html step="Integrations" link="/getting-started/integration/" %}

## 相关主题

- [仪表盘](/home-assistant/dashboards/)
- [视图](/home-assistant/dashboards/views/)
- [向视图添加卡片](/home-assistant/dashboards/cards/#adding-cards-to-your-dashboard)
