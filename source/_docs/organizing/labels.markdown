---
title: "标签"
description: "为您的区域、设备、实体、自动化、脚本和辅助元素添加标签。然后按标签筛选，或对具有该标签的所有实体运行动作。"
related:
  - docs: /docs/organizing/areas/
    title: 区域
  - docs: /docs/organizing/floors/
    title: 楼层
  - docs: /docs/organizing/categories/
    title: 类别
  - docs: /template-functions/#label
    title: 在模板中使用标签
---

Home Assistant 中的标签可以将元素分组，而不受其物理位置或类型的限制。标签可以分配给区域、设备、实体、自动化、场景、脚本和辅助元素。标签可以在自动化和脚本中作为动作的目标使用。标签还可以用于筛选数据。

例如，您可以筛选设备列表，只显示带有 `heavy energy usage` 标签的设备，或者在没有太多太阳能可用时关闭这些设备。

## 创建标签

按照以下步骤在**标签**视图中创建新标签。

1. 前往 {% my labels title="**Settings** > **Areas, labels & zones**" %}，并在顶部选择**标签**选项卡。
2. 选择**创建标签**按钮。
3. 在对话框中输入标签详情：
   - 为标签指定**名称**（必填）。
   - 添加图标（我们使用 [Material icons](https://pictogrammers.com/library/mdi/)）。
   - 添加**颜色**。

    ![创建标签对话框](/home-assistant/images/organizing/create_label_01.png)
4. 选择**创建**。

   结果：新标签已创建。

## 应用标签

按照以下步骤应用标签

1. 将标签应用到区域：
   - 前往 {% my areas title="**Settings** > **Areas, labels & zones**" %}。
   - 在区域卡片上，选择编辑 {% icon "mdi:edit" %} 按钮。
   - 选择一个或多个标签，或选择**添加新标签**以创建新标签。
2. 将标签应用到设备、实体或辅助元素：
   - 前往 {% my integrations title="**Settings** > **Devices & services**" %} 并打开相应的选项卡。
   - 选择 {% icon "mdi:format-list-checks" %} **进入选择模式**按钮。
     - 结果：列表顶部会出现一个栏。
   - 从列表中选择所有要应用标签的列表项。
   - 在该栏中选择**添加标签**。然后从列表中选择标签。
     - 如果看不到**添加标签**，请打开该栏中的三点 {% icon "mdi:dots-vertical" %} 菜单。在手机上，选择**操作** > **添加标签**。

    ![应用标签](/home-assistant/images/organizing/labels_add_05.png)
3. 将标签应用到自动化、场景或脚本：
   - 前往 {% my automations title="**Settings** > **Automations & scenes**" %} 并打开相应的选项卡。
   - 选择 {% icon "mdi:format-list-checks" %} **进入选择模式**按钮。
     - 结果：列表顶部会出现一个栏。
   - 从列表中选择所有要应用标签的列表项。
   - 在该栏中选择**添加标签**。然后从列表中选择标签。
     - 如果看不到**添加标签**，请打开该栏中的三点 {% icon "mdi:dots-vertical" %} 菜单。在手机上，选择**操作** > **添加标签**。

## 删除标签

按照以下步骤删除标签。该标签将从其应用到的所有列表项中移除。
如果您在自动化或脚本中将此标签用作目标，则需要调整它们。

1. 前往 {% my labels title="**Settings** > **Areas, labels & zones**" %}，并在顶部选择**标签**选项卡。
2. 在标签列表中，找到要删除的标签，并选择**溢出菜单** {% icon "mdi:dots-vertical" %}。
3. 选择**删除**，然后确认。
4. 如果您在自动化或脚本中将此标签用作目标，则需要调整它们。

要一次删除多个标签：

1. 前往 {% my labels title="**Settings** > **Areas, labels & zones**" %}，并在顶部选择**标签**选项卡。
2. 选择 {% icon "mdi:format-list-checks" %} **进入选择模式**按钮。
3. 选择要删除的标签。
4. 在列表顶部的栏中，选择**删除**，然后确认。
   - 结果：这些标签将从其应用到的所有列表项中移除。
   - 如果某些标签无法删除，会弹出对话框告知您。其他标签仍会被删除。详情请查看系统日志。
5. 如果您在自动化或脚本中将这些标签用作目标，则需要调整它们。

## 移除标签

1. 前往包含要从中移除标签的元素的数据表：
   -  前往 {% my integrations title="**Settings** > **Devices & services**" %} 并打开相应的选项卡。
   -  或者，前往 {% my automations title="**Settings** > **Automations & scenes**" %} 并打开相应的选项卡。
2. 选择 {% icon "mdi:format-list-checks" %} **进入选择模式**按钮。
   - 结果：列表顶部会出现一个栏。
   - 从列表中选择所有要从中移除标签的项目。
   - 在该栏中选择**添加标签**。
     - 如果看不到**添加标签**，请打开该栏中的三点 {% icon "mdi:dots-vertical" %} 菜单。在手机上，选择**操作** > **添加标签**。
   - 然后，取消勾选要移除的标签对应的复选框。
