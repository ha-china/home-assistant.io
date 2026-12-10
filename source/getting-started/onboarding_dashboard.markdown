---
title: "仪表盘简介"
description: "了解 Home Assistant 为你构建的概览仪表盘，并为厨房创建你的第一个仪表盘，包含时间、天气预报和你的购物清单。无需编写代码。"
---
仪表盘展示您家中的状态，并让您控制它。
本页介绍 **概览** 仪表盘。
然后，您为厨房创建自己的仪表盘。
它显示时间、天气预报和您的购物清单。

## 仪表盘、视图和卡片

您从侧边栏打开仪表盘。
一个仪表盘有一个或多个视图，即它的标签页。
每个视图显示卡片。
卡片显示一个 {% term device %} 或一个 {% term entity %}，并且通常让您控制它。
例如，一张卡片可以显示一个 {% term light %}，并让您打开或关闭它。

Home Assistant 自带几个[内置仪表盘](/dashboards/dashboards/#home-assistant-built-in-dashboards)。
例如 **概览**、**能源** 和 **历史**。

## 概览仪表盘

**概览** 仪表盘是您在初始设置后看到的第一个页面。
Home Assistant 根据您的 {% term devices %} 和 {% term areas %} 构建它，并保持其更新。

![概览仪表盘，包含欢迎消息、收藏夹部分、按楼层分组的区域磁贴，以及灯光、气候、安防、媒体播放器、维护和能源的摘要](/images/dashboards/overview-dashboard.png)

顶部是您的收藏夹。
在它们下方，每个区域都有一个磁贴，按 {% term floor %} 分组。
没有区域的设备位于 **设备** 磁贴后面。
诸如 **灯光** 和 **气候** 之类的摘要会告诉您正在发生什么。

要充分利用 **概览** 仪表盘，请[创建您的区域](/docs/organizing/areas/#creating-an-area)并[将您的设备分配到这些区域](/docs/organizing/areas/#assigning-an-area-to-multiple-items)。

## 更改概览仪表盘

要更改 **概览** 仪表盘，请使用以下任务之一：

- [个性化概览仪表盘](/dashboards/dashboards/#personalizing-the-overview-dashboard)
- [在概览仪表盘上添加、移除和重新排序收藏夹](/dashboards/dashboards/#adding-removing-and-reordering-favorites-on-the-overview-dashboard)
- [在概览仪表盘上移动卡片](/dashboards/dashboards/#moving-a-card-on-the-overview-dashboard)
- [从概览仪表盘删除卡片](/dashboards/dashboards/#deleting-a-card-from-the-overview-dashboard)

## 教程：创建厨房仪表盘

在本教程中，您为厨房创建一个仪表盘。
它显示时间、天气预报和您的购物清单。
您将学习两种添加卡片的方式、如何更改卡片以及如何排列卡片。
在您自己的仪表盘上，由您决定哪些卡片放在哪里。
**概览** 仪表盘保持原样。

在初始设置期间，Home Assistant 为您设置了购物清单和天气预报。
您将在本教程中使用它们，因此不需要任何 {% term devices %}。

前提条件：

- 您以管理员身份登录。

### 第 1 步：创建仪表盘

1. 从头创建一个新仪表盘，标题为 `Kitchen`。
   - 有关步骤，请参阅[创建新仪表盘](/dashboards/dashboards/#creating-a-new-dashboard)。
2. 打开 **厨房** 仪表盘，然后在右上角选择 **编辑仪表盘** {% icon "mdi:pencil" %}。
   - 结果：该仪表盘有一个分区，名为 **新分区**。

### 第 2 步：添加天气预报

天气预报针对您在初始设置期间选择的家庭位置。
要更改位置，请按照[编辑家庭信息](/docs/configuration/basic/#editing-the-home-information)中的步骤操作。
预报会自动跟随新位置。
如果您在初始设置期间没有选择位置，则您还没有天气预报。
在这种情况下，请先设置您的家庭位置，然后添加 [Met.no](/integrations/met/) {% term integration %}。

1. 在该分区中，选择 **添加卡片** {% icon "mdi:plus" %}。
2. 在 **按实体** 标签页上，选择您家的天气 {% term entity %}。
   - 该实体具有您在初始设置期间为家指定的名称。
3. 从建议的卡片中，选择 **天气预报 - 每日**。
   - 结果：天气预报卡片已添加到该分区。

### 第 3 步：添加购物清单

1. 选择 **添加卡片** {% icon "mdi:plus" %}，然后在 **按实体** 标签页上，选择 **购物清单**。
2. 从建议的卡片中，选择 **待办清单**。
   - 结果：购物清单已添加到天气预报下方。
3. 要为卡片命名，请选择该卡片，然后输入 **标题**。
   - 例如，输入 `Groceries`。
4. 选择 **保存**。
   - 结果：购物清单显示其新名称。

### 第 4 步：添加时钟

1. 选择 **添加卡片** {% icon "mdi:plus" %}，然后在 **按卡片** 标签页上，选择 **时钟**。
   - 结果：时钟卡片的设置打开。
2. 要显示带指针的时钟，请在 **时钟样式** 下选择 **模拟**。
3. 在 **时钟大小** 下，选择 **大**。
4. 要更改卡片的大小，请在 **布局** 标签页上关闭 **使用推荐大小**。
   - 要尝试不同的大小，请拖动滑块。水平滑块设置宽度，垂直滑块设置高度。
   - 要让时钟填满分区的宽度，请打开 **全宽**。
5. 选择 **保存**。
   - 结果：时钟已添加到购物清单下方。

### 第 5 步：排列卡片

1. 要首先显示时钟，请将其拖到天气预报上方。
2. 在右上角，选择 **完成**。
   - 结果：您的厨房仪表盘显示时间、天气预报和您的购物清单。

要添加更多卡片并在以后更改它们，请参阅[仪表盘卡片](/dashboards/cards/)。

## 下一步：集成

要继续本教程，请选择下面的按钮以了解 {% term integrations %}。

{% include getting-started/next_step.html step="Integrations" link="/getting-started/integration/" %}

## 相关主题

- [仪表盘](/dashboards/)
- [管理仪表盘](/dashboards/dashboards/)
- [仪表盘卡片](/dashboards/cards/)
- [区域](/docs/organizing/areas/)
- [Meteorologisk institutt (Met.no)](/integrations/met/)
- [购物清单](/integrations/shopping_list/)
- [时钟卡片](/dashboards/clock/)
