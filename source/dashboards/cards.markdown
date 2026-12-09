---
title: "仪表盘卡片"
description: "卡片是 Home Assistant 仪表盘的构建模块。每张卡片显示您家中的信息或让您控制设备，只需轻点一下即可添加。"
related:
  - docs: /dashboards/actions/
    title: 卡片点按动作
  - docs: /dashboards/features/
    title: 卡片功能
  - docs: /dashboards/header-footer/
    title: 卡片页眉和页脚小部件
  - docs: /dashboards/naming/
    title: 实体和卡片命名
  - docs: /dashboards/views/
    title: 视图
  - docs: /dashboards/
    title: 仪表盘简介
---

每个仪表盘都由卡片组成。卡片显示信息并让您控制设备。您可以在各个视图之间自由排列它们，在[分区视图（Sections view）](/home-assistant/dashboards/sections/)布局中调整它们的大小，并配置动作、功能和条件可见性。

<p class='img'>
<img src='/home-assistant/images/getting-started/lovelace.png' alt='Screenshot of the masonry view with different types of cards'>
不同类型卡片的瀑布流（masonry）视图截图。
</p>

## 卡片类别

有几种不同的卡片类型，每种都有自己的配置选项。可以按其功能进行分类：

- **特定于设备类型或服务**：[警报](/home-assistant/dashboards/alarm-panel/)、[灯光](/home-assistant/dashboards/light/)、[加湿器](/home-assistant/dashboards/humidifier/)、[温控器](/home-assistant/dashboards/thermostat/)、[植物状态](/home-assistant/dashboards/plant-status/)、[媒体控制](/home-assistant/dashboards/media-control/)、[天气预报](/home-assistant/dashboards/weather-forecast/)、[待办事项列表](/home-assistant/dashboards/todo-list/)、[购物清单](/home-assistant/dashboards/shopping-list/)、[计时器列表](/home-assistant/dashboards/timer-list/)、[地图](/home-assistant/dashboards/map/)、[活动](/home-assistant/dashboards/logbook/)、[日历](/home-assistant/dashboards/calendar/)
- **对其他卡片进行分组**：[垂直堆叠](/home-assistant/dashboards/vertical-stack/)、[水平堆叠](/home-assistant/dashboards/horizontal-stack/)、[网格](/home-assistant/dashboards/grid/)
- **逻辑功能**：[条件](/home-assistant/dashboards/conditional/)、[实体筛选](/home-assistant/dashboards/entity-filter/)
- **显示通用数据**：[传感器](/home-assistant/dashboards/sensor/)、[历史图表](/home-assistant/dashboards/history-graph/)、[统计](/home-assistant/dashboards/statistic/)、[统计图表](/home-assistant/dashboards/statistics-graph/)、[能源](/home-assistant/dashboards/energy/)、[仪表](/home-assistant/dashboards/gauge/)、[时钟](/home-assistant/dashboards/clock/)、[Markdown](/home-assistant/dashboards/markdown/)、[网页](/home-assistant/dashboards/iframe/)
- **控制设备和实体**：[按钮](/home-assistant/dashboards/button/)、[实体](/home-assistant/dashboards/entity/)、[快捷方式](/home-assistant/dashboards/shortcut/)
- **显示数据并控制实体**：[磁贴](/home-assistant/dashboards/tile/)、[警报](/home-assistant/dashboards/alert/)、[标题](/home-assistant/dashboards/heading/)、[实体列表](/home-assistant/dashboards/entities/)、[概览](/home-assistant/dashboards/glance/)、[区域](/home-assistant/dashboards/area/)、[图片](/home-assistant/dashboards/picture/)、[图片实体](/home-assistant/dashboards/picture-entity/)、[图片元素](/home-assistant/dashboards/picture-elements/)、[图片概览](/home-assistant/dashboards/picture-glance/)

## 向仪表盘添加卡片

可以直接在您想要放置卡片的视图中将卡片添加到仪表盘。

1. 前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}。
2. 从列表中选择您的仪表盘。
3. 如果您的仪表盘有多个[视图](/home-assistant/dashboards/views/)，请选择要向其中添加卡片的视图。
4. 在屏幕右上角，选择编辑 {% icon "mdi:edit" %} 按钮。
5. 根据您的仪表盘视图布局：
   - 对于分区（Sections）布局，在该分区（左下角）中选择 {% icon "mdi:plus" %}。
     ![Add card in sections layout](/home-assistant/images/dashboards/add_card_sections_layout.png)
   - 对于其他布局类型（例如瀑布流、面板或侧边栏），在视图右下角选择 **添加卡片**。
     ![Add card in masonry layout](/home-assistant/images/dashboards/add_card_masonary_layout.png)
6. 有三种添加卡片的方法：
   - **按实体**。
        - 从列表中选择实体。
        - 然后，从预览中选择您想要的卡片。
        - 如果您看不到您的实体，请检查 **未分配** 部分。未分配到区域的实体会列在那里。
        ![Screenshot add cards by entity](/home-assistant/images/dashboards/dashboard_add-by-entity_02.png)
   - **按卡片**：
        - 浏览可用卡片的列表。
        - 如果您使用的是 **分区** 视图，请在 **建议的卡片** 部分尝试 **磁贴** 卡片。
        ![Add card by Card type dialog](/home-assistant/images/blog/2024-03-dashboard-chapter-1/sections-add-card-by-card.png)
   - 从复制的卡片：如果您复制了卡片，对话框左下角会显示 **粘贴卡片**。选择它即可添加卡片。添加徽章（badge）时同样适用。
7. 如果您希望此卡片仅对特定用户可见或在特定条件下可见，您可以[定义这些条件](#showing-or-hiding-a-card-or-badge-conditionally)。
8. 如果您要将此卡片添加到[分区视图](/home-assistant/dashboards/sections/)，在 **布局** 选项卡上，您可以[调整卡片大小](#resizing-a-card)。
9. 自定义您的卡片：
   - [自定义显示的名称](/home-assistant/dashboards/naming/)。
   - [定义卡片动作](/home-assistant/dashboards/actions/)。
   - [定义页眉和页脚](/home-assistant/dashboards/header-footer/)
   - [自定义功能](/home-assistant/dashboards/features/#customizing-features)。
   - 并非所有卡片都支持这些元素。请参阅特定卡片类型的文档。
10. 在屏幕右上角，选择 **完成** 以保存视图的更改。

## 向仪表盘添加设备

此方法很有用，例如，当您在设备页面上并希望一步将其所有实体添加到仪表盘，而不是逐张卡片添加时。

1. 前往 {% my integrations title="**Settings** > **Devices & services**" %}。
2. 在您感兴趣的集成卡片上，选择 **设备** 或选择 **设备** 选项卡。
   - 如果有多个设备，请从列表中选择该设备。
3. 在 **相关** 旁边，选择 **添加到…**，然后选择 **添加到仪表盘**。
4. 选择仪表盘、视图，然后选择 **下一步**。
5. 在 **设备分区配置** 对话框中设置选项并选择 **保存**，或选择 **添加到仪表盘**，具体取决于所选视图的类型。
   - 在[分区视图](/home-assistant/dashboards/sections/)中，会为此设备添加一个 **设备** 分区。当设备获得新实体时，它会保持更新。
   - 在其他视图中，会添加一个 **实体列表** 卡片。

## Editing a card

You can change the settings of the cards on a dashboard that you created yourself.
For example, you can change the name of a card, the entity it shows, or what happens when you select it.
If you created the dashboard from a template, such as **Overview (Legacy)** or **Map**, take control of it first. For the steps, refer to [Taking control of a generated dashboard](/home-assistant/dashboards/dashboards/#taking-control-of-a-generated-dashboard).
To change what the **Overview** dashboard shows, follow the steps in [Personalizing the Overview dashboard](/home-assistant/dashboards/dashboards/#personalizing-the-overview-dashboard).

1. Open the dashboard. If it has multiple [views](/home-assistant/dashboards/views/), open the view with the card.
2. In the top right of the screen, select the edit {% icon "mdi:edit" %} button.
3. Open the card editor.
   - In a [sections view](/home-assistant/dashboards/sections/), select the card.
   - In other views, below the card, select **Edit**.
   - Result: The card configuration dialog opens.
4. On the **Config** tab, change the settings of the card.
   - The preview shows what the card will look like.
   - The settings depend on the type of card. For details, refer to the page of the card type. For example, refer to the [tile card](/home-assistant/dashboards/tile/) page.
   - To show the card only in some situations, use the **Visibility** tab. For the steps, refer to [Showing or hiding a card or badge conditionally](#showing-or-hiding-a-card-or-badge-conditionally).
   - To change the size of the card in a sections view, use the **Layout** tab. For the steps, refer to [Resizing a card](#resizing-a-card).
5. Select **Save**.
6. In the top right of the screen, select **Done**.

## Showing or hiding a card or badge conditionally

您可以选择根据不同条件显示或隐藏某些卡片或[徽章](/home-assistant/dashboards/badges/)。您可以使用与查看仪表盘的人及其设备相关的条件，例如 **用户**、**屏幕**、**位置** 和 **时间**。您还可以使用与自动化中相同的条件，例如 **实体状态**、**模板**、**太阳**、**地理位置区域** 和 **设备**。[可用条件](/home-assistant/dashboards/conditional/#conditions-options)与条件卡片使用的条件相同。

1. 在 **可见性** 选项卡上，选择 **添加条件**。
   - 故障排除：看不到 **可见性** 选项卡？
     - 它在嵌套卡片中不可用：垂直堆叠、水平堆叠和网格卡片
2. 选择条件类型，并输入参数。
   - 如果您定义了多个条件，则只有当所有条件都满足时才会显示卡片或徽章。
   - 如果您没有定义任何条件，则卡片或徽章始终对所有用户显示。
3. 要更改条件的顺序，请通过其手柄 {% icon "mdi:drag-horizontal-variant" %} 拖动条件。
4. 保存前检查结果。
   - 在选项卡顶部，**当前可见性** 显示卡片或徽章现在是否会显示。
   - 每个条件都会显示它现在是否通过，例如 **条件通过** 或 **条件未通过**。
5. 选择 **保存**。

## 调整卡片大小

在[分区视图](/home-assistant/dashboards/sections/)中，您可以调整卡片大小。每张卡片都有一个推荐大小，在您更改之前会一直保持。请按照以下步骤操作：

1. 在 **布局** 选项卡上，关闭 **使用推荐大小**。在开关下方，您可以看到卡片的推荐大小，例如 **6 列 × 2 行**。

   ![Screenshot of the Layout tab in the card dialog](/home-assistant/images/dashboards/card_resize.png)

   - 故障排除：看不到 **布局** 选项卡？
     - 它在嵌套卡片中不可用：垂直堆叠、水平堆叠和网格卡片
     - 它在图片元素卡片上不可用。
2. 使用网格大小选择器调整卡片占用的列数和行数。
3. 如果您想更精确地设置宽度，请在网格左上角选择 **进入精确模式**（{% icon "mdi:grid-large" %}）。要退出精确模式，请再次选择该按钮。在下面的示例中，所有卡片都是使用精确模式调整大小的。

   ![Screenshot of a section with cards resized using precise mode](/home-assistant/images/dashboards/precise-mode-example.png)

4. 要使卡片与其内容一样高，请启用 **高度适应内容**。
5. 要使卡片始终填满分区（无论其宽度如何），请启用 **全宽**。
6. 选择 **保存**。

## 恢复卡片大小调整

如果您之前在[分区视图](/home-assistant/dashboards/sections/)中[调整](#resizing-a-card)了卡片大小，但不喜欢新的大小，您可以恢复到卡片的推荐大小。请按照以下步骤操作：

1. 在 **布局** 选项卡上，打开 **使用推荐大小**。
2. 选择 **保存**。

## Moving a card

You can move the cards on a dashboard that you created yourself.
If you created the dashboard from a template, such as **Overview (Legacy)** or **Map**, take control of it first. For the steps, refer to [Taking control of a generated dashboard](/home-assistant/dashboards/dashboards/#taking-control-of-a-generated-dashboard).
To change the order of the cards on the **Overview** dashboard, follow the steps in [Moving a card on the Overview dashboard](/home-assistant/dashboards/dashboards/#moving-a-card-on-the-overview-dashboard).

1. Open the dashboard. If it has multiple [views](/home-assistant/dashboards/views/), open the view with the card.
2. In the top right of the screen, select the edit {% icon "mdi:edit" %} button.
3. Move the card to its new place.
   - In a [sections view](/home-assistant/dashboards/sections/), drag the card. For details, refer to [Rearranging sections and cards](/home-assistant/dashboards/sections/#rearranging-sections-and-cards).
   - In other views, below the card, select **Decrease card position** {% icon "mdi:minus" %} or **Increase card position** {% icon "mdi:plus" %}. To enter the position directly, select the number between the two buttons.
4. In the top right of the screen, select **Done**.

## Deleting a card

You can delete the cards on a dashboard that you created yourself.
If you created the dashboard from a template, such as **Overview (Legacy)** or **Map**, take control of it first. For the steps, refer to [Taking control of a generated dashboard](/home-assistant/dashboards/dashboards/#taking-control-of-a-generated-dashboard).
To remove a card from the **Overview** dashboard, follow the steps in [Deleting a card from the Overview dashboard](/home-assistant/dashboards/dashboards/#deleting-a-card-from-the-overview-dashboard).

1. Open the dashboard. If it has multiple [views](/home-assistant/dashboards/views/), open the view with the card.
2. In the top right of the screen, select the edit {% icon "mdi:edit" %} button.
3. On the card, open the {% icon "mdi:dots-vertical" %} menu, and then select **Delete** {% icon "mdi:delete" %}.
   - In a [sections view](/home-assistant/dashboards/sections/), the menu is called **Menu**. It is in the top right corner of the card.
   - In other views, the menu is called **More options**. It is below the card, on the right.
   - Result: The card is deleted right away. To get it back, select **Undo** in the message at the bottom of the screen.
4. In the top right of the screen, select **Done**.

## Card actions, features, header and footer widgets

一些卡片支持[点按动作](/home-assistant/dashboards/actions/)。这些动作定义了当您点按或长按卡片中的对象时会发生什么。

一些卡片支持[功能](/home-assistant/dashboards/features/)。这些小部件为卡片添加快速控制。支持的功能取决于卡片和实体的能力。可以为单张卡片添加多个功能。

<p class='img'><img src='/home-assistant/images/dashboards/features/screenshot-tile-feature-grid.png' alt="Screenshot of tile cards with features.">
带有功能的磁贴卡片截图。
</p>

一些卡片支持[页眉和页脚小部件](/home-assistant/dashboards/header-footer/)。这些小部件会填满卡片中所有可用空间。

<p class='img'><img src='/home-assistant/images/dashboards/header-footer/screenshot-picture-buttons.png' alt="Screenshot of an entities card with a picture header.">
带有图片页眉和按钮页脚的实体列表卡片截图。
</p>
