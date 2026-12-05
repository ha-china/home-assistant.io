---
title: "添加集成"
description: "将你的第一个集成添加到 Home Assistant。可从一千多个品牌中选择，大多数设置都可以通过用户界面完成。"
---
让我们从添加你的第一个 {% term integration %} 开始。Home Assistant 支持来自一千多个品牌的设备和服务，其中大多数只需几个步骤即可通过用户界面添加。

在本教程中，你将使用 **Workday** 集成。它可用于基于工作日、休息日或节假日进行自动化。本教程不需要任何智能设备。

## 前提条件

本教程假设你已经[安装了 Home Assistant](/installation/)，并且至少完成了[入门步骤](/getting-started/onboarding/)。

## 添加集成

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
   - 集成页面会显示你已安装的所有集成。其中一些是自动安装的。
   - 如果在你的网络中发现了设备，你会在 **Discovered** 部分看到它们。
2. 如果有为你发现的设备，你现在就可以添加它们。
   - 在 **Discovered** 下，在集成上选择 **Add**。
   - 如果需要额外配置，请按照界面中的步骤操作。
   - 如果没有发现任何设备，不用担心。你将在下一步中添加一个集成。
3. 在右下角，选择 **Add integration**。
4. 输入 `workd` 并选择 **Workday** 集成。
5. 选择你的国家/地区，然后选择 **Submit**。
   - 该国家/地区用于确定当地的节假日。
6. 配置选项，然后选择 **Submit**。
   - 例如，如果周一对你来说不是工作日，在 **Days to include** 下，选择周一旁边的“x”。
   - 要检查明天是否是工作日，在 **Offset** 下输入 `1`。
   - 要包含地区性节假日，在 **Subdivision of country** 下选择你的地区。
7. 在 **Name and assign** 对话框中，选择 {% term area %}，例如办公室，然后选择 **Finish**。
8. 现在你可以在列表中看到 **Workday** 集成了。
   - {% icon "mdi:party-popper" %} 恭喜！你已经添加了你的第一个集成。大功告成。

## 查找设备或集成

当你选择 **Add integration** 时，会打开 **Add device or integration** 对话框。
使用搜索字段查找品牌、类别、集成和辅助元素（helper），或者浏览可用选项。
你也可以从仪表盘的三点 {% icon "mdi:dots-vertical" %} 菜单中选择 **Add device or integration** 来打开该对话框。

- 如果显示 **Discovered**，选择它以设置 Home Assistant 在你的网络上发现的设备。
- 使用 Zigbee、Z-Wave 或 Matter 快捷方式，开始使用该协议添加设备。设置流程会引导你完成所需的集成设置。
- 使用 **Browse by** 在 **Brand** 和 **Category** 之间切换。类别可以帮助你根据集成的功能查找集成，即使你不知道品牌或集成名称。
- 使用 **Connection** 显示 **Local**、**Cloud** 或 **All** 集成。

选择设备或集成后，请按照其设置说明操作。

## 查看集成详情

1. 选择 **Workday** 集成。
   - 结果：集成页面打开。它会列出你的 Workday 条目，例如根据你的国家/地区命名为 **Workday Sensor US**。
2. 选择 **1 service**。
   - 结果：服务页面打开。它显示以下内容：
     - 该集成提供的两个 {% term entities %}：一个在工作日时处于开启状态的二进制传感器，以及一个日历。
     - 相关自动化、脚本和场景的列表。
     - 与该服务相关的更新和更改的活动记录。

## 修改集成

1. 要重命名该条目，请返回集成页面。在该条目上，选择 **Menu** {% icon "mdi:dots-vertical" %} > **Rename**。
2. 你还可以添加另一个 Workday {% term sensor %}。例如，如果你想了解你的同事什么时候放假。
   - 在集成页面上，选择 **Add service**。
   - 选择你感兴趣的国家/地区，并定义你的选项。
3. 就是这样！{% icon "mdi:party-popper" %}
   - {% icon "mdi:checkbox-outline" %} 你已经了解了集成页面的概况，并知道在哪里可以找到集成页面以及包含其实体的服务页面。
   - {% icon "mdi:checkbox-outline" %} 你已经学会了如何重命名集成条目以及添加另一个条目。
   - 要查找更多集成，请查看[集成](/integrations/)页面。
   - 现在你已经可以在自动化中使用 **Workday** 了。

{% include getting-started/next_step.html step="Automate Home Assistant" link="/getting-started/automation/" %}
