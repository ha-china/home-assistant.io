---
title: "Home Assistant 治理 [更新]"
description: "保护 Home Assistant，为了所有人，现在和未来"
date: 2017-01-21 15:05:00 -0800
date_formatted: "January 21, 2017"
author: Paulus Schoutsen
author_twitter: balloob
categories: Organization
---

### 2017 年 1 月 28 日更新

根据社区的反馈，我们更新了[CLA][cla]以及 Home Assistant 所使用的发行许可证。对于 CLA，我们不再对授权和代码强制要求，而是要求贡献基于 Apache 2.0 许可证进行授权。特别感谢 [Matthew Garrett][mjg59] 的反馈和建议。

从 0.37 版本开始，Home Assistant 将把当前代码重新授权为[Apache 2.0 许可证][license]。这是我们组织下所有项目今后将使用的许可证。

---

Home Assistant 项目和社区在过去三年中经历了巨大的增长。许多志愿者每天都在不知疲倦地工作，为您带来今天所看到的这一切精彩内容。其中涉及的工作远比许多人想象的要多。除了编写 Home Assistant 代码之外，志愿者们还持续维护相关项目、更新文档、发布示例、撰写博客文章，以及管理论坛和聊天。即使在我们不断壮大的过程中，我们也希望保持这一切的安全和正常运转。

从今天开始，我们宣布几项举措，以帮助保护我们的用户、贡献者和社区成员。

<!--more-->
## 行为准则

每天都有更多的人了解并爱上 Home Assistant，我们的社区也在不断壮大。我们的社区由来自世界各地、不同背景的人组成，我们希望 Home Assistant 能成为一个人人都感到宾至如归的地方。为此，我们引入了行为准则。行为准则描述了哪些行为是不可接受的、我们将如何执行它，以及在哪里报告事件。

今后，该行为准则将对 Home Assistant 组织内的所有项目生效。

[阅读行为准则][coc]

[coc]: /developers/code_of_conduct/

## 贡献者许可协议

今后，我们还将要求所有项目的贡献者以电子方式签署我们的[贡献者许可协议（CLA）][cla]。~~我们采用了 GitHub 为其项目使用的 CLA~~（见顶部更新）。目前我们没有计划追溯要求对以前的贡献签署 CLA，仅针对今后的贡献。

在签署的 CLA 存档之前，您的拉取请求（pull request）将不会被审核或接受。当您发起新的拉取请求时，如果您没有存档的 CLA，我们的友好机器人将引导您完成整个流程。

**我们打算从下一个版本（0.37）开始，要求所有贡献者签署电子版的贡献者许可协议，该版本目前计划于 2017 年 1 月 28 日星期六（距今天一周）发布。** CLA 将于今天添加到所有代码仓库中。

CLA 很难描述，但 GitHub 做得非常出色，所以接下来的内容摘自 [https://cla.github.com][gh-cla]：

### 什么是贡献者许可协议？

贡献者许可协议（简称 CLA）要求贡献者确认：

1. 任何人都可以在任何地方免费、永久地使用您的贡献。
2. 您的贡献不侵犯他人的权利。

GitHub 的 CLA 有助于确保我们所维护的开源项目顺利运行和可用。

### 为什么需要 CLA？

这取决于司法管辖区，但在美国，贡献归作者或其雇主所有。当贡献被接受后，项目就变成了衍生作品的集合。要维持完整项目的分发以及任何许可协议，需要所有贡献者的同意。

### 这难道不是开源许可证的目的吗？

大多数开源许可证只涉及原始代码的使用，而不涉及贡献或原始代码的衍生作品。

### CLA 如何保护项目？

如果贡献的所有者决定不希望其贡献成为项目或任何特定发行版的一部分，法律是站在他们一边的。项目、贡献者和用户可能会面临法律诉讼。这可能需要支付赔偿金，并可能阻止进一步的使用或贡献，直到问题得到解决。

即使没有法律追诉，过多的不确定性也可能危及甚至毁掉一个项目，因为它会让那些无法承担法律风险的人不敢参与。

### 为什么似乎只有"企业"项目才有 CLA？

有许多没有企业背景的项目也使用 CLA 甚至版权转让，例如 jQuery 和 Eclipse。然而，确实有资金支持的项目往往更容易成为攻击目标，因此它们对法律不确定性的容忍度可能更低。

## 安全要求

随着越来越多的协作者参与 Home Assistant，由于拥有写权限的人越来越多，我们也面临更多风险。因此，我们采取以下措施。

 1. 自 2016 年 11 月 3 日起，所有协作者都必须在其 GitHub 账户上启用双因素认证（2FA）。
 2. 今后，我们将不定期进行审核，如果协作者一段时间没有做出贡献，将取消其写权限。这绝不是要踢掉任何人，当您将来希望重新开始贡献时，您完全有资格重新获得该权限。

## 许可

我们现在将确保 Home Assistant 组织下的所有项目中都存在 `LICENSE.md` 文件，并且使用的是 [OSI 认可的开源许可证](https://opensource.org/licenses)或 [Creative Commons](https://creativecommons.org) 许可证。

### 代码许可证

Home Assistant 组织下所有代码项目选择的许可证是[Apache 2.0 许可证][license]。

### 文档许可证

home-assistant.io 上的所有内容以及 Home Assistant 组织下所有其他文档/资源项目都将采用 Creative Commons 许可证，具体为[署名-非商业性使用-相同方式共享 4.0 国际](https://creativecommons.org/licenses/by-nc-sa/4.0/)许可证。

## 致谢贡献者

我们现在已基本实现了 [Credits](/home-assistant/developers/credits/) 页面更新的自动化，以便贡献者能更快地获得署名。

## 结语

我们希望您理解，我们做出这些改变的愿望只是为了帮助保护围绕 Home Assistant 建立起来的这个了不起的社区。如果您有任何问题，请通过电子邮件、[Twitter][twitter] 或 [Discord][discord] 联系我们。

[cla]: /developers/cla/
[mjg59]: https://twitter.com/mjg59
[gh-cla]: https://cla.github.com/
[license]: /developers/license/
[twitter]: https://twitter.com/home_assistant
[discord]: https://discord.gg/home-assistant
