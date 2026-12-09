---
title: "图标"
description: "Home Assistant 前端中的 Material Design Icons"
related:
  - docs: /dashboards/cards/
    title: 仪表盘卡片
  - docs: /docs/configuration/customizing-entities/
    title: 自定义实体
  - docs: https://pictogrammers.com/library/mdi/
    title: Material Design Icons
---

<p class='img'>
  <img src='/home-assistant/images/frontend/mdi.png' alt='Material Design Icons' />
</p>

Home Assistant 在前端中使用社区驱动的 [Material Design Icons](https://pictogrammers.com/library/mdi/)（MDI）项目来提供图标。该图标库是 Google 提供的基础图标库的超集，包含数千个由社区制作的图标，涵盖非常具体的应用、行业和使用场景。

## 默认图标

Home Assistant 中的每个实体（entity）都有一个分配给它的默认图标。图标数量太多，无法在此一一列出，但您可以在仪表盘中看到它们。您可以[自定义任何实体](/home-assistant/docs/configuration/customizing-entities/)来更改显示给您的图标。

## 查找图标

### 图标选择器

查找图标最常用的方法是使用 Home Assistant 内置的图标选择器。在自定义实体时选择**图标**字段并开始输入，列表将筛选出符合您搜索条件的图标。当该字段为空时，您也可以浏览所有可用的图标。

<p class='img'>
  <img src='/home-assistant/images/screenshots/icon-picker.png' alt='Home Assistant 中的图标选择器' />
</p>

{% tip %}
图标选择器会根据图标名称以及 MDI 项目为图标设置的别名进行筛选。例如，输入 "user" 会显示大多数名称为 "account" 的图标。
{% endtip %}

有关自定义实体（包括其图标）的更详细步骤，请参阅[自定义实体](/home-assistant/docs/configuration/customizing-entities/)。

### Material Design Icons Picker 浏览器扩展

在 Home Assistant 之外浏览和查找图标的最简单方法是使用官方的 [Material Design Icons Picker](https://github.com/Pictogrammers/MaterialDesignIcons-Picker) 浏览器扩展。该扩展适用于 Chrome、Firefox 和 Edge，由 MDI 团队维护。

<p class='img'>
  <img src='/home-assistant/images/screenshots/mdi-picker.png' alt='Material Design Icons Picker' />
</p>

{% note %}
MDI Picker 浏览器扩展中出现的图标并非全部（尚且！）在 Home Assistant 中可用。虽然浏览器扩展会随着 MDI 发布新软件包而更新，但 Home Assistant 可能会滞后，直到其下一个版本发布。
{% endnote %}

### Pictogrammers 网站上的 Material Design Icons

浏览可用图标的最后一种方法是在 Pictogrammers 网站上查看图标库：[https://pictogrammers.com/library/mdi/](https://pictogrammers.com/library/mdi/)。选择您想使用的图标，然后选择 "Home Assistant" 即可查看其用法示例。

{% note %}
Pictogrammers 网站始终显示 material design icons 库的最新版本。但是，您可能会发现一些（尚且！）在 Home Assistant 中还不可用的图标。请留意 Home Assistant 的发布说明，以获取 Material Design Icons 库升级的相关公告。
{% endnote %}

## 建议或贡献新图标

material design icons 库与 Home Assistant 一样是开源的，始终欢迎建议和贡献来扩充图标库。

{% note %}
在建议或创建新图标之前，非常重要的一点是您要[搜索当前图标库](https://pictogrammers.com/library/mdi/)，并在他们的 GitHub 上[搜索所有 issue](https://github.com/Templarian/MaterialDesign/issues?q=is%3Aissue)（包括已打开和已关闭的）。请尝试使用可能表示相同含义的不同词语进行搜索，例如："user"、"person" 或 "account"。
{% endnote %}

### 建议新图标

如果您有一个图标创意，但它目前不在图标库中，而您又不想自己创建，可以[提交新的图标建议](https://github.com/Templarian/MaterialDesign/issues/new?assignees=&labels=Icon+Request&template=1_icon_request.yml)。

### 贡献新图标

如果您想向图标库贡献新图标，请先熟悉 Material Design 系统中的[系统图标指南](https://material.io/design/iconography/system-icons.html#design-principles)。然后创建您的图标，并[提交给 Pictogrammers 团队审核](https://github.com/Templarian/MaterialDesign/issues/new?assignees=&labels=Icon+Request%2CContribution&template=2_contribution.yml)。

#### 创建新图标的技巧

- 认真遵循 [Material Design 指南](https://material.io/design/iconography/system-icons.html#design-principles)。
- 请记住，图标应体现语境含义，而非字面含义。
- 在细节方面，少即是多。
- 如果您不确定，可以在他们的 GitHub 上提交一个 issue。他们非常乐意帮助您！
- 并非所有图标都会被收入图标库，这没关系！

### 建议图标别名

有时某个图标确实存在，但您用搜索的词语找不到它。如果您遇到过这种情况，请[向 Pictogrammers 团队提交 issue 建议新的别名](https://github.com/Templarian/MaterialDesign/issues/new?assignees=&labels=Alias&template=4_alias.yml)，以便将其添加到现有图标中。
