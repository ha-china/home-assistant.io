---
type: view
title: 分区视图
sidebar_label: 分区视图（默认）
description: "让您可以在网格上以分区的方式组织卡片。"
description: "面板视图在整个屏幕宽度上显示单个卡片。"
related:
  - docs: /dashboards/masonry/
    title: 瀑布流视图
  - docs: /dashboards/sidebar/
    title: 侧边栏视图
  - docs: /dashboards/panel/
    title: 面板视图
  - docs: /blog/2024/03/04/dashboard-chapter-1/
    title: 仪表盘第一章博客文章
  - docs: /dashboards/cards/#adding-cards-to-your-dashboard
    title: 向视图添加卡片
  - docs: /dashboards/views/#adding-a-view-to-a-dashboard
    title: 添加新视图
---

分区视图（sections view）让您可以在网格上以分区的方式组织卡片。
您无需使用水平或垂直堆叠卡片即可对卡片进行分组。

<p class='img'>
    <img src="/home-assistant/images/dashboards/section_view.png" alt="A fully populated dashboard in Sections view layout"/>
    分区视图布局下内容完整的仪表盘
</p>

## 创建分区视图

1. 如果您有多个仪表盘，请在左侧边栏中选择要添加分区视图的仪表盘。
2. 按照[添加新视图](/home-assistant/dashboards/views/#adding-a-view-to-a-dashboard)中的步骤操作。
   - 在**视图类型**下，选择**分区**。
3. 在**并排最大分区数**下，选择可以并排放置的分区数量。
   - 较小的屏幕能并排容纳的分区更少，手机上则会将它们上下堆叠。
4. 在**紧凑分区布局**下，选择是否允许卡片自动排列以填补卡片之间的空隙。
   - 这会消除一些空隙，但也意味着您对卡片顺序的控制会减少。
   - 请注意，如果您将某些分区加宽了，此选项仅适用于水平方向的空隙。
5. 完成后，选择**保存**。
   - 此时您将看到一个全新的空视图。
   - 如果您选择了背景图片，页面将填充该图片。
6. 创建分区视图后，您可以开始对其进行整理：
   - [添加分区和卡片](#adding-sections-and-cards-to-a-sections-view)。
   - [重新排列](#rearranging-sections-and-cards)以及[按条件显示或隐藏分区](#show-or-hide-section-conditionally)。
   - [添加带有标题和徽章的仪表盘页眉](#editing-the-header)。

## 编辑页眉

<p class='img'>
  <img src="/home-assistant/images/dashboards/sections_view_header_edit.png" alt="Editing the header"/>
  编辑页眉
</p>

1. 要添加标题，请选择**添加标题**按钮。标题支持 [Markdown](https://commonmark.org/help/) 和[模板](/home-assistant/docs/templating/)。
2. 要添加徽章，请选择**添加徽章**按钮。按照[添加徽章的步骤](/home-assistant/dashboards/badges)了解各种可用的选项。
3. 要更改标题和徽章的布局，请选择编辑 {% icon "mdi:edit" %} 按钮以访问页眉设置。

![Edit view heading section button](/home-assistant/images/dashboards/sections_view_header_editor.png)

## 向分区视图添加分区和卡片

该视图自带一个分区，您可以直接向其中添加卡片。

1. 要添加卡片，请选择**添加卡片**按钮。
   - 按照[添加卡片的步骤](/home-assistant/dashboards/cards/#adding-cards-to-your-dashboard)操作。

   ![Add Section button](/home-assistant/images/dashboards/sections_view_add-card-or-section.png)

2. 要添加新分区，请选择**创建分区**，然后选择分区类型：
   - **手动分区**：一个空分区，由您逐个添加卡片来填充。
   - **自动分区**：自动选择卡片的分区。详情请参阅[添加自动分区](#adding-an-automatic-section)。
   - **粘贴分区**：您复制的分区（如果您[复制了某个分区](#copying-cutting-and-pasting-a-section)）。
3. 如果您选择了**手动分区**，系统会自动在分区顶部添加一个[标题卡片](/home-assistant/dashboards/heading)。
   - 要编辑它，请选择该卡片。
   - 如果您不希望在分区顶部显示标题，可以删除此卡片。
   - 之后可以像添加其他卡片一样重新添加标题。
4. 如果您希望此分区仅对特定用户或在特定条件下可见，可以定义这些条件：
   - 在**可见性**选项卡上，选择**添加条件**。
   - 选择条件类型，并输入参数。
   - 如果您定义了多个条件，则只有当所有条件都满足时才会显示该分区。
   - 如果您没有定义任何条件，则该分区始终对所有用户显示。

## 添加自动分区

自动分区会自行选择卡片，并在您添加或移除设备和实体（entity）时自动保持更新。例如，在一楼添加一盏灯，它会自动显示在您的一楼灯光分区中。

1. 要编辑您的仪表盘，请在右上角选择编辑 {% icon "mdi:edit" %} 按钮。
2. 选择**创建分区** > **自动分区**。
   - 结果：自动分区列表将打开，每个分区都带有实时预览。
3. 选择您想要的分区，并设置其选项：
   - **常用控件**：您最常用的实体，就像**概览**仪表盘上那样。
   - **设备**：某个设备的实体，以磁贴或单个实体卡片的形式按类别分组。标题显示设备名称、其所在区域和电池电量。
   - **实体**：您所选类型的所有实体，例如所有灯光或所有电池，范围限于您选择的区域、楼层、设备或标签。您可以排除不需要的实体。
   - **社区分区**：您从[市场（Marketplace）](/home-assistant/integrations/marketplace/)安装的分区。
4. 选择**保存**。

## 将自动分区转换为手动分区

要逐个编辑、重新排序或移除自动分区中的卡片，请将其转换为手动分区。该分区会保留其卡片，但不再自动更新。

1. 在仪表盘的右上角，选择编辑 {% icon "mdi:edit" %} 按钮。
2. 在分区的右上角，选择**菜单** {% icon "mdi:dots-vertical" %} > **转换为手动分区**。
3. 选择**转换**。

## 添加分区背景

您可以为单个分区添加彩色背景。这是在视觉上对相关卡片进行分组或突出显示仪表盘上重要分区的好方法。

背景应用于分区本身，而不是其中的卡片。卡片保留自己的背景。

1. 要编辑您的仪表盘，请在右上角选择编辑 {% icon "mdi:edit" %} 按钮。
2. 在要自定义的分区上选择编辑 {% icon "mdi:edit" %} 按钮。
3. 启用**背景**开关。
4. 要更改背景颜色和不透明度，请展开**背景选项**。
   - 选择**默认**以使用主题中的背景颜色。
   - 或者，从预定义列表中选择一种颜色，或输入自定义的十六进制颜色代码。
   - 使用**不透明度**滑块调整背景的透明度。

如果同一行中有并排的分区，没有背景的分区会自动与有背景的分区对齐，使该行看起来整齐。

{% note %}
如果分区中的卡片看起来带有背景颜色，您的主题很可能使用了透明的卡片背景。请在主题中设置卡片背景颜色，以使卡片在视觉上保持区分。

您可以在[自定义主题](/home-assistant/integrations/frontend/#defining-themes)中使用 `ha-section-background-color` 和 `ha-section-border-radius` 变量来自定义默认背景颜色和分区圆角。
{% endnote %}

## 更改分区宽度

要加宽分区，请在该分区上选择编辑 {% icon "mdi:edit" %} 按钮，然后在**外观**选项卡上选择**宽度**。卡片保持其大小，因此更宽的分区在每行可以容纳更多卡片。启用了**全宽卡片**的卡片会拉伸至分区的新宽度。

## 删除分区

1. 要删除分区，请转到仪表盘，并在右上角选择编辑 {% icon "mdi:edit" %} 按钮。
2. 打开包含要删除分区的视图。
3. 选择删除 {% icon "mdi:trash" %} 按钮。

## 复制、剪切和粘贴分区

您可以将分区复制或移动到同一视图中的其他位置、另一个视图或另一个仪表盘。

1. 要编辑您的仪表盘，请在右上角选择编辑 {% icon "mdi:edit" %} 按钮。
2. 在分区的右上角，选择**菜单** {% icon "mdi:dots-vertical" %}，然后选择**复制**，或选择**剪切**以移动它。
3. 转到您想要放置该分区的视图。如果它在另一个仪表盘上，请先选择该仪表盘的编辑 {% icon "mdi:edit" %} 按钮再继续。
4. 在您想要在其后添加新分区的分区上，选择**菜单** {% icon "mdi:dots-vertical" %} > **粘贴**。
   - 结果：该分区将被添加到那个分区之后。
5. 选择**完成**。

创建分区时，您也可以选择您复制的分区。详情请参阅[向分区视图添加分区和卡片](#adding-sections-and-cards-to-a-sections-view)。

## 重新排列分区和卡片

在分区视图中，您可以通过将分区和卡片拖动到新位置来重新排列它们。此功能在其他视图中尚不可用。

1. 要编辑您的仪表盘，请在右上角选择编辑 {% icon "mdi:edit" %} 按钮。
2. 要重新排列分区，请按住移动 {% icon "mdi:cursor-move" %} 按钮并移动卡片。

    <p class='img'>
      <img src="/home-assistant/images/dashboards/section_view_rearrange_sections.gif" alt="Rearranging sections by dragging"/>
      通过拖动重新排列分区
    </p>

3. 要重新排列卡片，请点按并按住卡片，然后将其移动到您想要的位置。

    <p class='img'>
      <img src="/home-assistant/images/dashboards/section_view_rearrange_cards.gif" alt="Rearranging cards by dragging"/>
      通过拖动重新排列卡片
    </p>

## 设置分区主题

您可以为视图中的单个分区应用不同的主题。这使您可以在视觉上区分仪表盘的不同区域，例如为警报使用暖色调，为一般信息使用冷色调。

### 前提条件

在设置分区主题之前，您必须[在 YAML 配置中创建自定义主题](/home-assistant/integrations/frontend/#defining-themes)。

### 通过 UI 设置分区主题

1. 在编辑模式下打开您的仪表盘：在屏幕右上角，选择编辑 {% icon "mdi:edit" %} 按钮。
2. 在要设置主题的分区上，选择编辑 {% icon "mdi:edit" %} 按钮。
3. 选择**编辑分区**。
4. 转到**设置**选项卡。
5. 使用**主题**下拉菜单为此分区选择一个主题。
6. 选择**保存**。

### 通过 YAML 设置分区主题

将 `theme` 属性添加到分区配置中：

```yaml
views:
  - title: Dashboard
    # View theme
    theme: default-theme  
    type: sections
    sections:
      - type: grid
        # Section overrides view theme
        theme: custom-theme  
        cards:
          - type: weather-forecast
            entity: weather.home
      - type: grid
        # No theme specified - inherits view theme
        cards:
          - type: sensor
            entity: sensor.temperature
```

### YAML 示例

```yaml
views:
  - title: Home Status
    theme: main_view
    type: sections
    sections:
      # System alerts section with orange theme
      - type: grid
        title: System Alerts
        theme: alert_section
        cards:
          - type: tile
            entity: update.home_assistant_core_update
          - type: tile
            entity: sensor.processor_use
          - type: tile
            entity: sensor.memory_use_percent
      
      # General info section inherits blue theme
      - type: grid
        title: Status & Info
        cards:
          - type: tile
            entity: sun.sun
          - type: tile
            entity: weather.home
```

<p class='img'>
    <img src="/home-assistant/images/dashboards/section-theme-light.png" alt="Dashboard with themed sections in light mode"/>
    浅色模式下带有分区主题的仪表盘
</p>

<p class='img'>
    <img src="/home-assistant/images/dashboards/section-theme-dark.png" alt="Dashboard with themed sections in dark mode"/>
    深色模式下带有分区主题的仪表盘
</p>

## 按条件显示或隐藏分区

您可以选择根据不同的条件显示或隐藏某些分区。[可用的条件](/home-assistant/dashboards/conditional/#conditions-options)与条件卡片所使用的相同。

要编辑分区可见性条件，请选择编辑 {% icon "mdi:edit" %} 按钮，然后选择**可见性**选项卡。添加、重新排序和检查条件的方式与卡片相同。具体步骤请参阅[按条件显示或隐藏卡片或徽章](/home-assistant/dashboards/cards/#showing-or-hiding-a-card-or-badge-conditionally)。

## 编辑页脚

页脚允许您选择一个卡片显示在视图底部。当您滚动时，此卡片会保持在其他卡片之上，只有当您滚动到视图底部时才会移开。

1. 要添加页脚，请选择**添加页脚**按钮。
2. 选择要用作页脚的卡片类型。
3. 要更改页脚的最大宽度，请选择编辑 {% icon "mdi:edit" %} 按钮以访问页脚设置。

## 查看演示

请查看三月份关于仪表盘直播中的演示。

<lite-youtube videoid="XyBy0ckkiDU" videoStartAt="2047" videotitle="A Home-Approved Dashboard - Chapter 1: What about Grace?" posterquality="maxresdefault"></lite-youtube>

## 关于分区视图布局

要了解有关分区视图的设计决策和网格布局的所有信息，请参阅[仪表盘第一章博客文章](/home-assistant/blog/2024/03/04/dashboard-chapter-1/)。

## YAML 配置

{% configuration %}
type:
  required: false
  description: "`sections`"
  type: string
max_columns:
  required: false
  description: "并排放置的最大分区数量。较小的屏幕能并排容纳的分区更少。"
  type: integer
  default: 4
{% endconfiguration %}

## 页眉 YAML 配置

{% configuration %}
layout:
  required: false
  description: 不同元素的布局。可以是 `start`、`center` 或 `responsive`。在移动设备上 `responsive` 与 `start` 相同。它在桌面上将徽章和标题并排放置。
  type: string
  default: center
badges_position:
  required: false
  description: 徽章位置。可以是 `bottom` 或 `top`。
  type: string
  default: bottom
card:
  required: true
  description: 用作标题的卡片。如果您使用可视化编辑器配置视图，则使用 [Markdown 卡片](/home-assistant/dashboards/markdown)的配置。
  type: map
{% endconfiguration %}

## 分区 YAML 配置

{% configuration %}
column_span:
  required: false
  description: "分区的宽度，以分区数量表示。例如，`2` 会使该分区的宽度是单个分区的两倍。它受视图的 `max_columns` 设置和屏幕大小的限制。"
  type: integer
  default: 1
background:
  required: false
  description: "在分区后面添加彩色背景。使用 `true` 表示默认颜色和不透明度，或提供一个包含 `color` 和 `opacity` 选项的映射。"
  type: [boolean, map]
  default: false
  keys:
    color:
      required: false
      description: "背景颜色。接受预定义的颜色名称或十六进制颜色代码。"
      type: string
    opacity:
      required: false
      description: "背景的不透明度，从完全透明到完全不透明。"
      type: integer
      default: 50
theme:
  required: false
  description: 应用于此分区的主题。仅对此分区覆盖视图主题。请参阅[主题](/home-assistant/integrations/frontend/#defining-themes)。
  type: string
{% endconfiguration %}

### 示例

```yaml
# Section with default background
background: true
```

```yaml
# Section with custom background color and opacity
background:
  color: "red"
  opacity: 80
```

## 页脚 YAML 配置

{% configuration %}
max_width:
  required: false
  description: 页脚的最大宽度。
  type: integer
  default: 600
{% endconfiguration %}
