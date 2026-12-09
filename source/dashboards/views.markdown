---
title: "仪表盘视图"
description: "视图是仪表盘中的一个标签页，将相关的卡片组合在一起，例如客厅标签页或能源标签页。"
related:
  - docs: /dashboards/masonry/
    title: Masonry 视图
  - docs: /dashboards/panel/
    title: Panel 视图
  - docs: /dashboards/sidebar/
    title: Sidebar 视图
  - docs: /dashboards/sections/
    title: Sections 视图
  - docs: /dashboards/
    title: 关于仪表盘
  - docs: /dashboards/cards/#adding-cards-to-your-dashboard
    title: 向视图添加卡片
  - docs: /common-tasks/os/#configuring-access-to-files
    title: 配置文件访问权限
---

视图是仪表盘中的一个标签页。例如，下面的截图显示了用户创建的仪表盘 **Main controls** 的其中一个视图。

<p class='img'>
    <img src='/home-assistant/images/dashboards/dashboard_view-tab.png' alt='Screenshot of one of the view tabs of a user-created dashboard'>
    用户创建的仪表盘的其中一个视图标签页
</p>

视图控制布局。

<p class='img'>
    <img src='/home-assistant/images/dashboards/layout-types.png' alt='The four view types: Sections, Panel, Sidebar, and Masonry'>
    四种视图类型：Sections（默认）、Panel、Sidebar 和 Masonry。
</p>

有四种不同的视图类型：

- **Sections（默认）**：以网格系统排列卡片，并允许您将它们分组到区块中。
- **Masonry**：根据卡片大小将卡片排列成列。
- **Panel**：以全宽显示一张卡片，例如地图或图片。
- **Sidebar**：将卡片排列成两列，一列较宽，右侧一列较小。

## 向仪表盘添加视图

{% note %}
您无法向内置仪表盘 **Activity**、**Climate**、**Energy**、**History**、**Lights**、**Maintenance**、**Overview**、**Security** 和 **To-do lists** 添加视图。要创建自己的视图，请[创建一个新仪表盘](/home-assistant/dashboards/dashboards/#creating-a-new-dashboard)，[添加您想要的卡片](/home-assistant/dashboards/cards/#adding-cards-to-your-dashboard)，然后添加视图。
{% endnote %}

1. 要向仪表盘添加视图，请在右上角选择铅笔图标。
2. 在顶部菜单栏中选择 `+` 按钮。

    ![Views toolbar](/home-assistant/images/dashboards/views.png)

3. 定义视图设置：
   - 如果需要视图标题，请输入 **Title**。
   - 如果想显示图标，请选择[视图图标](#view-icon)。
     - 如果定义了图标，则只显示图标。文本标题将作为工具提示显示。要同时显示图标和文本标题，请启用 **Show icon and title** 开关。
     - 我们使用 [Material icons](https://pictogrammers.com/library/mdi/)。
   - 如果想链接到另一个视图，请定义 [URL](#url-of-a-view)。
   - 如果想使用之前定义的主题，请选择[主题](/home-assistant/integrations/frontend/#themes)。
   - 选择[视图类型](#view-type)。
   - 如果此视图仅用作[子视图（subview）](#subview)，请启用 **Subview** 开关。
   - 如果您使用的是 **Sections 视图**，请选择要使用的列数，如果想让系统填补卡片之间的空隙，请启用 **Dense section placement.**。

   ![The create new view configuration dialog](/home-assistant/images/dashboards/dashboard_view_configuration_03.png)

4. 要使用背景图片，请在 **Background** 标签页上选择一张图片并自定义背景设置。[阅读有关这些选项的更多信息。](#background)

5. 在 **Badges** 标签页上，选择您希望以徽章（badge）表示的实体。
    - Sidebar 和 panel 视图不支持徽章。
6. 默认情况下，新视图对所有用户可见。在 **Visibility** 标签页上，您可以为特定用户禁用该视图。

## 重新排序视图

您可以更改仪表盘视图标签页的顺序。例如，您可以将最常用的视图移到第一位。

1. 打开仪表盘。在屏幕右上角，选择 **Edit dashboard** {% icon "mdi:pencil" %}。
   - 在窄屏（如手机）上，此选项可能位于 **Menu** {% icon "mdi:dots-vertical" %} 下。
2. 将视图的标签页拖动到新位置。
   - 在触摸屏上，选中的标签页有一个拖动手柄 {% icon "mdi:drag-horizontal-variant" %}。通过手柄拖动标签页。要拖动另一个标签页，请先长按它。
   - 使用键盘时，将焦点移到标签页上。要将其向前移动一位，请按 <kbd>Alt</kbd>+<kbd>↑</kbd>。要将其向后移动一位，请按 <kbd>Alt</kbd>+<kbd>↓</kbd>。
3. 选择 **Done**。

## 将视图迁移到 sections 视图

如果您已经定义了一个视图，但现在希望将其作为 section 视图类型，您可以迁移该内容。例如，您可以从 masonry 视图迁移到 sections 视图。目前，您无法将 sections 视图类型迁移为其他视图类型。

迁移不会影响当前视图。它将保持原样，并会创建一个新的附加视图。

要将视图迁移为 sections 视图类型，请按照以下步骤操作：

1. 打开要迁移的视图，并进入编辑模式。
2. 在配置对话框中，选择新的视图类型。
3. 如果新的视图类型提供了其他设置，请定义这些设置。
   - 有关这些设置的更多信息，请参阅该视图类型的文档。
4. 在右上角，选择 **Convert**。
   - 结果：将创建一个新的附加视图。
   - 您当前的视图将保持不变。
   - 会打开一个新标签页，您的所有卡片都会被导入到新视图中。
5. 在 **Imported cards** 区块中，逐个选取卡片，并将它们拖动到各个区块中。
   - 要编辑和自定义视图，请按照 [sections 视图](/home-assistant/dashboards/sections/)文档中的步骤操作。

    ![Move cards from imported cards section onto your dashboard](/home-assistant/images/dashboards/imported-cards.png)
6. 要保存更改，请选择 **Done**。
    - 结果：将显示您的新仪表盘。
    - 如果有尚未整合的卡片，您以后仍可以添加它们。它们仍可在编辑模式的 **Imported cards** 区块中找到。

## 视图的 URL

当使用支持导航的卡片（`navigation_path`）时，您可以从一个视图中的卡片链接到另一个视图。此处提供的字符串将附加到字符串 `/lovelace/` 之后，以创建指向该视图的路径。请勿在路径中使用特殊字符。请勿以数字开头路径，否则解析器会将您的路径读取为视图索引。

### 示例

视图配置：

```yaml
- title: Living room
  # the final path is /lovelace/living_room
  path: living_room
```

图片卡片配置：

```yaml
- type: picture
  image: /local/living_room.png
  tap_action:
    action: navigate
    navigation_path: /lovelace/living_room
```

## 视图图标

如果定义了视图图标，则只显示图标。文本标题将作为工具提示显示。要同时显示图标和文本标题，请启用 **Show icon and title** 开关。

### 示例

```yaml
- title: Garden
  icon: mdi:flower
```
```yaml
- title: Garden
  icon: mdi:flower
  show_icon_and_title: true
```

## 可见性

您可以将视图的可见性指定为整体或按用户设置。（注意：这仅针对标签页的显示。URL 路径仍然可以访问）

### 示例

```yaml
views:
  - title: Ian
    visible:
      - user: 581fca7fdc014b8b894519cc531f9a04
    cards:
      ...
  - title: Chelsea
    visible:
      - user: 6e690cc4e40242d2ab14cf38f1882ee6
    cards:
      ...
  - title: Admin
    visible: db34e025e5c84b70968f6530823b117f
    cards:
      ...
```

### visible 对象的选项

如果您将 `visible` 定义为对象而不是布尔值，以指定显示视图标签页的条件：

{% configuration badges %}
user:
  required: true
  description: 可以看到该视图标签页的用户 ID（在用户配置页面找到的唯一十六进制值）。
  type: string
{% endconfiguration %}

## 在 YAML 中更改视图类型

您可以通过使用不同的视图类型在 YAML 中更改视图的布局。默认值为 [`section`](/home-assistant/dashboards/section)。

### 示例

```yaml
- title: Map
  type: panel
  cards:
    - type: map
      entities:
        - device_tracker.demo_paulus
        - zone.home
```

## 主题

为视图及其卡片设置单独的[主题](/home-assistant/integrations/frontend/#themes)。

### 示例

```yaml
- title: Home
  theme: happy
```

## 背景

可以自定义视图的背景设置以显示背景。要为仪表盘的所有视图使用相同的背景，请改为[为仪表盘设置背景](/home-assistant/dashboards/dashboards/#setting-a-background-for-a-dashboard)。或者，也可以使用主题变量来自定义所有视图的背景。

如果设置了多个背景，Home Assistant 只会使用其中一个，按以下优先级从高到低排列：

1. 视图的背景
2. 仪表盘的背景
3. [背景主题变量](#background-theme-variable)

### 视图特定的背景设置

要为视图设置背景，请打开仪表盘并选择 **Edit dashboard** {% icon "mdi:pencil" %}。在视图名称旁边，选择 **Edit view** {% icon "mdi:pencil" %}，然后打开 **Background** 标签页。

- **Background image**：将图片文件拖放到 **Add picture** 字段中，或选择 **select from media** 从您的媒体中选取图片。支持的格式为 JPEG、PNG 和 GIF。
- 添加图片后，您可以调整 **Background settings**：
  - **Background opacity**：图片的透明程度，从完全可见到不可见。
  - **Background size**：**Original** 保持图片的原始大小，**Fill view** 填满视图并在需要时裁剪图片，**Fit view** 将整个图片适配到视图中。
  - **Background alignment**：图片放置的位置，从 **Top left** 到 **Bottom right**。默认为 **Center**。
  - **Background repeat**：**Repeat (tile)** 在视图中重复图片，这对于平铺背景很有用。**No repeat** 只显示一次图片。
  - **Background attachment**：**Scroll** 在您滚动视图时移动图片。**Fixed** 使图片保持固定。

{% configuration views %}
background:
  required: false
  description: 自定义视图的背景，包含图片、透明度、大小、对齐、重复和附着方式的选项。 
  type: map
  keys:
    image:
      required: false
      description: 设置在视图背后使用的背景图片。
      type: string
    opacity:
      required: false
      description: 调整背景的不透明度，从完全不透明到透明。
      type: integer
      default: 100
    size: 
      required: false
      description: 选择背景如何适配空间。默认为图片原始大小，fill view（YAML 中为 `cover`）填满视图并在必要时裁剪，fit view（YAML 中为 `contain`）在保持宽高比的情况下将图片适配到视图中。
      type: string
      default: auto
    alignment: 
      required: false
      description: 精确定位背景。有效选项可以是左上到右下之间的任何位置，默认为居中。 
      type: string
      default: center
    repeat: 
      required: false
      description: 控制背景是否在视图中重复。当使用平铺背景时，重复很有用。
      type: string
      default: no-repeat
    attachment: 
      required: false
      description:  控制背景图片的位置是在视图内固定还是随滚动移动。
      type: string
      default: scroll
{% endconfiguration %}

#### 示例

```yaml
# Example background section in view yaml
background:
  image: /local/background.png
  opacity: 50 # any percentage between 0 and 100
  size: auto # auto, cover, contain
  alignment: center # top left, top center, top right, center left, center, center right, bottom left, bottom center, bottom right
  repeat: no-repeat # repeat, no-repeat
  attachment: scroll # scroll, fixed
```

### 背景主题变量

您可以使用[主题](/home-assistant/integrations/frontend/#themes)通过 CSS 变量 `lovelace-background` 来设置所有视图的背景样式。要将图片用作壁纸，请使用下面的示例。有关所有选项，请参阅 [CSS `background` 属性](https://developer.mozilla.org/en-US/docs/Web/CSS/background)。

#### 示例

```yaml
# Example configuration.yaml entry
frontend:
  themes:
    example:
      lovelace-background: center / cover no-repeat url("/local/background.png") fixed
```

## 子视图

“视图”可以被标记为“子视图（Subview）”。子视图不会显示在侧边栏顶部的导航栏中。例如，子视图可用于显示详细信息；您可以从一个只包含基本信息、外观简洁的页面链接到此子视图（通过使用[支持 `navigate` 动作的卡片](/home-assistant/dashboards/actions)）。可以想象一个包含几个温控器的视图，以及一个包含供暖/制冷设备状态信息的子视图。

在子视图上时，导航栏只显示子视图的名称和一个返回按钮（不显示图标）。
默认情况下，点击返回按钮将导航到上一个视图，但可以设置自定义返回路径（`back_path`）。

您可以通过使用[支持 `navigate` 动作的卡片](/home-assistant/dashboards/actions)，从仪表盘的其他部分访问子视图。

### 示例

简单子视图：

```yaml
- title: Map
  subview: true
```

带自定义返回路径的子视图：

```yaml
- title: Map
  subview: true
  back_path: /lovelace/home
```

{% configuration views %}
views:
  required: true
  description: 视图配置的列表。
  type: list
  keys:
    type:
      required: false
      description: 视图的类型。
      type: string
      default: masonry
    title:
      required: true
      description: 标题或名称。
      type: string
    badges:
      required: false
      description: 要显示为徽章的实体 ID 或 `badge` 对象的列表。请注意，当视图处于 panel 模式时，徽章不会显示。
      type: list
    cards:
      required: false
      description: 要在此视图中显示的卡片。
      type: list
    path:
      required: false
      description: 路径用于 URL 中。
      type: string
      default: view index
    icon:
      required: false
      description: 来自 Material Design Icons 的图标名称。您可以使用 [Material Design Icons](https://pictogrammers.com/library/mdi/) 中的任何图标。在图标名称前加上 `mdi:` 前缀，例如 `mdi:home`。仅适用于“视图”，不适用于“子视图”。
      type: string
    show_icon_and_title:
      required: false
      description: 同时显示图标和文本标题。仅适用于“视图”，不适用于“子视图”。
      type: boolean
      default: false      
    background:
      required: false
      description: 设置视图背后的背景样式。
      type: map
    theme:
      required: false
      description: 为视图和卡片设置主题。
      type: string
    visible:
      required: false
      description: "对所有用户隐藏/显示视图标签页，或提供一个单独的 `visible` 对象列表。"
      type: [boolean, list]
      default: true
    subview:
      required: false
      description: 将视图标记为“子视图”。
      type: boolean
      default: false
    back_path:
      required: false
      description: 仅适用于“子视图”。点击返回按钮时要导航到的路径。
      type: string
{% endconfiguration %}

### 示例

视图配置：

```yaml
- title: Living room
  badges:
    - device_tracker.demo_paulus
    - entity: light.ceiling_lights
      name: Ceiling Lights
      icon: mdi:bulb
    - entity: switch.decorative_lights
      image: /local/lights.png
```

子视图配置：

```yaml
- title: "Energieprijzen"
  path: "energieprijzen"
  subview: true
  back_path: "/ui-data/climate"

  cards:
    - type: entities
      entities:
        - sensor.today_avg_price
```
