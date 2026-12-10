---
title: "管理仪表盘"
description: "在 Home Assistant 中管理仪表盘，包括内置仪表盘、创建和编辑仪表盘，以及将它们添加到侧边栏。"
related:
  - docs: /integrations/logbook/
    title: 活动集成
  - docs: /integrations/history/
    title: 历史集成
  - docs: /integrations/todo/
    title: 待办事项列表集成
  - docs: /dashboards/views/
    title: 视图
  - docs: /dashboards/iframe/
    title: 网页卡片
  - docs: /docs/organizing/
    title: 对您的资产进行分组
  - docs: /docs/organizing/areas/
    title: 按区域分组
---
您可以在 Home Assistant 中定义多个仪表盘。每个仪表盘都可以添加到侧边栏。这样就可以为家中的每个部分创建单独的控制仪表盘。

在 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %} 下，您可以看到自己的仪表盘以及预定义的内置仪表盘。

<p class='img'>
<img src='/home-assistant/images/dashboards/dashboard-manage-01.png' alt='Screenshot of the dashboard list'>
仪表盘列表的截图。
</p>

## Home Assistant 内置仪表盘

Home Assistant 开箱即提供内置仪表盘。
您无法删除内置仪表盘，并且只能对内置仪表盘进行有限程度的编辑。
在仪表盘列表中，这些仪表盘的**类型**列显示为**内置**。

### 默认显示在侧边栏中的仪表盘

以下仪表盘默认显示在侧边栏中：

- [概览仪表盘](#overview-dashboard)
- [活动仪表盘](#activity-dashboard)
- 能源仪表盘
- [历史仪表盘](#history-dashboard)
- [地图仪表盘](#map-dashboard)
- [待办事项列表仪表盘](#to-do-lists-dashboard)

**概览**仪表盘仅在它被设置为您的默认仪表盘时才会显示在侧边栏中。
如果您将另一个仪表盘设置为默认，则该仪表盘会改为显示在侧边栏中。

**地图**仪表盘是一个例外。
Home Assistant 开箱即提供**地图**仪表盘，但您可以像自己的仪表盘一样重命名或删除它，因此**类型**列显示为**用户创建**。
要更改卡片，请[接管](#taking-control-of-a-generated-dashboard)**地图**仪表盘。

<p class='img'>
<img src='/home-assistant/images/dashboards/dashboards-out-of-the-box.png' alt='Screenshot of the dashboard list on a new installation'>
全新安装时仪表盘列表的截图。
</p>

### 默认仅显示在仪表盘列表中的仪表盘

有些内置仪表盘默认不显示在侧边栏中，但会列在 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %} 下：

- **灯光**仪表盘显示您的 {% term lights %}，按 {% term floors %} 和 {% term areas %} 分组。
- **安防**仪表盘显示与安防相关的 {% term devices %}，按楼层和区域分组。
  有关更多信息，请参阅[安防仪表盘](#security-dashboard)。
- **气候**仪表盘显示您的气候设备，按楼层和区域分组。
- **维护**仪表盘显示您的电池 {% term entities %}，按楼层和区域分组。
  低电量会被高亮显示，因此您可以一眼看出哪些电池需要关注。

并非所有预定义仪表盘都列在 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %} 下。例如，**活动**和**历史**仪表盘由它们各自的集成（integration）提供支持。

### 概览仪表盘

**概览**仪表盘是您在初始设置后看到的第一个页面。
Home Assistant 会根据您的设备和您的 {% term areas %} 生成它，并使其保持最新。
当您添加设备或创建区域时，它会自动显示在**概览**仪表盘上，无需您做任何操作。
从**概览**仪表盘，您可以打开每个区域的仪表盘，以及灯光、气候或媒体播放器等主题的仪表盘。

在顶部，您会看到您的收藏夹和您的区域。
灯光和气候等主题的摘要会告诉您家中的情况。

![概览仪表盘，包含欢迎消息、收藏夹部分、按楼层分组的区域磁贴，以及灯光、气候、安防、媒体播放器、维护和能源的摘要](/home-assistant/images/dashboards/overview-dashboard.png)

#### 个性化概览仪表盘

您可以决定**概览**仪表盘顶部显示什么内容以及显示哪些摘要。
仪表盘的其余部分会跟随您的设备和区域。

1. 在侧边栏中，选择**概览**。
2. 在右上角，选择**编辑概览** {% icon "mdi:pencil" %}。
   - 在手机或窄窗口中，请先选择菜单 {% icon "mdi:dots-vertical" %}。
   - 结果：会打开**编辑概览页面**对话框。

     ![编辑概览页面对话框，包含个性化与摘要部分](/home-assistant/images/dashboards/overview-edit-dialog.png)
3. 要隐藏问候语，请关闭**欢迎消息**。
4. 要将实体固定到仪表盘顶部，请在**收藏实体**下选择**添加收藏**并选择该实体。
   - 对每个要固定的实体重复此步骤。
   - 要移除或重新排序收藏夹，请参阅[在**概览**仪表盘上添加、移除和重新排序收藏夹](#adding-removing-and-reordering-favorites-on-the-overview-dashboard)。
5. 要仅显示您自己挑选的实体，请关闭**建议实体**。
   - 建议仅使用您的收藏夹留出的空间。如果您的收藏夹填满了该部分，则不会显示建议，并且您无法更改此设置。
6. 在**摘要**下，关闭您不需要的摘要。
   - 只有当有内容可显示时，摘要才会出现在仪表盘上。例如，**灯光**至少需要一个灯。
   - 要更改它们的顺序，请通过手柄 {% icon "mdi:drag-horizontal-variant" %} 拖动摘要。
7. 要添加指向 Home Assistant 其他页面的链接，请选择**添加快捷方式**。
   - 输入**导航路径**和**标签**，并选择**图标**和**颜色**。
   - 结果：该快捷方式会作为磁贴添加到摘要中。
8. 选择**保存**。
   - 结果：**概览**仪表盘会显示您的更改。

**概览**仪表盘按区域组织您的设备。
要充分利用它，请[创建您的区域](/home-assistant/docs/organizing/areas/#creating-an-area)并[将您的设备分配到这些区域](/home-assistant/docs/organizing/areas/#assigning-an-area-to-multiple-items)。

#### 在概览仪表盘上移动卡片

Home Assistant 会为您安排**概览**仪表盘上的卡片，因此您无法逐张移动卡片。
您可以通过以下方式更改卡片的顺序：

- 要在仪表盘顶部显示某个实体，请[将其添加到您的收藏夹](#adding-removing-and-reordering-favorites-on-the-overview-dashboard)。
- 要更改楼层和区域的顺序，请按照[在内置仪表盘上重新排序区域](/docs/organizing/areas/#reordering-areas-on-built-in-dashboards)中的步骤操作。

要自行安排每张卡片，请使用您自己创建的仪表盘。
有关步骤，请参阅[创建新仪表盘](#creating-a-new-dashboard)。

#### 从概览仪表盘删除卡片

Home Assistant 会为您创建**概览**仪表盘上的卡片，因此您无法逐张删除卡片。
要移除卡片，请隐藏其实体。
隐藏的实体仍会继续工作，但 Home Assistant 为您创建的仪表盘将不再显示它。

1. 在**概览**仪表盘上，打开显示该卡片的区域或摘要。
2. 选择卡片上的名称。
   - 结果：会打开该实体的 {% term "more info dialog" %}。
3. 在对话框右上角，选择**设置** {% icon "mdi:cog-outline" %}。
4. 关闭**可见**。
5. 选择**更新**。
   - 结果：该卡片不再显示在**概览**仪表盘上。

要再次显示该卡片，请按照[隐藏实体](/home-assistant/docs/configuration/customizing-entities/#hiding-an-entity)中的步骤操作，并打开**可见**。

#### 在概览仪表盘上添加、移除和重新排序收藏夹

收藏夹显示在**概览**仪表盘顶部，因此您可以快速访问它们。

1. 在**概览**仪表盘上，选择**编辑概览** {% icon "mdi:pencil" %}。
   - 在手机或窄窗口中，请先选择菜单 {% icon "mdi:dots-vertical" %}。
2. 要添加收藏，请在**收藏实体**下选择**添加收藏**，然后选择该实体。
   - 要添加更多收藏，请重复此步骤。
3. 要移除收藏，请选择其旁边的**删除** {% icon "mdi:delete" %}。
4. 要更改收藏夹的顺序，请通过手柄 {% icon "mdi:drag-horizontal-variant" %} 拖动收藏。
5. 选择**保存**。
   - 结果：**收藏夹**部分会按新顺序显示您的收藏夹。

#### 故障排除：实体未显示

1. 并非所有设备或实体类型都会自动添加到**概览**仪表盘。
2. 确保该实体已[分配到区域](/home-assistant/docs/organizing/areas/#assigning-an-area-to-multiple-items)，然后再次检查仪表盘。

### 历史仪表盘

预定义的**历史**仪表盘由[历史集成](/home-assistant/integrations/history/)提供支持。要了解所使用的数据源以及如何导出数据，请参阅历史集成的文档。

### 活动仪表盘

预定义的**活动**仪表盘由[活动集成](/home-assistant/integrations/logbook/)提供支持。要控制显示或过滤哪些事件，请参阅活动集成的文档。

### 地图仪表盘

预定义的**地图**仪表盘由[地图卡片](/home-assistant/dashboards/map/)填充。在地图上，您可以看到您的[人员、设备和地理位置区域](/home-assistant/dashboards/map/#people-devices-and-zones-in-a-panel-view)及其最近的活动。

您可以像编辑其他任何仪表盘一样编辑此仪表盘。例如，如果您愿意，可以编辑[视图](/home-assistant/dashboards/views/)以使用**侧边栏**代替默认的**面板**视图类型。**人员**、**设备**和**地理位置区域**选项卡仅在**面板**视图类型中可用，因此切换后它们将不再显示。要更改地图的外观（例如其**地图样式**），请编辑地图卡片并展开**外观**。

底图来自[地图瓦片](/home-assistant/integrations/map_tiles/)集成，无需设置。
如果您想要另一张地图，例如包含其他实体或设置，您可以从**地图**模板[创建新仪表盘](#creating-a-new-dashboard)。
要选择它显示哪些实体，请[接管](#taking-control-of-a-generated-dashboard)新仪表盘，然后编辑其地图卡片。
有关设置，请参阅[地图卡片](/home-assistant/dashboards/map/#card-settings)。

#### 地图与在场检测

如果您在地图上看到[人员](/home-assistant/integrations/person/)，则表示您已连接了支持[在场检测](/home-assistant/integrations/#presence-detection)的设备。例如，如果您的手机上安装了 [Home Assistant Companion App](https://companion.home-assistant.io/) 并允许位置跟踪，就会出现这种情况。

### 待办事项列表仪表盘

预定义的**待办事项列表**仪表盘由[待办事项集成](/home-assistant/integrations/todo/)提供支持。要了解如何使用待办事项和购物清单，请参阅待办事项列表集成的文档。

### 安防仪表盘

预定义的**安防**仪表盘显示与安防相关的实体信息，即：

- 用于警报控制面板、锁、摄像头、门、卷帘、运动传感器和其他二进制传感器的卡片。您可以按楼层和区域对这些卡片进行分组。
- 一个**活动**部分，以时间倒序显示过去 24 小时内您的安防相关实体的变化。

您可以将以下部分添加到**安防**仪表盘：

- **收藏夹**部分可让您固定最常查看的实体，使它们始终显示在顶部附近。
- **活动警报**部分仅在您选择的一个或多个实体需要注意时才会出现，例如门未关或烟雾探测器正在触发。

#### 向安防仪表盘添加收藏夹

要将安防相关实体的收藏添加到**安防**仪表盘：

1. 前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}，并从列表中选择**安防**仪表盘。
2. 在右上角，选择 {% icon "mdi:pencil" %} 图标。
3. 在**收藏实体**下，选择**添加收藏**，然后从列表中选择要固定到页面顶部的实体。您可以选择多个收藏。
4. 选择**保存**。

#### 向安防仪表盘添加活动警报

要在**安防**仪表盘上显示安防相关实体的警报：

1. 前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}，并从列表中选择**安防**仪表盘。
2. 在屏幕右上角，选择 {% icon "mdi:pencil" %} 按钮。
3. 在**活动警报实体**下，选择**添加实体**，然后从列表中选择要监控的实体。您可以选择多个实体。
4. 对于每个添加的实体，选择一种显示类型：
    - **警报**用于需要立即关注的问题，例如烟雾探测器报警。
    - **警告**用于不太紧急的问题，例如窗户未关。
5. 选择**保存**。

## 网页仪表盘

另一个可用（但非默认）的仪表盘是网页仪表盘。网页仪表盘允许您向仪表盘添加并嵌入网页。
这可以是来自互联网的网页，也可以是来自本地机器或设备（如路由器或 NAS）的本地网页。网页仪表盘使用[网页卡片](/home-assistant/dashboards/iframe/)。

<img class="no-shadow" src='/home-assistant/images/blog/2024-04/dashboard-webpage.png' alt='Screenshots showing addition of a new webpage dashboard to Home Assistant, embedding the Home Assistant website.'>

此仪表盘取代了旧的 iFrame 面板(`iframe_panel`)。如果您在 YAML 配置中已有配置好的面板，Home Assistant 将在升级时自动将它们迁移到新的网页仪表盘。

<img class="no-shadow" src='/home-assistant/images/blog/2024-04/embedded-home-assistant-website.png' alt='Screenshot showing the Home Assistant website embedded into the Home Assistant frontend using a webpage dashboard.'>

请注意，由于某些网站实施的安全限制，并非每个网页都可以嵌入。这些限制由您的浏览器强制执行，并阻止将它们嵌入到 Home Assistant 仪表盘中。

## 设置默认仪表盘

默认仪表盘是您打开 Home Assistant 时显示的仪表盘。
它列在侧边栏顶部。
您可以为所有用户设置默认仪表盘，并且每个用户都可以选择个人的默认仪表盘。
个人默认仪表盘的优先级高于所有用户的默认仪表盘。

### 为所有用户设置默认仪表盘

前提条件：

- 您需要管理员权限。

1. 前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}。
2. 在要设置为默认的仪表盘右侧，选择**溢出菜单** {% icon "mdi:dots-vertical" %}，然后选择**设为默认**。
   - 对于已经是默认的仪表盘，**设为默认**不可用。
   - **仅限管理员**的仪表盘不能作为默认仪表盘。如果仍要将其设为默认，请先关闭该仪表盘的**仅限管理员**。
3. 在**设为默认仪表盘？**对话框中，选择**确定**。
   - 结果：Home Assistant 会向所有未选择个人默认仪表盘的用户显示该仪表盘。

### 更改您自己的默认仪表盘

更改您自己的默认仪表盘不需要管理员权限。
您的选择会应用于您登录的每台设备上的您的账户。

1. 前往 {% my profile_preferences title="**User profile** > **Appearance**" %}。
2. 在**仪表盘**旁边，选择您的默认仪表盘。

   ![更改您自己的默认仪表盘](/images/dashboards/dashboard-change-your-default.png)
   - 要再次使用所有用户的默认仪表盘，请选择**自动（使用系统设置）**。

要在壁挂平板上使用不同的默认仪表盘，请使用单独的用户在壁挂平板上登录。

## 创建新仪表盘

内置仪表盘是为您生成的，因此您无法在它们上面放置自己的卡片。
当您想自行决定什么内容放在哪里时，请创建您自己的仪表盘。
内置仪表盘保持原样，但您仍然可以调整其中一些。
例如，您可以[个性化概览仪表盘](#personalizing-the-overview-dashboard)并[向安防仪表盘添加收藏夹](#adding-favorites-to-the-security-dashboard)。

1. 前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}。
2. 选择**添加仪表盘**。
3. 选择如何开始。
   - 要从空仪表盘开始，请选择**从零开始的新仪表盘**。
   - 要从模板开始，请在**仪表盘**下选择它。例如**概览（旧版）**和**地图**。从模板创建的仪表盘是为您生成的。要更改其卡片，请[接管](#taking-control-of-a-generated-dashboard)它。
   - 要显示网页，请参阅[网页仪表盘](#webpage-dashboard)。
4. 在**添加新仪表盘**对话框中，输入**标题**并选择**图标**。
   - Home Assistant 会根据标题填写 **URL**。如果您之后更改标题，URL 保持不变。
   - 要仅向管理员显示该仪表盘，请打开**仅限管理员**。有关更多信息，请参阅[将仪表盘设为仅限管理员](#making-a-dashboard-admin-only)。
   - 要从侧边栏打开该仪表盘，请保持**添加到侧边栏**开启。
5. 选择**创建**。
   - 结果：该仪表盘会添加到仪表盘列表中。

## 编辑新仪表盘

编辑仪表盘的方式取决于您如何创建它：

- 如果您从模板（例如**概览（旧版）**或**地图**）创建它，则它是为您生成的。要更改它，请先[接管](#taking-control-of-a-generated-dashboard)它。然后您可以编辑模板创建的卡片。
- 如果您从零开始创建它，则它已准备好编辑。请按照以下步骤操作。

1. 要打开您的新仪表盘，请前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %} 并在列表中选择它。
   - 如果您保持**添加到侧边栏**开启，您也可以在侧边栏中选择其名称。
   - 结果：该仪表盘有一个视图。该视图使用[分区视图](/home-assistant/dashboards/sections/)布局，并有一个名为**新分区**的分区。
2. 在右上角，选择**编辑仪表盘** {% icon "mdi:pencil" %}。
   - 在窄屏（如手机）上，此选项可能位于**菜单** {% icon "mdi:dots-vertical" %} 下。
3. 在该分区中，选择**添加卡片** {% icon "mdi:plus" %}。
4. 选择如何添加卡片。
   - 要从您的设备开始，请在**按实体**选项卡上选择一个或多个实体。然后选择一张建议的卡片。卡片会立即添加。
   - 要先选择卡片类型，请在**按卡片**选项卡上选择卡片。根据需要调整卡片，然后选择**保存**。
   - 结果：卡片会显示在该分区中。
5. 要重新排列卡片，请将它们拖动到新位置。
6. 要撤销或重做更改，请选择仪表盘顶部的**撤销**或**重做**。

   ![仪表盘顶部的撤销和重做按钮](/home-assistant/images/dashboards/dashboard-undo-redo.png)

7. 完成后，在右上角选择**完成**。

从这里，您可以[添加徽章](/home-assistant/dashboards/badges/#adding-a-badge-to-your-dashboard)、[添加更多卡片](/home-assistant/dashboards/cards/#adding-cards-to-your-dashboard)或[添加视图](/home-assistant/dashboards/views/#adding-a-view-to-a-dashboard)。

## 接管生成的仪表盘

您从模板（例如**概览（旧版）**）创建的仪表盘是为您生成的。
当您添加新设备时，Home Assistant 会使其保持最新。
要逐张更改其卡片，请接管它。
之后，该仪表盘不再自行更新，并且您无法撤销此步骤。
要再次获得生成的仪表盘，请从模板[创建新仪表盘](#creating-a-new-dashboard)。

您无法接管[概览仪表盘](#overview-dashboard)。
您无需接管从零开始创建的仪表盘。

1. 打开该仪表盘，并在右上角选择**编辑仪表盘** {% icon "mdi:pencil" %}。
   - 结果：会打开**编辑仪表盘**对话框。对于**概览（旧版）**，您可以在此处选择**要显示的区域**，而无需接管。
   - 对于某些模板（例如**地图**），会直接打开**接管您的仪表盘**对话框。在这种情况下，请继续执行第 3 步。
2. 在对话框中，选择三点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**接管**。
3. 阅读对话框中的文本。要继续，请选择**接管**。
   - 结果：您现在可以更改该仪表盘的卡片。有关步骤，请参阅[仪表盘卡片](/home-assistant/dashboards/cards/)。

## 为仪表盘设置背景

您可以为整个仪表盘设置背景图像。背景显示在仪表盘所有视图的后面，除非某个视图有[自己的背景](/home-assistant/dashboards/views/#background)。

1. 打开仪表盘。在屏幕右上角，选择**编辑仪表盘** {% icon "mdi:pencil" %}。
   - 在窄屏（如手机）上，此选项可能位于**菜单** {% icon "mdi:dots-vertical" %} 下。
2. 在仪表盘标题旁边，选择**编辑标题** {% icon "mdi:pencil" %}。
   - 结果：会打开一个包含仪表盘设置的对话框。
3. 打开**背景**选项卡。
4. 选择**背景图像**，并根据需要调整其他背景设置，例如不透明度和大小。
   - 这些设置与视图的设置相同。有关每个设置的说明，请参阅[视图特定的背景设置](/home-assistant/dashboards/views/#view-specific-background-settings)。
5. 选择**更新**。

**背景**选项卡不适用于 [YAML 仪表盘](#adding-yaml-dashboards)以及仍自动生成的仪表盘。要为生成的仪表盘设置背景，请先[接管](#taking-control-of-a-generated-dashboard)它。

## 复制仪表盘

要从已有的仪表盘开始创建一个新仪表盘，可以复制它。副本拥有原仪表盘的所有视图和卡片。您可以复制在 UI 中创建的仪表盘以及[地图仪表盘](#map-dashboard)。您无法复制内置仪表盘或 [YAML 仪表盘](#adding-yaml-dashboards)。

1. 前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}。
2. 在要复制的仪表盘右侧，选择**溢出菜单** {% icon "mdi:dots-vertical" %}，然后选择**复制**。
   - 结果：打开**添加新仪表盘**对话框。标题为原仪表盘的标题，后跟 **(copy)**。
3. 根据需要更改标题和图标。
4. 选择仪表盘是否**仅限管理员**，以及是否要**添加到侧边栏**。
   - 这些设置不会从原仪表盘复制。
5. 选择**创建**。
   - 结果：副本已添加到仪表盘列表中。
   - 在副本中，大多数指向原仪表盘的链接现在会打开副本。例如，打开原仪表盘某个视图的卡片现在会在副本中打开该视图。您在卡片文本中输入的链接（例如 Markdown 卡片中的链接）仍会打开原仪表盘。

## 删除仪表盘

如果您创建了不再需要的仪表盘，可以删除该仪表盘。
您也可以删除[地图仪表盘](#map-dashboard)。
删除仪表盘后，该仪表盘不再显示在侧边栏中。

1. 前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}。
2. 在要删除的仪表盘右侧，选择**溢出菜单** {% icon "mdi:dots-vertical" %}，然后选择**删除**。
3. 在确认对话框中，选择**删除**。
   - 结果：该仪表盘被永久删除。

要一次删除多个仪表盘：

1. 前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}。
2. 选择 {% icon "mdi:format-list-checks" %} **进入选择模式**按钮。
3. 选择要删除的仪表盘。
4. 在列表顶部的栏中，选择**删除**，然后确认。
   - 结果：所选仪表盘被永久删除。

您只能删除在 UI 中创建的仪表盘。内置仪表盘和在 YAML 中配置的仪表盘会被跳过。在这种情况下，对话框会告诉您所选仪表盘中有多少个可以删除。

## 从侧边栏添加或移除仪表盘

除内置的**概览**外，列在 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %} 中的任何仪表盘都可以随时添加到 Home Assistant UI 左侧的垂直栏中或从中移除。这与[重新排序或隐藏已在侧边栏中的项目](/dashboards/customizing-the-sidebar/#reordering-and-hiding-sidebar-items)不同。

要从侧边栏添加或移除仪表盘：

1. 前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}。
2. 在要添加或移除的所列仪表盘右侧，选择**溢出菜单** {% icon "mdi:dots-vertical" %}，然后选择**编辑**。
3. 在仪表盘编辑对话框中，在**添加到侧边栏**旁边，打开或关闭该设置。
4. 选择**更新**。

## 将仪表盘设为仅限管理员

仅限管理员的仪表盘仅向[管理员](/home-assistant/docs/configuration/user-configuration/#about-user-accounts)显示。其他用户不会在其侧边栏中看到它，也无法打开它。例如，可将其用于包含系统信息（如更新和备份）的仪表盘，或用于您仍在构建的仪表盘。仅限管理员会隐藏仪表盘，但不会隐藏其上的实体。其他用户仍可在其他地方看到并控制它们。要更改此设置，您需要是管理员。

要将仪表盘设为仅限管理员：

1. 前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}。
2. 在仪表盘右侧，选择**溢出菜单** {% icon "mdi:dots-vertical" %}，然后选择**编辑**。
3. 打开**仅限管理员**。
   - 您无法为默认仪表盘打开此设置。要将其设为仅限管理员，请先[将另一个仪表盘设为默认](#setting-a-default-dashboard)。
   - 要再次向所有用户显示该仪表盘，请关闭此设置。
4. 选择**更新**。

## 添加 YAML 仪表盘

您可以使用 YAML 来定义仪表盘。每个 YAML 仪表盘都从其自己的 YAML 文件加载。

如果这是您第一次编辑 `configuration.yaml` 文件，请参阅[编辑 configuration.yaml](/home-assistant/docs/configuration/#editing-configuration.yaml) 以了解如何安装文件编辑器并找到该文件。

要添加 YAML 仪表盘，请在您的 `configuration.yaml` 文件中，在顶层 `lovelace:` 键下创建一个 `dashboards:` 部分。
```yaml
lovelace:
  # Use resource_mode to load resources from YAML
  resource_mode: yaml
  # Include external resources (requires resource_mode: yaml)
  resources:
    - url: /local/my-custom-card.js
      type: module
    - url: /local/my-webfont.css
      type: css
  # Add YAML dashboards
  dashboards:
    my-home: # Needs to contain a hyphen (-)
      mode: yaml
      filename: my-home.yaml
      title: My home
      icon: mdi:home-outline
      show_in_sidebar: true
    dashboard-hidden:
      mode: yaml
      filename: hidden.yaml
      title: Hidden
      show_in_sidebar: false
    dashboard-admin:
      mode: yaml
      title: Admin
      icon: mdi:tools
      show_in_sidebar: true
      require_admin: true
      filename: admin.yaml
```
{% configuration dashboards %}
resource_mode:
  required: false
  description: "控制资源的加载方式。设置为 `yaml` 以从 YAML 配置中的 `resources` 键加载资源。设置为 `storage` 以通过 UI 管理资源。"
  type: string
  default: storage
resources:
  required: false
  description: "应加载的资源列表。需要 `resource_mode: yaml` 才能生效。更改 YAML 配置后，选择三点 {% icon "mdi:dots-vertical" %} 菜单（右上角）并选择**重新加载资源**，以在不重启 Home Assistant 的情况下应用更改。您也可以使用[重新加载仪表盘资源](/home-assistant/actions/lovelace.reload_resources/)操作。"
  type: list
  keys:
    url:
      required: true
      description: 要加载的资源的 URL。
      type: string
    type:
      required: true
      description: "资源类型，应为 `module`（JavaScript 模块）或 `css`（StyleSheet）。"
      type: string
dashboards:
  required: false
  description: "额外的 YAML 仪表盘。该键用于 URL，且应包含连字符(`-`)，但 `lovelace` 除外，后者出于向后兼容性而被允许。"
  type: map
  keys:
    mode:
      required: true
      description: "仪表盘的模式，应始终为 `yaml`。`storage` 模式下的仪表盘可以在配置面板中创建。"
      type: string
    filename:
      required: true
      description: "您的 `config` 目录中存放此面板配置的文件。"
      type: string
    title:
      required: true
      description: "仪表盘的标题，将用于侧边栏。"
      type: string
    icon:
      required: false
      description: 要在侧边栏中显示的图标。您可以使用 [Material Design Icons](https://pictogrammers.com/library/mdi/) 中的任何图标。在图标名称前加上 `mdi:`，即 `mdi:home`。
      type: string
    show_in_sidebar:
      required: false
      description: 此仪表盘是否应显示在侧边栏中。
      type: boolean
      default: true
    require_admin:
      required: false
      description: 此仪表盘是否应仅限管理员用户访问。
      type: boolean
      default: false
{% endconfiguration %}

即使您的主仪表盘是在 UI 中配置的，您也可以添加 YAML 仪表盘：
```yaml
lovelace:
  # Add YAML dashboards
  dashboards:
    yaml-dashboard: # Needs to contain a hyphen (-)
      mode: yaml
      title: YAML
      icon: mdi:script
      show_in_sidebar: true
      filename: yaml-dashboard.yaml
```
### 刷新 YAML 仪表盘

更改了使用 `mode: yaml` 的仪表盘的 YAML 文件，或它通过 `!include` 加载的文件后，打开该仪表盘，选择三个点 {% icon "mdi:dots-vertical" %} 菜单（右上角），然后选择**刷新**以重新加载其配置。在浏览器中重新加载页面并不总能获取这些更改。

这不同于**重新加载资源**，后者会重新加载在 `resources:` 下配置的 Lovelace 资源（JavaScript 和 CSS）。

作为一个极简的仪表盘配置示例，以下是使其正常工作所需的最基本配置：
```yaml
views:
    # View tab title.
  - title: Example
    cards:
        # The markdown card will render markdown text.
      - type: markdown
        title: Dashboard
        content: >
          Welcome to your **dashboard**.
```
下面是一个更自定义的示例：
```yaml
views:
    # View tab title.
  - title: Example
    # Unique path for direct access /lovelace/${path}
    path: example
    # Each view can have a different theme applied. Theme should be defined in the frontend.
    theme: dark-mode
    # The cards to show on this view.
    cards:
        # The filter card will filter entities for their state
      - type: entity-filter
        entities:
          - device_tracker.paulus
          - device_tracker.anne_there
        state_filter:
          - 'home'
        card:
          type: glance
          title: People that are home

        # The picture entity card will represent an entity with a picture
      - type: picture-entity
        image: https://www.home-assistant.io/images/default-social.png
        entity: light.bed_light

    # Specify a tab icon if you want the view tab to be an icon.
  - icon: mdi:home-assistant
    # Title of the view. Will be used as the tooltip for tab icon
    title: Second view
    cards:
        # Entities card will take a list of entities and show their state.
      - type: entities
        # Title of the entities card
        title: Example
        # The entities here will be shown in the same order as specified.
        # Each entry is an entity ID or a map with extra options.
        entities:
          - light.kitchen
          - switch.ac
          - entity: light.living_room
            # Override the name to use
            name: LR Lights

        # The markdown card will render markdown text.
      - type: markdown
        title: Dashboard
        content: >
          Welcome to your **dashboard**.
```
