---
title: "Participating in Hacktoberfest"
description: "Home Assistant will be participating in Hacktoberfest to help people to get started with Open Source."
date: 2018-09-30 08:00:00 +0000
date_formatted: "September 30, 2018"
author: Fabian Affolter
author_twitter: fabaff
categories: Community
og_image: /images/blog/2018-09-hacktoberfest/hacktoberfest-2018.png
---
十月将迎来 [Hacktoberfest](https://hacktoberfest.digitalocean.com/)。为了庆祝和支持开源，[DigitalOcean](https://www.digitalocean.com/)、[Twilio](https://www.twilio.com/) 和 [GitHub](https://github.com/) 将再次组织这一活动。Home Assistant 将像过去两年一样参与其中。

我们希望重点关注以下这些代码仓库。浏览其中的 bug 并修复一个。这将让你以简单的方式开始为开源项目做贡献：

- [Home Assistant Frontend](https://github.com/home-assistant/home-assistant-polymer)
- [Hass.io](https://github.com/home-assistant/hassio)
- [HassOS](https://github.com/home-assistant/hassos)
- [Hass.io CLI](https://github.com/home-assistant/hassio-cli)

我们还为另外两个代码仓库收集了一批入门级的 bug、功能特性和文档改进。目前请先专注于已打开的 issue。我们会在十月期间添加更多：

- [Home Assistant Easyfix collection](https://github.com/home-assistant/home-assistant/projects/2)
- [Home Assistant Documentation Easyfix collection](https://github.com/home-assistant/home-assistant.io/projects/2)

如果你在十月期间提交了五（5）个 Pull Request，你将为自己赢得一件限量版 Hacktoberfest T 恤；而如果你是为 Home Assistant 提交的 Pull Request，还能在我们的致谢名单上赢得一席之地！别担心，无论你提交了多少个 Pull Request，都会被列在那里。

**我们希望重点关注新的贡献者，以及想要开始参与开源项目的人。**

准备好了吗？[报名参加 Hacktoberfest](https://hacktoberfest.digitalocean.com/profile)！

<!--more-->

## 详情

Hacktoberfest 会给我们带来大量工作。2017 年十月，我们在三个主要代码仓库中处理了 625 个 Pull Request，还为 Home Assistant 的其他部分处理了一些。我们的资源仍然有限，因此在本届 Hacktoberfest 中，我们决定制定一些规则。这些规则将对我们有所帮助，并将你的挫败感降到最低。

### 通用规则

- 填写 Pull Request 模板（如果有的话）。
- 在提交 Pull Request 之前，先通过我们的代码检查（lint 和单元测试）。
- 保持你的 Pull Request 小巧。每个 Pull Request 只包含一个改动，会比横跨不同文件和功能的 19 个改动审查起来更快。
- 未通过 CI 的 Pull Request 通常得到的关注较少，甚至没有。
- 无法保证你的 Pull Request 会在十月期间得到处理。抱歉。
- 我们保留关闭以下 Pull Request 的权利：缺少必要部分（参见 Pull Request 模板中的检查清单）、数据不足，或提交后没有回应。这些 Pull Request 之后随时可以在你准备好或所有要素齐备时重新打开。

### Home Assistant Frontend

- 看一看 [Polymer 文档](https://www.polymer-project.org/)。
- 阅读 [Home Assistant Frontend 文档](https://developers.home-assistant.io/docs/frontend)。

### Home Assistant

- 熟悉我们的[风格指南](https://developers.home-assistant.io/docs/development_guidelines)和现有代码。
- 通读[开发者文档](https://developers.home-assistant.io)。
- 别忘了文档。改动通常需要同步更新文档，新的集成也是如此。你知道它是如何工作的，但用户不知道。
- [架构改动](https://github.com/home-assistant/architecture)需要在提出改动之前进行讨论。另外请记住，这类 Pull Request 在十月期间可能不会得到审查。
- 如果你更新了依赖，那么你需要确保它能正常工作。这意味着要提供配置示例和其他细节（所用设备、固件版本等）。

### Home Assistant Documentation

- 熟悉一下 [Markdown](https://www.markdownguide.org/cheat-sheet)。
- 理解我们的[标准与指南](https://developers.home-assistant.io/docs/documenting/standards)。
- 对于拼写错误和说明澄清之类的小改动，请使用 GitHub 编辑器功能。
- 对于更重大的改动，我们强烈建议你在发起 Pull Request 之前，先搭建一个在本地构建文档的环境。
- 留意分支。`current` 用于对现有文档的更改，`next` 用于将随下一个版本发布的新功能或集成。

## 改进我们的依赖

对我们来说，Hacktoberfest 不仅仅是关于 Pull Request，还关乎整个生态系统。Home Assistant 依赖大量 Python 模块，如果你能让其他代码更健壮、将其迁移到 asyncio、使其兼容 Python 3.7 等，就可以间接帮助 Home Assistant。

与代码的所有者或维护者沟通，让你的贡献计入 Hacktoberfest。

## 帮助我们分担工作量

如果你能审查其他人的 Pull Request，也会是巨大的帮助。这意味着你的 Pull Request（或其他人的 Pull Request）更有可能得到及时处理。我们在大多数代码仓库中已经有积压的 Pull Request。

如果你觉得自己不够资格做这件事，别担心，周围有人能够并且愿意协助你。先从容易入手的部分做起没有任何问题：先评论最明显的问题，之后再深入研究。多双眼睛总能比一双看到更多。

## 不会写代码？没问题！

此外，也欢迎[报告 bug](https://github.com/home-assistant/home-assistant/issues/new/choose)、向我们反馈你的使用体验、与社区分享你的[超酷配置](https://community.home-assistant.io/c/projects)、用 [Lovelace](/lovelace) 创建一个[超棒的前端](https://community.home-assistant.io/c/projects/frontend)，或者在[论坛](https://community.home-assistant.io/)中帮助其他用户。
