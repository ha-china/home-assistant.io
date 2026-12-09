---
title: "使用表格"
description: "筛选表格中的项目。"
related:
  - docs: /docs/organizing/floors/
    title: 楼层
  - docs: /docs/organizing/labels/
    title: 标签
  - docs: /docs/organizing/areas/
    title: 区域
  - docs: /docs/organizing/categories/
    title: 类别
  - docs: /docs/organizing/
    title: 对资产进行分组
  - docs: /docs/configuration/customizing-entities/#disabling-or-enabling-an-entity
    title: 禁用或启用实体
---

**设置**下的许多页面都以表格形式显示其项目，例如您的设备、实体、自动化和辅助元素。根据表格的不同，您可以搜索、筛选、分组、排序、一次选择多个项目，以及选择要显示哪些列。

如果您已将项目[整理](/home-assistant/docs/organizing/)到楼层、区域、标签或类别中，您可以使用它们来筛选和分组表格。

## 在表格中选择多个项目

选择多个项目可以让您同时更改它们，而不是逐个更改。

1. 在表格上方，选择 {% icon "mdi:format-list-checks" %} **进入选择模式**按钮。

   ![截图指出 Home Assistant 中表格工具栏的启用选择模式按钮](/home-assistant/images/blog/2024-04/enable-selection-mode.png)

2. 选择您想要更改的项目。要一次选择所有内容，请打开选择菜单并选择**全选**。

   ![在列表中选择多个元素](/home-assistant/images/organizing/multiselect_01.png)

3. 将您的更改应用到所有选中的项目，例如[添加标签](/home-assistant/docs/organizing/labels/)或[启用或禁用实体](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)。

## 筛选表格中的项目

筛选器可以缩小表格范围，让您只看到匹配的项目。

1. 在表格上方，选择**筛选器**。

   ![选择筛选按钮](/home-assistant/images/organizing/filters_01.png)

2. 在筛选面板中，选择您想要查看的内容。
   - 可用的筛选器取决于表格。例如，一旦您创建了[楼层](/home-assistant/docs/organizing/floors/)、[区域](/home-assistant/docs/organizing/areas/)、[标签](/home-assistant/docs/organizing/labels/)和[类别](/home-assistant/docs/organizing/categories/)，就可以按它们进行筛选。
   - 要查找还没有区域的项目，请在区域筛选器中选择**无区域**。
   - 要移除筛选器，请选择**清除筛选**。

   ![截图显示表格可以拥有的筛选面板，让您轻松找到所需内容](/home-assistant/images/organizing/filter-panel.png)

### 按楼层和区域筛选

在**区域**筛选器中，区域列在它们所属的[楼层](/home-assistant/docs/organizing/floors/)之下：

- 选择一个楼层会选择其所有区域。在自动化和脚本页面上，这还会显示以该楼层本身为目标的项目。
- 如果您取消选择已选楼层中的一个区域，其其他区域保持选中状态，该楼层显示为部分选中。
- 如果您选择了一个楼层的所有区域，该楼层会再次被选中。

### 按状态筛选实体

在实体页面上，**状态**筛选器将相反的状态成对分组：

- **可用性**：**可用**和**不可用**
- **激活**：**已启用**和**已禁用**
- **可见性**：**可见**和**隐藏**

选择一对的名称会同时选中它的两个状态。已禁用的实体会被视为**不可用**，因为它在禁用期间没有状态。

### 按设备类型筛选实体

在实体页面上，**设备类型**筛选器只显示您所选[设备类型](/home-assistant/integrations/homeassistant/#device-class)的实体，例如**温度**或**运动**。您可以选择多个设备类型。

设备类型来自实体的状态。已禁用的实体没有状态，因此不匹配任何设备类型。

您还可以在表格上方的搜索框中输入设备类型的名称，以查找该设备类型的实体。

## 对表格中的项目进行分组和排序

分组将相关项目放在同一个标题下。与筛选不同，它不会隐藏任何内容：所有项目都保留在表格中。

1. 在表格上方，选择**分组依据**并选择如何对项目进行分组。
   - 可用的选项取决于表格。例如，您可以按制造商对设备进行分组，按域名对实体进行分组。
   - 要恢复为平铺列表，请选择**不分组**。

   ![选择分组依据按钮](/home-assistant/images/organizing/table_group_01.png)

2. 要折叠或展开分组，请选择一个分组标题。要一次对所有分组执行此操作，请使用**分组依据**菜单中的**全部折叠**或**全部展开**。

   ![折叠分组](/home-assistant/images/organizing/table_group_collapse.png)

3. 要对项目排序，请选择**排序依据**并选择一列。您也可以选择一个列标题按该列排序。再次选择它可以反转顺序。

## 自定义列

您可以选择表格显示哪些列，以及它们的顺序。

1. 在表格上方，选择 {% icon "mdi:table-cog" %} **自定义表格**按钮。
2. 要隐藏或显示某一列，请选择其旁边的 {% icon "mdi:eye" %} 或 {% icon "mdi:eye-off" %} 图标。
3. 要更改顺序，请通过 {% icon "mdi:drag-horizontal-variant" %} 手柄将某一列拖动到新位置。
4. 要恢复原始布局，请选择**恢复默认设置**。

   ![屏幕录制演示如何显示、隐藏和重新排列列](/home-assistant/images/organizing/customize_columns.webp)

有些列默认是隐藏的。例如：

- 在实体表格中，**设备类型**列显示每个实体的设备类型。
- 在设备表格中，**序列号**列显示每个设备的序列号（如果集成提供了序列号）。

与其他列一样，您可以按这些列对表格排序，搜索框也能在其中查找文本。

Home Assistant 会记住您对每个表格的设置，包括排序、分组和列。这些设置存储在您的浏览器中，因此在其他设备或浏览器上，您将从默认布局开始。
