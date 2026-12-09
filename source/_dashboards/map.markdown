---
type: card
title: "地图卡片"
sidebar_label: 地图
description: "地图卡片允许您在地图上显示实体"
related:
  - docs: /dashboards/dashboards/#map-dashboard
    title: 地图仪表盘
  - docs: /integrations/frontend/
    title: 主题
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /docs/configuration/basic/#editing-the-home-information
    title: 编辑您的家庭位置
  - docs: /getting-started/presence-detection/
    title: 在家检测入门教程
---

地图卡片可以在地图上显示您的家庭区域（home zone）、您的其他区域以及具有位置的实体。此卡片用于[地图仪表盘](/home-assistant/dashboards/dashboards/#map-dashboard)，它是默认仪表盘之一。

<p class='img'>
<img src='/home-assistant/images/dashboards/map-card.png' alt='地图仪表盘的截图。地图卡片显示“人员”标签页，其中有四个人，其中两人分组在家庭区域的一个气泡中，一人在商店区域，另一人独自一人。'>
地图仪表盘，地图卡片处于面板视图，“人员”标签页已打开。
</p>

在地图上，每个实体都显示为一个漂浮在其位置上方的标记。标记显示实体的图片，如果没有图片，则显示其姓名首字母。您也可以让它显示实体的图标、名称、状态或某个属性。会报告其位置精度的实体（例如手机）还会以其颜色显示相应大小的圆圈。当您缩小到足够远时，地图会变成一个地球仪。

在缩放按钮下方，还有两个按钮可帮助您在地图上找到方向：

- **切换分组** {% icon "mdi:google-circles-communities" %} 将彼此靠近的标记合并为一个气泡。气泡最多显示四个标记。对于更大的组，它会显示三个标记以及剩余标记的数量。同一区域中的人员共享该区域图标上方的一个气泡。选择一个气泡可放大，直到其标记分开。如果标记位于同一位置，气泡会打开并显示每个标记。再次选择该按钮可分别显示每个标记。当标记未分组时，按钮显示 {% icon "mdi:dots-hexagon" %}。仅当有多个标记时才显示该按钮。
- **重置焦点** {% icon "mdi:image-filter-center-focus" %} 会移动并缩放地图，以便您再次看到您的实体。**焦点**已关闭的实体会被排除在外，区域只有在**适应区域**开启时才会包含在内。如果**自动适应**已开启，地图也会重新开始跟随您的实体。

## 面板视图中的人员、设备和区域

当地图卡片处于[面板视图](/home-assistant/dashboards/panel/)（例如在[地图仪表盘](/home-assistant/dashboards/dashboards/#map-dashboard)上）时，如果卡片至少显示一个人、设备或区域，它还会在地图顶部显示**人员**、**设备**和**区域**标签页。只有当标签页有内容可列出时才会显示。在手机上，这些标签页位于屏幕底部的面板中。向上或向下拖动面板可显示更多或更少的列表内容。这些标签页显示以下内容：

- **人员**：您家中的人员及其所在位置。您排在第一位，显示为**我**。没有位置的人员也会列出，但会变暗。
- **设备**：地图上具有位置的设备。属于某个人的设备会显示为该人，而不是作为单独的设备。
- **区域**：您的区域，以及每个区域中的人数。您的家庭区域排在第一位。

只有在其标签页被选中时，人员和设备才会显示在地图上。区域和其他具有位置的实体始终显示。标记区域大小的圆圈仅在**区域**标签页上、针对所选区域或当**显示区域半径**开启时才会绘制。[被动区域](/home-assistant/integrations/zone/#adding-a-new-zone-or-editing-zones)不会显示在面板视图中。

选择列表中或地图上的某个项目以查看其详细信息。地图会移动到该项目，并且仅放大到足以将其与附近标记分开的程度。所选标记更大，并显示其位置精度的圆圈。详细信息会显示该项目过去 24 小时的**活动**：

- 对于人员或设备，活动会显示其变化，例如到达或离开某个区域。
- 对于区域，活动会显示到达或离开的人员。

活动显示最近的五条记录。要查看最多二十条，请选择**显示更多**。活动使用 [History](/home-assistant/integrations/history/) 集成。

要获取前往该项目的路线，请选择**路线** {% icon "mdi:directions" %}。在 iPhone 或 iPad 上，这会打开 Apple Maps。在 Android 上，您可以选择要打开的导航应用。在其他设备上，它会在 OpenStreetMap 上打开路线。仅当 Home Assistant 知道该项目的位置时才显示该按钮。

要打开该项目的 {% term "more info dialog" %}，请选择**更多信息**。要返回列表，请选择**返回** {% icon "mdi:arrow-left" %}。然后地图会返回到您选择该项目之前的位置。如果您改为选择地图，该项目将被取消选择，地图保持原位。

## 将地图卡片添加到仪表盘

1. 在屏幕右上角，选择**编辑仪表盘** {% icon "mdi:pencil" %}。
   - 如果这是您第一次编辑仪表盘，会出现**编辑仪表盘**对话框。
     - 通过编辑仪表盘，您将接管此仪表盘的控制权。
     - 这意味着当新的仪表盘元素可用时，它不再自动更新。
     - 一旦您接管了控制权，就无法再将此仪表盘设置为自动更新。但是，您可以创建一个新的默认仪表盘。
     - 要继续，请在对话框中选择**菜单** {% icon "mdi:dots-vertical" %}，然后选择**接管控制**。
2. [将地图卡片添加](/home-assistant/dashboards/cards/#adding-cards-to-your-dashboard)到您的仪表盘。
   - 如果卡片位于[分区视图](/home-assistant/dashboards/sections/)中，您可以在**布局**标签页上调整其大小。在其他视图类型中，不会显示**布局**标签页。有关更多信息，请参阅[调整卡片大小](/home-assistant/dashboards/cards/#resizing-a-card)。
3. 默认情况下，您会在地图上看到房子 {% icon "mdi:house" %} 图标。它代表您的[家庭区域](/home-assistant/integrations/zone/#about-the-home-zone)。
   - 要更改您家庭的位置，您需要[在家庭信息中编辑您家庭的位置](/home-assistant/docs/configuration/basic/#editing-the-home-information)。
4. 要了解如何在地图上显示其他区域，请按照[添加新区域](/home-assistant/integrations/zone/#adding-a-new-zone-or-editing-zones)中的步骤操作。
5. 要在地图上显示其他元素，请添加实体或地理位置来源：
   - 要添加实体，请在**实体**下选择**添加实体**。列表仅显示具有位置的实体，例如安装了 [Home Assistant Companion 应用](https://companion.home-assistant.io/)的手机。
   - 要添加地理位置来源，请在**地理位置来源**下选择**来源**。
   - 有关在家检测的更多信息，请参阅[在家检测入门教程](/home-assistant/getting-started/presence-detection/)。
6. 可选：要更改地图的外观，请展开**外观**。例如，选择**地图样式**或**主题模式**。
   - 要查看实体过去位置的轨迹，请在**显示小时数**下输入小时数。
   - 有关所有设置的说明，请参阅[卡片设置](#card-settings)。
7. 选择**保存**。

## 卡片设置

设置按它们在卡片编辑器中出现的顺序列出。有关某个设置的更多详细信息，请参阅 [YAML 配置](#yaml-configuration)部分中相应的 YAML 选项。

{% configuration_basic %}
Title:
  description: "卡片的标题（`title`）。"
Appearance:
  description: 展开此部分以更改地图的外观。
  keys:
    Aspect ratio:
      description: "地图高度与宽度的比例（`aspect_ratio`）。"
    Default zoom:
      description: "地图打开时的缩放级别（`default_zoom`）。"
    Theme mode:
      description: "**自动**、**浅色**或**深色**（`theme_mode`）。**自动**会跟随您的主题。"
    Map style:
      description: "地图的外观：**默认**、**多彩**、**自然**、**柔和**、**灰色**、**Toner** 或 **霓虹**（`map_style`）。大多数样式都有浅色和深色版本，**主题模式**决定显示哪个版本。**霓虹**只有深色版本，因此始终为深色。在无法显示详细地图的设备上（例如某些较旧的平板电脑），会显示更简单的地图，地图样式不起作用。要进一步调整样式（例如其颜色），请使用 YAML。有关更多信息，请参阅[自定义地图样式的选项](#options-for-a-custom-map-style)。"
    Hours to show:
      description: "显示实体过去位置在给定小时数内的路径（`hours_to_show`）。"
    Scale ruler:
      description: "显示带有地图当前比例尺的标尺（`scale_ruler`）。"
    Auto fit:
      description: "每次实体更改位置时移动并缩放地图，以便您始终能看到所有实体（`auto_fit`）。当您自己移动或缩放地图时，地图会停止跟随您的实体，直到您选择**重置焦点**。"
    Fit zones:
      description: "当地图移动和缩放以显示您的实体时，也将实体列表中的区域保持在视野内，除非它们的**焦点**已关闭（`fit_zones`）。"
    Show zone radius:
      description: "在[面板视图](#people-devices-and-zones-in-a-panel-view)中，始终绘制标记每个区域大小的圆圈，而不仅在**区域**标签页上（`show_zone_radius`）。"
    Cluster markers:
      description: "将彼此靠近的标记合并为一个气泡（`cluster`）。"
Show all:
  description: "自动将所有具有位置的实体添加到地图上（`show_all`）。如果开启此选项，请移除您添加的实体和地理位置来源，因为它们无法与**显示全部**结合使用。"
Entities:
  description: "要在地图上显示的实体（`entities`）。要添加实体，请选择**添加实体**。要更改实体的设置，请选择其旁边的**编辑** {% icon "mdi:pencil" %}。要移除它，请选择**删除** {% icon "mdi:close" %}。要更改顺序，请通过 {% icon "mdi:drag-horizontal-variant" %} 拖动它。"
  keys:
    Entity:
      description: "要显示的实体（`entity`）。"
    Name:
      description: "替换标记的默认标签（`name`）。"
    Color:
      description: "标记和过去位置路径的颜色（`color`）。选择一种主题颜色，或输入十六进制颜色代码（例如 `#93c47d`），然后选择**自定义颜色**。不适用于区域。"
    Label mode:
      description: "标记显示的内容：**名称**、**状态**、**属性**或**图标**（`label_mode`）。不适用于区域。"
    Attribute:
      description: "当**标签模式**设置为**属性**时要显示的属性（`attribute`）。不适用于区域。"
    Unit:
      description: "显示在属性值之后的单位（`unit`）。不适用于区域。"
    Focus:
      description: "当地图移动和缩放以显示您的实体时，将此实体保持在视野内（`focus`）。"
Geolocation sources:
  description: "您想要显示其实体的[地理位置](/home-assistant/integrations/geo_location/)来源（`geo_location_sources`）。要添加来源，请选择**来源**，然后选择该来源。"
Entity visibility conditions:
  description: "仅在满足所有条件时才显示实体（`conditions`）。有关更多信息，请参阅[条件选项](#conditions-options)。"
{% endconfiguration_basic %}

## YAML 配置

当您使用 YAML 模式或更喜欢在 UI 的代码编辑器中使用 YAML 时，可以使用以下 YAML 选项。

{% configuration %}
type:
  required: true
  description: "`map`"
  type: string
entities:
  required: false
  description: 实体 ID 列表或带有各自设置的实体。有关更多信息，请参阅[实体选项](#options-for-entities)。此项、`show_all` 或 `geo_location_sources` 配置选项中必须提供其中之一。
  type: list
geo_location_sources:
  required: false
  description: 地理位置来源列表或带有各自设置的来源。有关更多信息，请参阅[地理位置来源选项](#options-for-geolocation-sources)。显示这些来源的所有当前实体。有关有效来源，请参阅[提供地理位置实体的集成](/home-assistant/integrations/geo_location/#integrations-that-provide-geolocation-entities)。要显示所有可用来源，请在列表中添加 `all`。此项、`show_all` 或 `entities` 配置选项中必须提供其中之一。
  type: list
show_all:
  required: false
  description: 自动将所有具有位置的实体添加到地图上。[地图仪表盘](/home-assistant/dashboards/dashboards/#map-dashboard)使用此设置。不能与 `entities` 或 `geo_location_sources` 结合使用。如果将其中之一与 `show_all` 一起使用，卡片会显示错误。
  type: boolean
  default: false
auto_fit:
  required: false
  description: "每次实体更改位置时移动并缩放地图，以便您始终能看到它们。`focus: false` 的实体会被排除在外。当您自己移动或缩放地图时，地图会停止跟随您的实体，直到您选择**重置焦点**。"
  type: boolean
  default: false
fit_zones:
  required: false
  description: "当地图移动和缩放以显示您的实体时，也将 `entities` 列表中的区域保持在视野内，除非它们设置了 `focus: false`。"
  type: boolean
  default: false
show_zone_radius:
  required: false
  description: "在[面板视图](#people-devices-and-zones-in-a-panel-view)中，标记区域大小的圆圈仅在**区域**标签页上以及针对所选区域绘制。设置为 `true` 时，每个区域的圆圈始终绘制。在其他视图中，圆圈始终绘制，此选项不起作用。"
  type: boolean
  default: false
title:
  required: false
  description: 卡片标题。
  type: string
aspect_ratio:
  required: false
  description: '设置地图高度与宽度的比例。使用宽度的百分比（`23%`）或带有冒号或“x”的比例（`16:9` 或 `16x9`）。如果省略比例的第二个数字，则为 `1`（`1.78` 等于 `1.78:1`）。'
  type: string
default_zoom:
  required: false
  description: 地图打开时的缩放级别。使用较小的数字缩小，使用较大的数字放大。当地图移动和缩放以显示您的实体时，它不会放大超过此级别。
  type: integer
  default: 14
scale_ruler:
  required: false
  description: 显示指示地图当前比例尺的标尺。
  type: boolean
  default: false
theme_mode:
  required: false
  description: '以浅色模式（`light`）、深色模式（`dark`）或跟随您的主题（`auto`）显示地图。主题模式还决定显示 `map_style` 的浅色版本还是深色版本。'
  type: string
  default: 'auto'
map_style:
  required: false
  description: '地图的样式：`default`、`colorful`、`natural`、`muted`、`gray`、`toner` 或 `neon`。`neon` 样式只有深色版本，因此无论 `theme_mode` 如何，它始终为深色。要调整样式，请使用地图而不是样式名称。有关更多信息，请参阅[自定义地图样式的选项](#options-for-a-custom-map-style)。在无法显示详细地图的设备上（例如某些较旧的平板电脑），会显示更简单的地图，`map_style` 不起作用。'
  type: [string, map]
  default: default
hours_to_show:
  required: false
  description: 显示实体过去位置在给定小时数内的路径。指向路径上的某个点可查看名称和时间。这些路径使用 [History](/home-assistant/integrations/history/) 集成。
  type: integer
  default: 0
cluster:
  required: false
  description: '设置为 `false` 时，彼此靠近的标记不会合并为一个气泡。当您想一次看到所有标记时，这很有用。标记数量很多时，地图的响应可能会变慢。'
  type: boolean
  default: true
conditions:
  required: false
  description: 用于检查实体可见性的条件列表。有关更多信息，请参阅[条件选项](#conditions-options)。
  type: list
{% endconfiguration %}

{% note %}
只有具有位置（带有 `latitude` 和 `longitude` 属性）的实体才会显示在地图上。人员是例外：没有位置的人员会显示在他们所在的区域中，例如在家。
{% endnote %}

## 条件选项
使用 `conditions` 时，每个实体（entity）只有在满足所有条件时才会显示。有关可用条件，请参阅[条件卡片的条件选项](/home-assistant/dashboards/conditional/#conditions-options)。在使用 `entity` 的条件中，实体 ID 会自动填入地图上的每个实体。

### 示例

以下示例显示所有具有位置的实体，但状态为 `home` 的实体除外。

```yaml
type: map
auto_fit: true
show_all: true
conditions:
  - condition: state
    state_not: home
```

## 自定义地图样式的选项

如果将 `map_style` 定义为映射（map）而不是样式名称，则可以从某个样式开始并进行调整。此处仅记录列出的选项。选项名称可以用 `snake_case` 或 `camelCase` 书写，因此从 [VersaTiles 样式编辑器](https://tiles.versatiles.org) 复制的设置可以直接使用。

{% configuration %}
base:
  required: false
  description: "起始样式：`default`、`colorful`、`natural`、`muted`、`gray`、`toner` 或 `neon`。"
  type: string
  default: default
colors:
  required: false
  description: "地图各部分的颜色，例如 `water`、`land`、`natureWood`、`building` 或 `roadStreet`。所有名称请参阅[地图颜色名称](#map-color-names)。你设置的颜色仅替换这些部分，样式的其余部分保持不变。如果未设置 `colors_dark`，这些颜色将同时用于地图的浅色和深色版本。"
  type: map
colors_dark:
  required: false
  description: "地图深色版本的颜色。如果设置了此项，深色版本将使用 `colors_dark` 而不是 `colors`。两者不会合并，因此你想在深色地图上更改的每种颜色都必须添加到 `colors_dark` 中。"
  type: map
recolor:
  required: false
  description: "对样式所有颜色的调整，例如 `saturate`（从 `-1` 表示灰度到 `1` 表示两倍饱和度）、`rotate_hue`（以度为单位）、`brightness`、`contrast`、`gamma` 或 `invert_brightness`。要将一种颜色混入整个样式，请使用 `tint` 或 `blend`，每个都需要 `color` 和 `amount`。"
  type: map
{% endconfiguration %}

以下示例从 **Muted** 样式开始，更改水的颜色，并在地图的深色版本中使用更深的水色。

```yaml
type: map
show_all: true
map_style:
  base: muted
  colors:
    water: "#9ec9e2"
  colors_dark:
    water: "#1f3a5f"
```

### 地图颜色名称

你可以在 `colors` 和 `colors_dark` 下使用以下名称：

- 陆地和水：`background`、`land`、`water`、`glacier`
- 自然：`natureWood`、`natureGrass`、`naturePark`、`natureLeisure`、`natureAgriculture`、`natureWetland`、`natureSand`、`natureRock`
- 区域和场所：`areaResidential`、`areaCommercial`、`areaIndustrial`、`areaWaste`、`areaBurial`、`siteParking`、`siteSports`、`siteConstruction`、`siteEducation`、`siteHospital`、`siteDanger`、`sitePrison`
- 建筑物：`building`、`buildingBg`
- 道路：`roadStreet`、`roadStreetBg`、`roadTrunk`、`roadTrunkBg`、`roadMotorway`、`roadMotorwayBg`
- 交通和路径：`transitRail`、`transitSubway`、`transitCycle`、`transitFoot`
- 边界：`boundary`、`boundaryDisputed`
- 标签：`label`、`labelHalo`、`labelWater`、`labelSymbol`、`labelPoi`、`labelShield`、`labelHousenumber`

建筑工地、教育、医院、危险和监狱场所的默认颜色部分透明，因此底下的地图仍然可见。要保持这种效果，请使用带透明度的颜色，例如 `#FF66661A`。

以 `Bg` 结尾的名称设置该部分的轮廓颜色，例如道路的边缘。

### 主题中的地图颜色

[主题](/home-assistant/integrations/frontend/#defining-themes)也可以更改地图的颜色。在主题中设置以下一个或多个变量：

- 陆地和水：`ha-color-map-land`、`ha-color-map-water`、`ha-color-map-green`、`ha-color-map-area`
- 建筑物：`ha-color-map-building`、`ha-color-map-building-outline`
- 道路和交通：`ha-color-map-road`、`ha-color-map-road-major`、`ha-color-map-road-outline`、`ha-color-map-transit`
- 边界和标签：`ha-color-map-boundary`、`ha-color-map-label`、`ha-color-map-label-halo`、`ha-color-map-label-secondary`

主题颜色应用在地图样式之上，而卡片的 `colors` 应用在主题颜色之上。只有当卡片的**主题模式**与主题的浅色或深色模式匹配时，才会使用主题颜色。

## 实体选项

要更改单个实体的设置，请将其写为 `- entity: ENTITY_ID` 并在其下方列出设置，而不是只写实体 ID。

{% configuration %}
entity:
  required: true
  description: 实体 ID。
  type: string
name:
  required: false
  description: 替换标记的默认标签。
  type: string
color:
  required: false
  description: "标记以及历史位置路径的颜色。使用主题颜色：`primary`、`accent`、`red`、`pink`、`purple`、`deep-purple`、`indigo`、`blue`、`light-blue`、`cyan`、`teal`、`green`、`light-green`、`lime`、`yellow`、`amber`、`orange`、`deep-orange`、`brown`、`light-grey`、`grey`、`dark-grey`、`blue-grey`、`black` 或 `white`。主题颜色跟随你的主题。你也可以使用十六进制颜色代码，例如 `#93c47d`。如果未设置，将为每个实体选择一种颜色。对于[地理位置区域（zone）](/home-assistant/integrations/zone/)，该颜色用于区域及其标记，但被动区域除外。卡片编辑器不为地理位置区域提供此选项，并且在编辑器中编辑该区域时会移除其 `color`。"
  type: string
label_mode:
  required: false
  default: name
  description: 设置为 `icon` 时，标记显示实体的图标而不是文本。设置为 `state` 或 `attribute` 时，标记显示实体的状态或属性而不是实体名称。此选项不适用于[地理位置区域（zone）](/home-assistant/integrations/zone/)实体，因为它们显示图标而不是标签。
  type: string
attribute:
  required: false
  description: 当 `label_mode` 设置为 `attribute` 时要显示的属性。
  type: string
unit:
  required: false
  description: 当 `label_mode` 设置为 `attribute` 时，显示在属性值之后的单位。
  type: string
focus:
  required: false
  default: true
  description: 设置为 `false` 时，当地图移动和缩放以显示你的实体时，此实体不会保持在视野内。
  type: boolean
{% endconfiguration %}

## 地理位置来源选项

要更改单个地理位置来源的设置，请将其写为 `- source: SOURCE_NAME` 并在其下方列出设置，而不是只写来源名称。

{% configuration %}
source:
  required: true
  description: 地理位置来源的名称，或 `all`。
  type: string
label_mode:
  required: false
  default: name
  description: 设置为 `icon` 时，标记显示实体的图标而不是文本。设置为 `state` 或 `attribute` 时，标记显示实体的状态或属性而不是实体名称。
  type: string
attribute:
  required: false
  description: 当 `label_mode` 设置为 `attribute` 时要显示的属性。
  type: string
unit:
  required: false
  description: 当 `label_mode` 设置为 `attribute` 时，显示在属性值之后的单位。
  type: string
focus:
  required: false
  default: true
  description: 设置为 `false` 时，当地图移动和缩放以显示你的实体时，此来源的实体不会保持在视野内。
  type: boolean
{% endconfiguration %}

## 示例

以下示例显示一个人的手机和家庭地理位置区域。地图会跟随手机的移动。

```yaml
type: map
aspect_ratio: 16:9
default_zoom: 8
auto_fit: true
entities:
  - device_tracker.demo_paulus
  - zone.home
```

以下示例显示两个地理位置来源的实体和家庭地理位置区域。地图不会移动以保持 `gdacs` 来源的实体在视野内。

```yaml
type: map
geo_location_sources:
  - nsw_rural_fire_service_feed
  - source: gdacs
    focus: false
entities:
  - zone.home
```

以下示例中的 `sensor.gas_station_gas_price` 实体是一个占位符。请将其替换为一个具有数值型 `latitude` 和 `longitude` 属性的现有实体。

```yaml
type: map
entities:
  - device_tracker.demo_paulus
  - entity: sensor.gas_station_gas_price
    label_mode: state
    focus: false
hours_to_show: 48
```
