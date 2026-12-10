---
title: "Managing dashboards"
description: "Manage dashboards in Home Assistant, including built-in dashboards, creating and editing dashboards, and adding them to the sidebar."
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

Home Assistant provides built-in dashboards out of the box.
You can't delete built-in dashboards, and you can edit built-in dashboards only to a limited degree.
In the dashboard list, the **Type** column shows **Built-in** for these dashboards.

### 默认显示在侧边栏中的仪表盘

The following dashboards are shown in the sidebar by default:

- [Overview dashboard](#overview-dashboard)
- [Activity dashboard](#activity-dashboard)
- Energy dashboard
- [History dashboard](#history-dashboard)
- [Map dashboard](#map-dashboard)
- [To-do lists dashboard](#to-do-lists-dashboard)

The **Overview** dashboard is shown in the sidebar only while it is set as your default dashboard.
If you set another dashboard as default, that dashboard appears in the sidebar instead.

The **Map** dashboard is an exception.
Home Assistant provides the **Map** dashboard out of the box, but you can rename or delete the dashboard like your own dashboards, so the **Type** column shows **User created**.
To change the cards, [take control](#taking-control-of-a-generated-dashboard) of the **Map** dashboard.

<p class='img'>
<img src='/home-assistant/images/dashboards/dashboards-out-of-the-box.png' alt='Screenshot of the dashboard list on a new installation'>
全新安装时仪表盘列表的截图。
</p>

### 默认仅显示在仪表盘列表中的仪表盘

Some built-in dashboards are not shown in the sidebar by default, but are listed under {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}:

- The **Lights** dashboard shows your {% term lights %}, grouped by {% term floors %} and {% term areas %}.
- The **Security** dashboard shows your security-related {% term devices %}, grouped by floors and areas.
  For more information, refer to [Security dashboard](#security-dashboard).
- The **Climate** dashboard shows your climate devices, grouped by floors and areas.
- The **Maintenance** dashboard shows your battery {% term entities %}, grouped by floors and areas.
  Low batteries are highlighted, so you can spot the batteries that need attention at a glance.

并非所有预定义仪表盘都列在 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %} 下。例如，**活动**和**历史**仪表盘由它们各自的集成（integration）提供支持。

### Overview dashboard

The **Overview** dashboard is the first page you see after onboarding.
Home Assistant generates it from your devices and your {% term areas %}, and keeps it up to date.
When you add a device or create an area, it shows up on the **Overview** dashboard without any work from you.
From the **Overview** dashboard, you open the dashboards for each area and for topics like lights, climate, or media players.

At the top, you find your favorites and your areas.
Summaries for topics like lights and climate tell you what is going on at home.

![Overview dashboard with a welcome message, a Favorites section, area tiles grouped by floor, and summaries for lights, climate, security, media players, maintenance, and energy](/home-assistant/images/dashboards/overview-dashboard.png)

#### Personalizing the Overview dashboard

You decide what is shown at the top of the **Overview** dashboard and which summaries appear.
The rest of the dashboard follows your devices and areas.

1. In the sidebar, select **Overview**.
2. In the top right, select **Edit overview** {% icon "mdi:pencil" %}.
   - On a phone or in a narrow window, select the menu {% icon "mdi:dots-vertical" %} first.
   - Result: The **Edit Overview page** dialog opens.

     ![The Edit Overview page dialog with the Personalize and Summaries sections](/home-assistant/images/dashboards/overview-edit-dialog.png)
3. To hide the greeting, turn off **Welcome message**.
4. To pin an entity to the top of the dashboard, under **Favorite entities**, select **Add favorite** and choose the entity.
   - Repeat this step for each entity you want to pin.
   - To remove or reorder favorites, refer to [Adding, removing, and reordering favorites on the **Overview** dashboard](#adding-removing-and-reordering-favorites-on-the-overview-dashboard).
5. To show only the entities you picked yourself, turn off **Suggested entities**.
   - Suggestions only use the space that your favorites leave free. If your favorites fill the section, no suggestions are shown, and you can't change this setting.
6. Under **Summaries**, turn off the summaries you don't need.
   - A summary only appears on the dashboard if there is something to show. For example, **Lights** needs at least one light.
   - To change their order, drag a summary by its handle {% icon "mdi:drag-horizontal-variant" %}.
7. To add a link to another page of Home Assistant, select **Add shortcut**.
   - Enter the **Navigation path** and a **Label**, and choose an **Icon** and a **Color**.
   - Result: The shortcut is added as a tile to the summaries.
8. Select **Save**.
   - Result: The **Overview** dashboard shows your changes.

The **Overview** dashboard organizes your devices by area.
To get the most out of it, [create your areas](/home-assistant/docs/organizing/areas/#creating-an-area) and [assign your devices to them](/home-assistant/docs/organizing/areas/#assigning-an-area-to-multiple-items).

#### Moving a card on the Overview dashboard

Home Assistant arranges the cards on the **Overview** dashboard for you, so you can't move the cards one by one.
You can change the order of the cards in the following ways:

- To show an entity at the top of the dashboard, [add it to your favorites](#adding-removing-and-reordering-favorites-on-the-overview-dashboard).
- To change the order of your floors and areas, follow the steps in [Reordering areas on built-in dashboards](/docs/organizing/areas/#reordering-areas-on-built-in-dashboards).

To arrange every card yourself, use a dashboard that you created yourself.
For the steps, refer to [Creating a new dashboard](#creating-a-new-dashboard).

#### Deleting a card from the Overview dashboard

Home Assistant creates the cards on the **Overview** dashboard for you, so you can't delete the cards one by one.
To remove a card, hide its entity.
A hidden entity keeps working, but dashboards that Home Assistant creates for you no longer show it.

1. On the **Overview** dashboard, open the area or the summary that shows the card.
2. Select the name on the card.
   - Result: The {% term "more info dialog" %} of the entity opens.
3. In the top right of the dialog, select **Settings** {% icon "mdi:cog-outline" %}.
4. Turn off **Visible**.
5. Select **Update**.
   - Result: The card is no longer shown on the **Overview** dashboard.

To show the card again, follow the steps in [Hiding an entity](/home-assistant/docs/configuration/customizing-entities/#hiding-an-entity), and turn on **Visible**.

#### Adding, removing, and reordering favorites on the Overview dashboard

Favorites are shown at the top of the **Overview** dashboard, so you can reach them quickly.

1. On the **Overview** dashboard, select **Edit overview** {% icon "mdi:pencil" %}.
   - On a phone or in a narrow window, select the menu {% icon "mdi:dots-vertical" %} first.
2. To add a favorite, under **Favorite entities**, select **Add favorite**, and then select the entity.
   - To add more favorites, repeat this step.
3. To remove a favorite, select **Delete** {% icon "mdi:delete" %} next to it.
4. To change the order of your favorites, drag a favorite by its handle {% icon "mdi:drag-horizontal-variant" %}.
5. Select **Save**.
   - Result: The **Favorites** section shows your favorites in the new order.

#### Troubleshooting: entity is not showing

1. Not all devices or entity types are automatically added to the **Overview** dashboard.
2. Make sure the entity is [assigned to an area](/home-assistant/docs/organizing/areas/#assigning-an-area-to-multiple-items) and check the dashboard again.

### 历史仪表盘

预定义的**历史**仪表盘由[历史集成](/home-assistant/integrations/history/)提供支持。要了解所使用的数据源以及如何导出数据，请参阅历史集成的文档。

### 活动仪表盘

预定义的**活动**仪表盘由[活动集成](/home-assistant/integrations/logbook/)提供支持。要控制显示或过滤哪些事件，请参阅活动集成的文档。

### 地图仪表盘

预定义的**地图**仪表盘由[地图卡片](/home-assistant/dashboards/map/)填充。在地图上，您可以看到您的[人员、设备和地理位置区域](/home-assistant/dashboards/map/#people-devices-and-zones-in-a-panel-view)及其最近的活动。

您可以像编辑其他任何仪表盘一样编辑此仪表盘。例如，如果您愿意，可以编辑[视图](/home-assistant/dashboards/views/)以使用**侧边栏**代替默认的**面板**视图类型。**人员**、**设备**和**地理位置区域**选项卡仅在**面板**视图类型中可用，因此切换后它们将不再显示。要更改地图的外观（例如其**地图样式**），请编辑地图卡片并展开**外观**。

The base map comes from the [Map tiles](/home-assistant/integrations/map_tiles/) integration, which needs no setup.
If you want another map, for example with other entities or settings, you can [create a new dashboard](#creating-a-new-dashboard) from the **Map** template.
To choose which entities it shows, [take control](#taking-control-of-a-generated-dashboard) of the new dashboard, and then edit its map card.
For the settings, refer to [Map card](/home-assistant/dashboards/map/#card-settings).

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

此仪表盘取代了旧的 iFrame 面板（`iframe_panel`）。如果您在 YAML 配置中已有配置好的面板，Home Assistant 将在升级时自动将它们迁移到新的网页仪表盘。

<img class="no-shadow" src='/home-assistant/images/blog/2024-04/embedded-home-assistant-website.png' alt='Screenshot showing the Home Assistant website embedded into the Home Assistant frontend using a webpage dashboard.'>

请注意，由于某些网站实施的安全限制，并非每个网页都可以嵌入。这些限制由您的浏览器强制执行，并阻止将它们嵌入到 Home Assistant 仪表盘中。

## 设置默认仪表盘

The default dashboard is the dashboard that is shown when you open Home Assistant.
It is listed at the top of the sidebar.
You can set a default dashboard for all users, and each user can choose a personal default dashboard.
A personal default dashboard takes priority over the default dashboard for all users.

### Setting the default dashboard for all users

Prerequisites:

- You need administrator rights.

1. Go to {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}.
2. On the right of the dashboard you want to set as the default, select the **Overflow menu** {% icon "mdi:dots-vertical" %} and then **Set as default**.
   - For the dashboard that is already the default, **Set as default** is not available.
   - A dashboard that is **Admin-only** can't be the default dashboard. To set it as the default anyway, turn off **Admin-only** for the dashboard first.
3. In the **Set as default dashboard?** dialog, select **OK**.
   - Result: Home Assistant shows the dashboard to all users who have not chosen a personal default dashboard.

### Changing your own default dashboard

You do not need administrator rights to change your own default dashboard.
Your choice applies to your account on every device where you sign in.

1. Go to {% my profile_preferences title="**User profile** > **Appearance**" %}.
2. Next to **Dashboard**, select your default dashboard.

   ![Changing your own default dashboard](/images/dashboards/dashboard-change-your-default.png)
   - To use the default dashboard for all users again, select **Auto (use system settings)**.

To use a different default dashboard on a wall tablet, sign in on the wall tablet with a separate user.

## 创建新仪表盘

The built-in dashboards are generated for you, so you can't place your own cards on them.
When you want to decide yourself what goes where, create your own dashboard.
The built-in dashboards stay as they are, but you can still adjust some of them.
For example, you can [personalize the Overview dashboard](#personalizing-the-overview-dashboard) and [add favorites to the Security dashboard](#adding-favorites-to-the-security-dashboard).

1. Go to {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}.
2. Select **Add dashboard**.
3. Choose how to start.
   - To start with an empty dashboard, select **New dashboard from scratch**.
   - To start from a template, select it under **Dashboards**. Examples are **Overview (Legacy)** and **Map**. A dashboard made from a template is generated for you. To change its cards, [take control](#taking-control-of-a-generated-dashboard) of it.
   - To show a webpage, refer to [Webpage dashboard](#webpage-dashboard).
4. In the **Add new dashboard** dialog, enter a **Title** and select an **Icon**.
   - Home Assistant fills in the **URL** from the title. If you change the title later, the URL stays the same.
   - To show the dashboard only to administrators, turn on **Admin-only**. For more information, refer to [Making a dashboard admin-only](#making-a-dashboard-admin-only).
   - To open the dashboard from the sidebar, leave **Add to sidebar** turned on.
5. Select **Create**.
   - Result: The dashboard is added to the list of dashboards.

## 编辑新仪表盘

How you edit a dashboard depends on how you created it:

- If you created it from a template, such as **Overview (Legacy)** or **Map**, it is generated for you. To change it, first [take control](#taking-control-of-a-generated-dashboard) of it. Then you can edit the cards that the template created.
- If you created it from scratch, it is ready to edit. Follow these steps.

1. To open your new dashboard, go to {% my lovelace_dashboards title="**Settings** > **Dashboards**" %} and select it in the list.
   - If you left **Add to sidebar** turned on, you can also select its name in the sidebar.
   - Result: The dashboard has one view. The view uses the [sections view](/home-assistant/dashboards/sections/) layout and has one section, called **New section**.
2. In the top right, select **Edit dashboard** {% icon "mdi:pencil" %}.
   - On a narrow screen, such as a phone, this option might be under **Menu** {% icon "mdi:dots-vertical" %}.
3. In the section, select **Add card** {% icon "mdi:plus" %}.
4. Choose how to add the card.
   - To start from your devices, on the **By entity** tab, select one or more entities. Then select one of the suggested cards. The card is added right away.
   - To pick a card type first, on the **By card** tab, select the card. Adjust the card if you like, and select **Save**.
   - Result: The card is shown in the section.
5. To rearrange your cards, drag them to a new position.
6. To undo or redo a change, select **Undo** or **Redo** on top of the dashboard.

   ![Undo and redo buttons on top of the dashboard](/home-assistant/images/dashboards/dashboard-undo-redo.png)

7. When you are done, in the top right, select **Done**.

From here, you can [add a badge](/home-assistant/dashboards/badges/#adding-a-badge-to-your-dashboard), [add more cards](/home-assistant/dashboards/cards/#adding-cards-to-your-dashboard), or [add a view](/home-assistant/dashboards/views/#adding-a-view-to-a-dashboard).

## Taking control of a generated dashboard

A dashboard that you created from a template, such as **Overview (Legacy)**, is generated for you.
Home Assistant keeps it up to date when you add new devices.
To change its cards one by one, take control of it.
After that, the dashboard no longer updates on its own, and you can't undo this step.
To get a generated dashboard again, [create a new dashboard](#creating-a-new-dashboard) from the template.

You can't take control of the [Overview dashboard](#overview-dashboard).
You don't need to take control of a dashboard that you created from scratch.

1. Open the dashboard, and in the top right, select **Edit dashboard** {% icon "mdi:pencil" %}.
   - Result: The **Edit dashboard** dialog opens. For **Overview (Legacy)**, you can choose the **Areas to display** here without taking control.
   - For some templates, such as **Map**, the **Take control of your dashboard** dialog opens directly. In that case, continue with step 3.
2. In the dialog, select the three dots {% icon "mdi:dots-vertical" %} menu, and then select **Take control**.
3. Read the text in the dialog. To continue, select **Take control**.
   - Result: You can now change the cards of the dashboard. For the steps, refer to [Dashboard cards](/home-assistant/dashboards/cards/).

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

The **Background** tab is not available for [YAML dashboards](#adding-yaml-dashboards) and for dashboards that are still generated automatically. To set a background for a generated dashboard, [take control](#taking-control-of-a-generated-dashboard) of it first.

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

If you created a dashboard that you no longer need, you can delete the dashboard.
You can also delete the [Map dashboard](#map-dashboard).
After you delete a dashboard, the dashboard is no longer shown in the sidebar.

1. Go to {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}.
2. On the right of the dashboard you want to delete, select the **Overflow menu** {% icon "mdi:dots-vertical" %} and then **Delete**.
3. In the confirmation dialog, select **Delete**.
   - Result: The dashboard is permanently deleted.

要一次删除多个仪表盘：

1. 前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}。
2. 选择 {% icon "mdi:format-list-checks" %} **进入选择模式**按钮。
3. 选择要删除的仪表盘。
4. 在列表顶部的栏中，选择**删除**，然后确认。
   - 结果：所选仪表盘被永久删除。

您只能删除在 UI 中创建的仪表盘。内置仪表盘和在 YAML 中配置的仪表盘会被跳过。在这种情况下，对话框会告诉您所选仪表盘中有多少个可以删除。

## 从侧边栏添加或移除仪表盘

Except for the built-in **Overview**, any dashboard that is listed in {% my lovelace_dashboards title="**Settings** > **Dashboards**" %} can be added to or removed from the vertical bar on the left side of Home Assistant UI at any time. This is different from [reordering or hiding items that are already in the sidebar](/dashboards/customizing-the-sidebar/#reordering-and-hiding-sidebar-items).

要从侧边栏添加或移除仪表盘：

1. 前往 {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}。
2. 在要添加或移除的所列仪表盘右侧，选择**溢出菜单** {% icon "mdi:dots-vertical" %}，然后选择**编辑**。
3. 在仪表盘编辑对话框中，在**添加到侧边栏**旁边，打开或关闭该设置。
4. 选择**更新**。

## Making a dashboard admin-only

An admin-only dashboard is only shown to [administrators](/home-assistant/docs/configuration/user-configuration/#about-user-accounts). Other users don't see it in their sidebar and can't open it. For example, use it for a dashboard with system information, such as updates and backups, or for a dashboard you are still building. Admin-only hides the dashboard, but not the entities on it. Other users can still see and control them in other places. To change this setting, you need to be an administrator.

To make a dashboard admin-only:

1. Go to {% my lovelace_dashboards title="**Settings** > **Dashboards**" %}.
2. On the right of the dashboard, select the **Overflow menu** {% icon "mdi:dots-vertical" %} and then **Edit**.
3. Turn on **Admin-only**.
   - You can't turn this on for the default dashboard. To make it admin-only, first [set another dashboard as default](#setting-a-default-dashboard).
   - To show the dashboard to all users again, turn this setting off.
4. Select **Update**.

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
  description: "Controls how resources are loaded. Set to `yaml` to load resources from the `resources` key in YAML configuration. Set to `storage` to manage resources through the UI."
  type: string
  default: storage
resources:
  required: false
  description: "List of resources that should be loaded. Requires `resource_mode: yaml` to take effect. After changing the YAML configuration, select the three dots {% icon "mdi:dots-vertical" %} menu (top-right) and select **Reload resources** to pick up changes without restarting Home Assistant. You can also use the [Reload dashboard resources](/home-assistant/actions/lovelace.reload_resources/) action."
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
