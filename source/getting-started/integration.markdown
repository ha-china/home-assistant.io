---
title: "教程：添加你的第一个集成"
description: "将你的第一个集成添加到 Home Assistant。从一千多个品牌中选择，大多数设置均可通过用户界面完成。"
---
在本教程中，你将添加你的第一个 {% term integration %}。集成将 Home Assistant 连接到你的设备和服务。Home Assistant 可与来自一千多个品牌的设备和服务配合使用，其中大多数你都可以通过用户界面分几步添加。

## 你将构建的内容

你将添加 **Workday** 集成。它会告诉 Home Assistant 某一天在你的国家是工作日、休息日还是节假日。你不需要智能设备就能使用它。

最后，你将拥有一个 Workday 传感器，用于显示明天是否为工作日。在[下一个教程](/home-assistant/getting-started/automation/)中，你将在自动化中使用这个传感器。

在此过程中，你将学习以下内容：

- 如何添加集成。
- 在哪里找到集成的页面，以及它提供的实体。
- 如何重命名服务及其提供的传感器。

## 前提条件

- 你已[安装 Home Assistant](/home-assistant/installation/) 并完成[初始设置](/home-assistant/getting-started/onboarding/)。

## 第 1 步：添加 Workday 集成

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
   - 结果：**集成**页面显示你已有的集成。Home Assistant 已为你添加了其中一些。
2. 在右下角，选择**添加集成**。
   - 结果：**添加设备或集成**对话框打开。
3. 在搜索字段中，输入 `workday` 并选择 **Workday**。
4. 在**国家/地区**下，选择你的国家/地区，然后选择**提交**。
   - Workday 使用国家/地区来查找你的公共假日。
5. 检查选项，然后选择**提交**。
   - **包含的日期**列出了你工作的日期，即周一至周五。例如，如果你周一不上班，请移除周一。
   - 将**偏移**设置为 `1`。这样传感器就会显示明天是否为工作日。自动化教程需要用到这一点。
   - 要添加你所在地区的假日，请打开**国家/地区设置**，并在**国家/地区下级行政区**下选择你的地区。
6. 在**名称和分配**对话框中，选择**跳过并完成**。
   - 你可以在此处将 Workday 添加到 {% term area %}，但并非必须。Workday 不与房间关联。如果你选择了区域，按钮会变为**完成**。
   - 结果：**Workday** 出现在**集成**页面的列表中。

## 第 2 步：查找 Workday 实体

每个集成都有自己的页面。页面会列出该集成的条目，以及每个条目提供的内容。

1. 在**集成**页面上，选择 **Workday**。
   - 结果：集成页面打开。页面会列出你的 Workday 条目，其名称取自你的国家/地区和地区。例如，条目名称为 **Workday Sensor US**，如果你选择了地区，则为 **Workday Sensor US CA**。
2. 在该条目上，选择 **1 个服务**。
   - 结果：服务页面打开。页面显示以下内容：
     - Workday 的两个 {% term entities %}。一个是二进制传感器，用于显示明天是否为工作日；另一个是日历。
     - 使用该服务的自动化、脚本和场景。
     - 该服务的活动，例如变更和更新。

## 第 3 步：重命名 Workday 服务

1. 在服务页面的右上角，选择**编辑设置** {% icon "mdi:pencil" %}。
2. 在**名称**字段中，输入 `Workday`。
3. 选择**更新**。
   - 结果：该服务名为 **Workday**。二进制传感器使用相同的名称。

## 第 4 步：检查 Workday 传感器

1. 在**传感器**下，选择该二进制传感器。
   - 结果：如果明天是工作日，传感器显示**开启**；如果不是，则显示**关闭**。

你已添加了你的第一个集成。现在你已准备好，可以在自动化中使用 **Workday** 了。

## 后续步骤

- 在[自动化教程](/home-assistant/getting-started/automation/)中使用 Workday 传感器。
- 为另一个国家/地区再次添加 Workday。例如，添加它以了解你在另一个国家/地区的同事何时休假。在 Workday 集成页面上，选择**添加服务**，并按照[第 1 步](#step-1-add-the-workday-integration)中的相同步骤操作。有关多次添加集成的更多信息，请参阅[添加集成的另一个实例](/home-assistant/common-tasks/general/integrations/#adding-another-instance-of-an-integration)。
- 添加 Home Assistant 发现的设备。例如智能电视、打印机或扬声器。在**集成**页面的**已发现**下，选择设备上的**添加**，然后按照屏幕上的步骤操作。
- 在**添加设备或集成**对话框中查找其他集成。要从仪表盘打开它，请选择**添加到 Home Assistant** {% icon "mdi:plus" %} > **添加设备或集成**。在窄屏设备（例如手机）上，选择三点 {% icon "mdi:dots-vertical" %} 菜单 > **添加到 Home Assistant** > **添加设备或集成**。在对话框中，你可以执行以下操作：
  - 在**添加设备**下，选择**已发现**以查看 Home Assistant 找到的设备。如果你使用 Zigbee、Z-Wave 或 Matter，你还会找到添加该类型设备的按钮。
  - 在**浏览**下，你可以按品牌找到所有集成。要改为按类别查找，请选择**浏览方式：品牌**并选择**类别**。对话框会在此浏览器中记住你的选择。
  - 要仅显示无需云服务即可工作的集成，请选择**连接：全部**并选择**本地**。要仅显示使用云服务的集成，请选择**云**。
- 浏览[集成列表](/home-assistant/integrations/)。

{% include getting-started/next_step.html step="Automate Home Assistant" link="/getting-started/automation/" %}
