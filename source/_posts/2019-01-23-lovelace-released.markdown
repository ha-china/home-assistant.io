---
title: "Lovelace UI released!"
description: "经过 8 个月的开发，我们自豪地发布全新的 Lovelace UI。"
date: 2019-01-23 00:01:02
date_formatted: "January 23, 2019"
author: Paulus Schoutsen
author_twitter: balloob
categories:
- Release-Notes
- Core
- Dashboard
og_image: /images/blog/2019-01-lovelace/demo.png
---
今天，我们很高兴地宣布，在过去 8 个月里一直处于测试阶段的新 Lovelace UI，将成为 [Home Assistant 0.86](/home-assistant/blog/2019/01/23/release-86/) 的新默认界面。借助 Lovelace，我们为 Home Assistant 采用了构建用户界面的全新方式。我们不再将您 UI 的外观和风格存储在 configuration.yaml 中，也不再需要为更改而重启。借助 Lovelace，我们将 UI 相关的事务保留在 UI<sup>1</sup> 中，从而解锁了一整套全新的功能：

 - [24 种卡片](/home-assistant/dashboards/alarm-panel/)，供您随心放置和配置。
 - UI 编辑器。一个用于管理 Lovelace UI 的配置界面，编辑卡片时还支持实时预览。
 - 快速。使用静态配置让我们只需构建一次 UI。
 - 可定制。
   - 卡片拥有众多选项，用于配置数据的呈现方式。
   - 主题；甚至可以针对单个卡片进行设置。
   - 能够覆盖实体的名称和图标。
   - 完全支持来自我们出色社区的自定义卡片。

<div class='videoWrapper'>
<iframe width="560" height="315" src="https://www.youtube.com/embed/XY3R0xI45wA" frameborder="0" allowfullscreen></iframe>
</div>

如果您正在阅读本文并想立即体验：我们已更新了 [Home Assistant 演示](https://demo.home-assistant.io)。它现在包含多个 Lovelace 配置示例。该演示完全可交互，包括配置 UI（可通过右上角的菜单访问）。您也可以通过更新到 Home Assistant 0.86 来访问它。

欲深入了解所有新功能，请收听 [Home Assistant 播客的最新一期](https://hasspodcast.io/ha042/)，其中包含对来自 Lovelace 团队的 [Zack Arnett][@zsarnett] 的采访。

有关所有不同功能的概览，请查看 [Lovelace 文档](/home-assistant/dashboards/)。

<sup>1</sup>：如果您更喜欢以 YAML 编写仪表盘配置，Home Assistant 还提供了一个可选的 [YAML 模式](/home-assistant/dashboards/yaml-mode/)。

## 迁移到 Lovelace

您需要做的……就是什么都不用做！如果未进行配置，Lovelace 将使用与旧 UI 相同的算法来构建 UI。

## 历史

借助 Lovelace，我们构建了一个基础，它不仅提供了精简而优雅的界面，还将使我们未来能够添加许多令人兴奋的新功能。与旧 UI 的主要区别在于，我们不再在状态机中存储任何与 UI 相关的内容。

Home Assistant 诞生之初，我设计了一种算法，它会自动将可用实体整理到徽章、卡片和标签页中，然后显示在屏幕上。用户希望拥有更多的影响力；因此随着时间的推移，我们添加了许多后端组件和功能，它们的主要甚至唯一目的就是影响 UI 中算法显示和整理实体的方式。

随着这些内容不断增长，我意识到我们走错了方向。不可能存在一种能满足所有需求的算法，而且后端也不应该感知前端的任何内容。后端应该只负责提供实体，而前端应该与用户一起决定如何展示这些内容。

与此同时，我们还就前端的开发进行了一些讨论。用户希望对显示什么内容、何时显示以及如何显示拥有更多控制权。最终，[@andrey-git] 为旧界面开发了 Custom UI。这让用户可以随心所欲地进行定制。然而，它仅限于高级用户使用。

Lovelace [从一开始](https://github.com/home-assistant/architecture/issues/14)就是为解决这些问题而构建的。初始版本完全摒弃了算法，要求用户将每张卡片都添加到自己的配置中。我们从完全自动化的 UI 变成了什么都没有。我们以"实验性 UI"的名义发布了它，它迅速获得了关注。人们喜爱这种控制能力，以及随意注入自定义卡片或实体行的能力。

高级用户们的热情非常高涨，然而，由于放弃了自动化 UI，我们不再对新手友好。新用户打开 Home Assistant 时，会看到一个空白且未配置的 UI。我们意识到，如果要让 Lovelace 成为默认界面，就必须解决这个问题。

为了解决这个问题，我们重新引入了自动算法。不过，这一次算法生成的是 Lovelace 配置。如果用户不喜欢自动生成的配置，可以接管控制权，并按照自己的喜好进行配置。当您接管控制后，Home Assistant 将不再更新自动生成的配置，从而允许用户修改每一个细节。

为了让配置 UI 尽可能简单，Lovelace UI 允许（自定义）卡片包含配置编辑器。这样，用户就可以快速编辑卡片，同时实时预览会显示更改后的效果。如果卡片（尚）未包含编辑器，用户将看到浏览器中的文本编辑器。

由于定制和分享定制内容非常方便，我们已经看到围绕 Lovelace 形成了一个庞大的社区。他们在 [我们的聊天室](/home-assistant/join-chat/) 的 #lovelace 频道中非常活跃，并在 [ShareTheLove.io](https://sharethelove.io/) 和 [Awesome HA 的 Lovelace 版块](https://www.awesome-ha.com/#lovelace-ui) 上分享作品。

## 致谢

Lovelace UI 的开发历时 8 个月，是一项浩大的工程。我们付出了辛勤的努力，并为能够发布第一个版本而感到自豪。如果没有以下 Lovelace 团队现任和前任成员，Lovelace UI 不可能问世：

 - [@balloob] / Paulus Schoutsen
 - [@bramkragten] / Bram Kragten
 - [@c727]
 - [@ciotlosm] / Marius Ciotloș
 - [@iantrich] / Ian Richardson
 - [@jeradM] / Jerad Meisner
 - [@thomasloven] / Thomas Lovén
 - [@zsarnett] / Zack Arnett

我还要感谢社区如此热情地接纳它，构建了大量实用的工具和示例，并互相帮助为自己的家庭创建漂亮的 UI。

## 旧 UI

对大多数用户来说，迁移到 Lovelace 应该是无痛的。如果您遇到问题，请 [告诉我们](https://github.com/home-assistant/home-assistant-polymer/issues)。目前，您仍然可以针对每台设备切换回旧的用户界面，方法是前往 info 开发者工具并按照说明操作。

[@andrey-git]: https://github.com/andrey-git
[@balloob]: https://github.com/balloob
[@bramkragten]: https://github.com/bramkragten
[@c727]: https://github.com/c727
[@ciotlosm]: https://github.com/ciotlosm
[@iantrich]: https://github.com/iantrich
[@jeradM]: https://github.com/jeradM
[@thomasloven]: https://github.com/thomasloven
[@zsarnett]: https://github.com/zsarnett
