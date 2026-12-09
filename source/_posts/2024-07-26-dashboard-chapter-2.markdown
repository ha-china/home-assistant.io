---
layout: post
title: "仪表盘第二章：让我们一起重新设计卡片吧！"
description: "我们每个月都在持续发布新仪表盘设计的更新，希望我们的贡献者社区能够参与其中！"
date: 2024-07-26 00:00:00
date_formatted: "July 26, 2024"
updated: 2026-11-24 00:00:00
updated_formatted: "November 24, 2026"
author: Madelena Mak
comments: true
categories: Dashboard
og_image: /images/blog/2024-07-dashboard-chapter-2/dashboard-banner.png
---
<p class='img'>
    <lite-youtube videoid="9zmXLxQPr1o" videotitle="A Home-Approved Dashboard - Chapter 2: Let's redesign the cards together!"></lite-youtube>
</p>

{% note title="Update" %}
从 Home Assistant 2026.11 开始，HACS 已作为[市场](/home-assistant/integrations/marketplace/)内置于 Home Assistant 中。本文描述的是撰写时的 HACS 情况。
{% endnote %}

自我们宣布 [Project Grace](/home-assistant/blog/2024/03/04/dashboard-chapter-1/#what-is-project-grace) 以来，我们每个月都在持续发布新仪表盘设计的更新，而我们的新网格系统终于日趋成熟，我们希望社区贡献者能够参与进来！

如果你是一名 UX/UI 设计师或自定义卡片开发者，并希望为 Home Assistant 项目做出贡献，[请注册加入我们的仪表盘工作组](/home-assistant/join-dashboard-group)，并进一步了解你可以做些什么来提升自定义卡片的兼容性。

<!--more-->

## 自上一章以来有哪些新变化？

感谢大家的反馈，我们在网格系统和分区布局的基础上继续构建了以下功能：

- [分区的最大列数选项](/home-assistant/blog/2024/04/03/release-20244/#define-the-columns-in-the-section-view)（2024.4）
- [卡片功能的拖放操作](/home-assistant/blog/2024/05/01/release-20245/#reorder-features-of-the-tile-card)（2024.5）
- [分区和卡片的可见性选项](/home-assistant/blog/2024/06/05/release-20246/#dashboards)（2024.6）
- [仪表盘背景](/home-assistant/blog/2024/06/05/release-20246/#setting-a-dashboard-background)（2024.6）
- [分区视图中可调整大小的卡片](/home-assistant/blog/2024/07/03/release-20247/#resize-the-cards-on-your-dashboard)（2024.7）

详情请查看相应的博客文章。

### 全新徽章！

在即将发布的 2024.8 中，我们将推出重新设计的[徽章](/home-assistant/dashboards/badges/)。

最初的徽章早在 2015 年 8 月的[版本 0.7](/home-assistant/blog/2015/08/31/version-7-revamped-ui-and-improved-distribution/) 中就已创建，其设计自那时起几乎没有变化。徽章设计用于放置在仪表盘视图的顶部，让你一眼就能概览最重要的信息。

根据我们对用户所创建仪表盘的案例研究，我们发现这些徽章的使用率偏低，主要原因是其过时的外观、臃肿的尺寸，以及缺乏可从 UI 配置的选项。相反，我们发现许多用户出于类似目的在使用由同样就职于 Nabu Casa 的 [@piitaya](https://github.com/pittaya) 创建的 [Mushroom Chip 卡片](https://github.com/piitaya/lovelace-mushroom/blob/main/docs/cards/chips.md)。因此，我们决定重新设计徽章，使其与 Mushroom Chip 卡片的设计相匹配。

![新徽章位于仪表盘视图顶部！](/home-assistant/images/blog/2024-07-dashboard-chapter-2/new-badges.png)

新徽章提供了丰富的可从 UI 配置的选项。对于每个徽章，你现在可以指定图标、名称和/或状态是否可见，并且可以配置这些组件中的内容：状态可以包含多个要显示的属性，图标可以替换为实体图片，例如人物头像或 media_player 的唱片封面。

新徽章还提供可见性选项，允许你根据查看仪表盘的用户、显示的屏幕尺寸、某个实体是否处于特定状态等条件来显示或隐藏它们。

徽章可以通过拖放轻松重新排序，并且还具备新分区视图中卡片所拥有的复制、粘贴和重复功能。最后同样重要的是，新徽章同时适用于新的分区视图和旧的瀑布流视图。

#### 面向卡片开发者的说明

在默认安装中，我们提供一个内置徽章，即实体徽章。不过，你并不局限于此，你可以构建并使用自己的徽章！
定义徽章的方式与定义自定义卡片非常相似。更多信息请查看[我们的开发者文档](https://developers.home-assistant.io/docs/frontend/custom-ui/custom-badge)。

我们非常期待看到你的新作品——也许是一个小型迷你折线图，或者一个迷你进度条如何？用户希望在仪表盘上一眼快速了解什么？你又能在这小小的空间里展示什么来传达信息？尽情发挥你的创造力吧！


## 仪表盘的下一步是什么？

随着新分区视图的功能日趋成熟，我们希望开始专注于一项更大的任务：全面改版所有仪表盘卡片，使其达到现代标准。为实现这一目标，我们需要你——我们贡献者社区的力量！

### 我们如何实现这一目标？

曾几何时（我是说 2018 年夏天），[一群开发者聚在一起创建了 Lovelace 仪表盘](/home-assistant/blog/2018/06/22/release-72/)。它是自然生长起来的——开发者们在看到需求时贡献代码，无论是复刻之前状态 UI 中的功能，还是添加他们个人使用的东西。虽然 Lovelace 自带的卡片已经够用，但在易用性和美观性方面还有很大提升空间。为了提高我们的设计标准，我们需要更多具有设计思维的贡献者。

于是，（半）开源设计应运而生。

传统上，开源项目围绕 GitHub 等代码仓库构建。这使得任何会写代码的人都能轻松提交贡献。我们想，或许在产品方向和 UX 设计方面也能做到同样的事。

然而，从一张白纸开始并不容易，而且设计师和开发者的工作流程各不相同。因此，作为 Home Assistant 项目的维护者，我们将提供产品目标、基础设计框架以及促进协作的流程。

### 产品目标：我们想要实现什么？

Project Grace 的目标是让家庭中的所有用户都能轻松直观地自定义和组织仪表盘。仪表盘的创建是为了帮助用户监控和控制智能家居，而卡片是仪表盘的构建模块，因此卡片也应实现同样的产品目标：

- **监控**：让用户能够监控设备和服务实体的状态，并提供易于快速理解的数据可视化。
- **控制**：让用户能够控制其智能家居中的设备，主要通过触摸屏，偶尔在桌面上使用鼠标。

为了使卡片达到现代标准，我们希望你加入我们，共同：

- **改版现有卡片以适配新网格系统。** 这将实现我们希望通过分区视图达成的模块化和易于自定义的目标。
- **标准化设计系统。** 新卡片应遵循相同的排版、图标、形状、尺寸等设计令牌。
- **创建新卡片。** 这将填补我们尚未解决的现有功能空白。
- **通过卡片功能扩展现有卡片。** 卡片功能让每张卡片都更加模块化并始终保持最新。
- **引入 HACS 上现有的热门卡片。** 这将减少安装自定义卡片的需求，同时使其达到 Home Assistant 前端的 UX 标准。

### 设计框架：我们的卡片设计将以什么为基础？

#### 网格系统

新卡片将基于之前定义的[设计网格系统](/home-assistant/blog/2024/03/04/dashboard-chapter-1/#the-grid-system)，并经过一些调整以获得更好的信息密度和美观性。我们减小了网格中每行的高度，以消除卡片内容与卡片功能之间的空白：

<p class='text-center'><img src='/home-assistant/images/blog/2024-07-dashboard-chapter-2/card-size-comparison.png' style='width: 66%;' alt='Comparison of the old and new grid dimensions effect on cards'></p>

最终确定的网格尺寸如下：

- 行高：66px → 56px
- 间距：8px
- 图标大小：40px → 36px
- 功能高度：40px → 42px

<p class='text-center'><img src='/home-assistant/images/blog/2024-07-dashboard-chapter-2/grid-dimensions.png' alt='Grid size dimensions'></p>

#### 设计准则

我们还研究了磁贴（Tile）卡片的设计，以下是我们从研究中得出的一些准则：

- 每张用于控制的卡片都应有一个清晰的主要操作。
- 可供性：所有旨在邀请用户交互的元素都应看起来可点击。
- 功能比图标按钮效果更好。
- 不要让卡片显得杂乱。

至于设计系统的其余部分，过去一年我们一直在逐步向 Material 3 迁移，但尚未在我们的前端完全定稿并采用。我们希望听到你关于如何将其应用到我们卡片中的意见。

### 流程：我们如何协作？

由于开源设计并不常见，可供参考的先例不多。我们正在试验我们的流程，并会随着经验的积累不断调整。目前，我们制定了以下流程：

1. **工作组，集合！** 如果你是 UX 设计师、产品人员或前端开发者，欢迎[注册](/home-assistant/join-dashboard-group)加入仪表盘工作组！我们会根据仪表盘和卡片设计与开发经验进行挑选。
2. **见面认识。** 我们将组织介绍工作坊，让大家聚在一起了解我们能提供什么，并确定项目目标。
3. **从小处着手。** 我们会将每张卡片作为一个独立项目来分配。我们会先从较简单的卡片开始。每位工作组成员可以参与任意数量的卡片。
4. **研究与设计。** 我们将一起快速研究、构思、制作原型并验证设计，并在 Figma 上实时分享我们的设计和进行中的工作。
5. **动手构建！** 我们将整理并定稿设计，开发卡片，并随下一个 HA 版本发布新卡片！

### 行动项：作为自定义卡片开发者，你现在能做什么？

如果你已经创建了一些自定义卡片，现在是时候将你的作品提升到新水平了！

#### 1. 让你的自定义卡片适配网格系统

为了让你的自定义卡片在分区视图中良好运行，你需要指定卡片的默认、最小和最大宽度与高度：

- **默认**宽度和高度是卡片首次添加到仪表盘时的尺寸。
- **最小**宽度和高度是卡片内容无法再缩小以适应并可用于所提供区域时的尺寸。
- **最大**宽度和高度是卡片内容无法再扩大以适应并可用于所提供区域时的尺寸。

我们的网格系统行高是固定的，这意味着你可以用卡片高度除以行高与间距之和，来估算你的卡片需要占用多少行。

关于如何实现卡片大小调整逻辑的更多信息，请查看我们的[开发者文档](https://developers.home-assistant.io/docs/frontend/custom-ui/custom-card#sizing-in-sections-view)。

#### 2. 遵循用户研究得出的易用性准则

使用上文提到的[准则](#design-guidelines)审查你的自定义卡片的易用性。

#### 3. 创建新的卡片功能

<p class='text-center'><img src='https://developers.home-assistant.io/assets/images/dashboard-custom-card-feature-screenshot-8425524ea32eb5d4744a7557fcfcab33.png' alt='Card feature example'></p>

卡片功能是可以放置在卡片内部、用于显示或控制实体某个属性的小部件。通过构建[自定义卡片功能](https://developers.home-assistant.io/docs/frontend/custom-ui/custom-card-feature)，你可以扩展许多支持卡片功能的卡片的能力。你也可以让你的自定义卡片支持使用卡片功能，就像我们对[Thermostat 卡片]所做的那样。

#### 4. 确保功能可在 UI 中编辑

<p class='text-center'><img src='/home-assistant/images/blog/2024-07-dashboard-chapter-2/card-visual-editor-example.png' style='width: 50%;' alt='Example of a visual editor for a card'></p>

[可视化编辑器](https://developers.home-assistant.io/docs/frontend/custom-ui/custom-card-feature)的加入是自定义卡片易用性的关键，它让更多人能够在自己的仪表盘上编辑和使用这些卡片。请确保在可视化编辑器中只包含必要的选项，同时将较少使用的选项隐藏在 YAML 或折叠式 UI 中，以避免杂乱。

---

本次就到这里！想了解更多关于仪表盘背后的 UX 研究和设计思维，请务必观看我们的[仪表盘第二章直播](https://www.youtube.com/watch?v=9zmXLxQPr1o)！
