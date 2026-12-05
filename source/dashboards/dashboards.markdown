---
title: "多个仪表盘"
description: "在 Home Assistant 中创建多个仪表盘：为自己创建一个私人的总览，为家中其他人创建一个更简单的，以及在厨房里使用的平板视图。"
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
<img src='/images/dashboards/dashboard-manage-01.png' alt='Screenshot of the dashboard list'>
仪表盘列表的截图。
</p>

## Home Assistant 内置仪表盘

**内置**仪表盘开箱即用，无法删除，并且可编辑的选项有限。

### 默认显示在侧边栏中的仪表盘

默认情况下侧边栏中可用的预定义仪表盘：

- [主页仪表盘](#home-dashboard)。类别：内置。仅当它被设置为您的默认仪表盘时才会显示在侧边栏中。如果您将另一个仪表盘设为默认，则该仪表盘会取代它出现在侧边栏中。
- [活动仪表盘](#activity-dashboard)。类别：内置。
- 能源仪表盘。类别：内置。
- [历史仪表盘](#history-dashboard)。类别：内置。
- [地图仪表盘](#map-dashboard)。类别：用户创建。地图仪表盘是个例外：它开箱即用，但您可以自由编辑。这就是它被归类为**用户创建**仪表盘的原因。
- [待办事项列表仪表盘](#to-do-lists-dashboard)。类别：内置。

<p class='img'>
<img src='/images/dashboards/dashboards-out-of-the-box.png' alt='Screenshot of the dashboard list on a new installation'>
全新安装时仪表盘列表的截图。
</p>

### 默认仅显示在仪表盘列表中的仪表盘

一些内置仪表盘默认不显示在侧边栏中，但会列在 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %} 下。

- **灯光**仪表盘：您的灯光总览，按[楼层](/docs/organizing/floors/)和[区域](/docs/organizing/areas/)[分组](/docs/organizing/)。
- **安防**仪表盘：您的安防相关设备总览，按[楼层](/docs/organizing/floors/)和[区域](/docs/organizing/areas/)[分组](/docs/organizing/)。安防相关设备包括警报器、锁、摄像头、门/卷帘、运动传感器和二进制传感器等设备。
- **气候**仪表盘：您的气候设备总览，按[楼层](/docs/organizing/floors/)和[区域](/docs/organizing/areas/)[分组](/docs/organizing/)。气候仪表盘包括供暖和制冷设备、窗户和风扇等设备。
- **能源**仪表盘：如果您有此类实体（entity）可用，它可以让您将能源消耗和生产可视化。这包括来自电网和太阳能电池板的电力、燃气和水的消耗，以及电池储能的状态。
- **维护**仪表盘：您的电池实体总览，按[楼层](/docs/organizing/floors/)和[区域](/docs/organizing/areas/)[分组](/docs/organizing/)。电量低的电池会被高亮显示，以便您一眼就能看出哪些需要注意。

并非所有预定义仪表盘都列在 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %} 下。例如，**活动**和**历史**仪表盘由它们各自的集成（integration）提供支持。

### 主页仪表盘

**主页**仪表盘是一个入口，用于打开其他基于区域或主题（如灯光、气候或媒体播放器）的内置仪表盘。

**主页**仪表盘默认已预先填充，并显示按[区域](/docs/organizing/areas/)[分组](/docs/organizing/)的 {% term entities %}。

- 它使用[分区视图](/dashboards/sections/)类型和[瓷砖卡片](/dashboards/tile/)。
- 第一个视图显示您的所有区域以及[分配给这些区域](/docs/organizing/areas/)的 {% term entities %}。
- 此外，该仪表盘为每个区域提供一个单独的视图。
- 灯光、卷帘和摄像头等 {% term entities Entities%} 会自动按 {% term domain %} 分组。

<p class='img'>
<img src='/images/dashboards/home-dashboard-overview.png' alt='Screenshot of the built-in Home dashboard'>
内置主页仪表盘的截图。
</p>

#### 编辑主页仪表盘

1. 确保所有 {% term entities %} 都已[分配到某个区域](/docs/organizing/areas/#assigning-an-area-to-multiple-items)。
2. 在右上角，选择 {% icon "mdi:pencil" %} 图标。
3. 您可以添加实体来自定义仪表盘上显示的项目。
4. 如果您不喜欢卡片的排列方式，可以在 {% my areas title="**Settings** > **Areas, labels & zones**" %} 下[重新排序楼层和区域](/docs/organizing/areas/#reordering-areas-on-built-in-dashboards)。

#### 故障排除：实体未显示

1. 并非所有设备或实体类型都会自动添加到**主页**仪表盘中。
2. 确保该实体已[分配到某个区域](/docs/organizing/areas/#assigning-an-area-to-multiple-items)，然后再次检查仪表盘。

### 历史仪表盘

预定义的**历史**仪表盘由[历史集成](/integrations/history/)提供支持。要了解所使用的数据源以及如何导出数据，请参阅历史集成的文档。

### 活动仪表盘

预定义的**活动**仪表盘由[活动集成](/integrations/logbook/)提供支持。要控制显示或过滤哪些事件，请参阅活动集成的文档。

### 地图仪表盘

预定义的**地图**仪表盘由[地图卡片](/dashboards/map/)填充。在地图上，您可以看到您的[人员、设备和地理位置区域](/dashboards/map/#people-devices-and-zones-in-a-panel-view)及其最近的活动。

您可以像编辑其他任何仪表盘一样编辑此仪表盘。例如，如果您愿意，可以编辑[视图](/dashboards/views/)以使用**侧边栏**代替默认的**面板**视图类型。**人员**、**设备**和**地理位置区域**选项卡仅在**面板**视图类型中可用，因此切换后它们将不再显示。要更改地图的外观（例如其**地图样式**），请编辑地图卡片并展开**外观**。

基础地图来自[地图瓦片](/integrations/map_tiles/)集成，无需任何设置。如果您想要另一个地图，例如包含其他实体或设置的地图，可以从**地图**模板[创建一个新仪表盘](#creating-a-new-dashboard)。

#### 地图与在场检测

如果您在地图上看到[人员](/integrations/person/)，则表示您已连接了支持[在场检测](/integrations/#presence-detection)的设备。例如，如果您的手机上安装了 [Home Assistant Companion App](https://companion.home-assistant.io/) 并允许位置跟踪，就会出现这种情况。

### 待办事项列表仪表盘

预定义的**待办事项列表**仪表盘由[待办事项集成](/integrations/todo/)提供支持。要了解如何使用待办事项和购物清单，请参阅待办事项列表集成的文档。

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
这可以是来自互联网的网页，也可以是来自本地机器或设备（如路由器或 NAS）的本地网页。网页仪表盘使用[网页卡片](/dashboards/iframe/)。

<img class="no-shadow" src='/images/blog/2024-04/dashboard-webpage.png' alt='Screenshots showing addition of a new webpage dashboard to Home Assistant, embedding the Home Assistant website.'>

此仪表盘取代了旧的 iFrame 面板（`iframe_panel`）。如果您在 YAML 配置中已有配置好的面板，Home Assistant 将在升级时自动将它们迁移到新的网页仪表盘。

<img class="no-shadow" src='/images/blog/2024-04/embedded-home-assistant-website.png' alt='Screenshot showing the Home Assistant website embedded into the Home Assistant frontend using a webpage dashboard.'>

请注意，由于某些网站实施的安全限制，并非每个网页都可以嵌入。这些限制由您的浏览器强制执行，并阻止将它们嵌入到 Home Assistant 仪表盘中。

## 设置默认仪表盘

默认仪表盘是您打开 Home Assistant 时显示的仪表盘。它列在侧边栏顶部。

- 如果您拥有管理员权限，可以为所有用户设置一个初始默认仪表盘。
   1. 前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}。
   2. 在仪表盘列表中，找到您感兴趣的仪表盘，并选择 {% icon "mdi:dots-vertical" %} 菜单。
   3. 选择**设为默认**。

      ![Setting a default dashboard for all users](/images/dashboards/dashboards-set-default.png)

   4. **结果**：所有用户打开 Home Assistant 时都会显示此仪表盘。
- 要更改您的个人默认仪表盘，您不需要管理员权限。
   1. 前往 {% my profile_preferences title="**User profile** > **Appearance**" %}。
   2. 在**仪表盘**旁边，选择您的默认仪表盘。

      ![Changing your own default dashboard](/images/dashboards/dashboard-change-your-default.png)
   3. 如果您希望壁挂平板使用与其他设备不同的仪表盘，请为壁挂平板使用一个单独的用户配置文件。
      - 如果您将手机设置为一个仪表盘，而将壁挂平板设置为另一个仪表盘，且使用同一用户，那么它们都会恢复为默认仪表盘。

## 创建新仪表盘

内置仪表盘会在您添加新设备时自动更新。如果您想要一个自定义的仪表盘，建议不要更改**总览**仪表盘，而是创建一个新仪表盘。

这样将保持默认仪表盘完好无损。

1. 前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}。
2. 选择**添加仪表盘**。
3. 在对话框中，选择以下选项之一：
   - 如果您想从一个预先填充的仪表盘开始，请选择**总览（旧版）**或建议的选项之一，例如**地图**仪表盘。
   - 如果您想从一个完全空白的仪表盘开始，请选择**从头开始新建仪表盘**。

4. 在**添加新仪表盘**对话框中，输入名称并选择一个图标。
   - 定义此仪表盘是否应仅对管理员用户可见。
   - 定义您是否希望该仪表盘列在侧边栏中。
   - 选择**创建**。
   - 结果：仪表盘已添加。

## 编辑新仪表盘

1. 打开您的新仪表盘，在屏幕右上角选择 {% icon "mdi:pencil" %} 按钮。
   - 结果：出现**编辑仪表盘**对话框。
2. 选择要在此新仪表盘上显示的区域，然后选择**保存**。
3. 如果您想对仪表盘进行更详细的控制，您需要接管控制：
     - 这意味着当新的仪表盘元素可用时，此仪表盘将不再自动更新。
     - 一旦您接管了控制，就无法让这个特定的仪表盘恢复自动更新。不过，您可以创建一个新的默认仪表盘。
     - 要继续，请在对话框中选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**接管控制**。
4. 现在，您可以[添加徽章](/dashboards/badges/#adding-a-badge-to-your-dashboard)、[添加卡片](/dashboards/cards/#adding-cards-to-your-dashboard)或[添加视图](/dashboards/views/#adding-a-view-to-a-dashboard)。
5. 要**撤销**或**重做**更改，请选择仪表盘顶部的按钮。

   ![Screenshot of the undo and redo buttons on top of the dashboard](/images/dashboards/dashboard-undo-redo.png)

## 为仪表盘设置背景

您可以为整个仪表盘设置背景图像。背景显示在仪表盘所有视图的后面，除非某个视图有[自己的背景](/dashboards/views/#background)。

1. 打开仪表盘。在屏幕右上角，选择**编辑仪表盘** {% icon "mdi:pencil" %}。
   - 在窄屏（如手机）上，此选项可能位于**菜单** {% icon "mdi:dots-vertical" %} 下。
2. 在仪表盘标题旁边，选择**编辑标题** {% icon "mdi:pencil" %}。
   - 结果：会打开一个包含仪表盘设置的对话框。
3. 打开**背景**选项卡。
4. 选择**背景图像**，并根据需要调整其他背景设置，例如不透明度和大小。
   - 这些设置与视图的设置相同。有关每个设置的说明，请参阅[视图特定的背景设置](/dashboards/views/#view-specific-background-settings)。
5. 选择**更新**。

**背景**选项卡不适用于 [YAML 仪表盘](#adding-yaml-dashboards)以及仍在自动生成的仪表盘。要为自动生成的仪表盘设置背景，请先[接管控制](#editing-a-new-dashboard)。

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

如果您不使用某个预定义仪表盘，或者创建了一个不再需要的仪表盘，您可以删除该仪表盘。之后它将不再显示在侧边栏中。

1. 前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}。
2. 从仪表盘列表中，选择要删除的仪表盘。
3. 在对话框中，选择**删除**。
   ![Deleting a dashboard](/images/dashboards/delete_dashboard.png)

要一次删除多个仪表盘：

1. 前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}。
2. 选择 {% icon "mdi:format-list-checks" %} **进入选择模式**按钮。
3. 选择要删除的仪表盘。
4. 在列表顶部的栏中，选择**删除**，然后确认。
   - 结果：所选仪表盘被永久删除。

您只能删除在 UI 中创建的仪表盘。内置仪表盘和在 YAML 中配置的仪表盘会被跳过。在这种情况下，对话框会告诉您所选仪表盘中有多少个可以删除。

## 从侧边栏添加或移除仪表盘

除内置的**总览**外，列在 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %} 中的任何仪表盘都可以随时添加到 Home Assistant UI 左侧的垂直栏中或从中移除。这不同于[重新排序或隐藏已在侧边栏中的项目](#reorganizing-items-in-the-sidebar)。

要从侧边栏添加或移除仪表盘：

1. 前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}。
2. 在要添加或移除的所列仪表盘右侧，选择**溢出菜单** {% icon "mdi:dots-vertical" %}，然后选择**编辑**。
3. 在仪表盘编辑对话框中，在**添加到侧边栏**旁边，打开或关闭该设置。
4. 选择**更新**。

## 重新整理侧边栏中的项目

您可以定义侧边栏中显示哪些元素以及它们的显示顺序。

1. 前往 {% my profile_preferences title="**User profile** > **Appearance**" %}。
2. 在**更改侧边栏项目的顺序并隐藏项目**旁边，选择**编辑**。
3. 拖放项目以重新排序，切换项目以显示或隐藏它们。
4. 选择**保存**。

## 将侧边栏恢复为默认设置

如果您通过隐藏项目或更改其顺序自定义了侧边栏，可以将侧边栏恢复为其默认设置。

1. 前往 {% my profile_preferences title="**User profile** > **Appearance**" %}。
2. 在**更改侧边栏项目的顺序并隐藏项目**旁边，选择**编辑**。
3. 选择三个点 {% icon "mdi:dots-vertical" %} 菜单，然后选择**重置为默认值**。

## 添加 YAML 仪表盘

您可以使用 YAML 来定义仪表盘。每个 YAML 仪表盘都从其自己的 YAML 文件加载。

如果这是您第一次编辑 `configuration.yaml` 文件，请参阅[编辑 configuration.yaml](/docs/configuration/#editing-configuration.yaml) 以了解如何安装文件编辑器并找到该文件。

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
  description: "Controls how resources are loaded. Set to `yaml` to load resources from the `resources` key in YAML configuration. Set to `storage` to manage resources through the UI."
  type: string
  default: storage
resources:
  required: false
  description: "List of resources that should be loaded. Requires `resource_mode: yaml` to take effect. After changing the YAML configuration, select the three dots {% icon \"mdi:dots-vertical\" %} menu (top-right) and select **Reload resources** to pick up changes without restarting Home Assistant. You can also use the [Reload dashboard resources](/actions/lovelace.reload_resources/) action."
  type: list
  keys:
    url:
      required: true
      description: The URL of the resource to load.
      type: string
    type:
      required: true
      description: "The type of resource, this should be either `module` for a JavaScript module or `css` for a StyleSheet."
      type: string
dashboards:
  required: false
  description: "Additional YAML dashboards. The key is used for the URL and should contain a hyphen (`-`), except for `lovelace`, which is allowed for backward compatibility."
  type: map
  keys:
    mode:
      required: true
      description: "The mode of the dashboard, this should always be `yaml`. Dashboards in `storage` mode can be created in the configuration panel."
      type: string
    filename:
      required: true
      description: "The file in your `config` directory where the configuration for this panel is."
      type: string
    title:
      required: true
      description: "The title of the dashboard, will be used in the sidebar."
      type: string
    icon:
      required: false
      description: The icon to show in the sidebar. You can use any icon from [Material Design Icons](https://pictogrammers.com/library/mdi/). Prefix the icon name with `mdi:`, ie `mdi:home`.
      type: string
    show_in_sidebar:
      required: false
      description: Should this dashboard be shown in the sidebar.
      type: boolean
      default: true
    require_admin:
      required: false
      description: Should this dashboard be only accessible for admin users.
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
