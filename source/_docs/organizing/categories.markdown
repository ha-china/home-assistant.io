---
title: "分类"
description: "使用分类对表格中的项目进行分组和筛选"
related:
  - docs: /docs/organizing/areas/
    title: 区域
  - docs: /docs/organizing/floors/
    title: 楼层
  - docs: /docs/organizing/labels/
    title: 标签
---

分类（category）可让您对表格中的项目进行分组和筛选。与标签类似，分类允许不考虑项目的物理位置进行分组。

例如，在自动化页面上，您可以创建“通知”或“NFC 标签”等分类，以便对自动化进行分组或筛选查看。这些分类仅在自动化页面上对自动化进行分组，在其他任何地方都不起作用。分类对于每个表格都是唯一的。自动化页面的分类可以与场景、脚本或辅助元素设置页面的分类不同。

## 创建分类

按照以下步骤创建新分类。

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %} 并打开相应的标签页。
2. 在左上角，选择 **Filters** 按钮。

    ![Select the filter button](/home-assistant/images/organizing/filters_01.png)
3. 选择 **Category**，然后选择 **Add category**。
4. 输入名称，选择图标，然后选择 **Add**。

   结果：新分类已创建。

## 分配分类

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %} 并打开相应的标签页。
2. 要为单个项目分配分类：
   - 在列表中找到该项目，并选择三个点 {% icon "mdi:dots-vertical" %} 菜单。
   - 选择 **Assign category**，并从列表中选择分类。
   - 如果列表中没有该分类，请选择 **Add new category** 并创建一个新分类。
3. 要为多个项目分配分类：
   - 选择 {% icon "mdi:format-list-checks" %} **Enter selection mode** 按钮。
     - 结果：列表顶部会出现一个栏。
   - 从列表中选择所有要应用分类的项目。
   - 在该栏中，选择 **Move to category**。然后从列表中选择分类。
     - 在手机上，选择 **Action** > **Move to category**。
4. 应用分类后，表格项目将按这些分类进行分组。
   - 示例中显示了 2 个分类：Coffee 和 housekeeping。

    ![Group table items by category](/home-assistant/images/organizing/category_02.png)

## 编辑或删除分类

要重命名或删除分类，请按照以下步骤操作：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %} 并打开相应的标签页。
2. 在左上角，选择 **Filters** 按钮。

    ![Select the filter button](/home-assistant/images/organizing/filters_01.png)
3. 在列表中找到要编辑的分类，并选择其旁边的三个点 {% icon "mdi:dots-vertical" %} 菜单。
4. 选择 **Edit category** 或 **Delete category**。

    ![Screenshot showing the edit and delete buttons for categories](/home-assistant/images/organizing/edit-delete-category.png)
