---
title: "[On hold] Deprecating Home Assistant Supervised on generic Linux"
description: "Home Assistant Supervised is no longer a supported installation option."
date: 2020-05-09 00:00:00
date_formatted: "May 9, 2020"
author: Paulus Schoutsen
author_twitter: balloob
categories: Announcements
---
**[5月26日更新]**

[已发布关于后续步骤的新博客文章。](/blog/2020/05/26/installation-methods-and-community-guides-wiki/)

**[5月10日更新]**

我们收到了大量反馈，深受触动。我们意识到在这个问题上我们的沟通做得不好，对此我想道歉。我们不收集数据，因此并不总能判断我们的决定所产生的影响。

我们决定暂时搁置弃用计划。目前使用这种安装方式的任何人都可以继续使用。我们将来会提供更清晰的信息。

我们将研究如何在通用 Linux 上继续维护 supervised 安装方式。

此外，我们将确保受支持的安装指南得到妥善的文档记录。

Paulus

---

TL;DR：Home Assistant Supervised（也称为通用 Linux 上的 Home Assistant）安装方式不再受支持。

目前有三种不同的 Home Assistant 安装方式：

- Home Assistant：我们的操作系统，直接运行在受支持的设备上，如 ODROID N2、Raspberry Pi 4、Intel NUC，或运行在虚拟机中。
- Home Assistant Supervised：在通用 Linux 系统上托管 core + supervisor 的安装方式。
- Home Assistant Core：在 Python 虚拟环境或 Docker 容器中运行的 Python 核心应用。

![不同的安装方式](/images/blog/2020-05-09-deprecating-supervised/installation-options.png)

运行 Supervisor 的好处是，你可以在 Home Assistant 内部保持 Home Assistant 的更新，并轻松安装预先配置好、能够与 Home Assistant 集成的附加组件。

Supervisor 是一个极其复杂的程序，它与宿主操作系统中的各种应用和组件交互。例如 Docker 容器、DNS、声音以及用户想在 Home Assistant 中使用的 USB 硬件设备。Supervisor 由 Home Assistant 控制，这使我们能够打造完整的家庭自动化中枢体验。

Home Assistant 操作系统以 Supervisor 运行所需的最低要求构建，并确保不会妨碍 Supervisor：整个系统完全由 Supervisor 管理。

一些用户仍然希望能够控制宿主操作系统，因此我们引入了一个通用安装程序，可以在通用 Linux 系统（如 Debian 或 Ubuntu）上安装 Home Assistant Core 和 Supervisor。

然而，当人们在自己的系统之上运行它时，可能会出问题。事实上，在通用 Linux 上维护它是相当复杂的。安装本身没问题，每个人都可以照着教程操作，但之后一旦出问题，人们就会来找我们，而不是教程的作者。而且这种工作量在不断增长，已经到了成问题的程度。

Home Assistant OS 和 Supervisor 由 Pascal 维护。他在三年半前启动了这些项目，起初在业余时间维护，后来作为 Nabu Casa 的全职员工进行维护。

构建操作系统和 Supervisor 是一项复杂的任务，需要特定的专业知识。遗憾的是，三年半过去了，仍然没有其他贡献者提供帮助。这导致他的职责超出了人们对一名全职员工的合理期望。

Nabu Casa 的创立是为了让 Home Assistant 的开发可持续，以保持健康的工作/生活平衡，并避免开发者倦怠——不幸的是，这在开源世界很常见。

为了减轻 Pascal 的负担，我们即日起不再支持通用 Linux 安装方式。它将不再出现在文档中。我们已将该仓库归档。如果你愿意维护它，欢迎 fork 它。因使用该方式而产生的问题，向我们报告时将被忽略或关闭。

## 开源与社区

正如我们[最近决定在某些情况下限制 YAML 的使用](https://www.home-assistant.io/blog/2020/04/14/the-future-of-yaml/)一样，Home Assistant 将继续把健康置于功能之上。开源并不意味着我们必须支持互联网上任何人能想到的每一个功能。开源意味着任何人都可以自己实现这些功能，并自行选择是否分享。

仍然有大量安装 Home Assistant 的方式，仍然有大量可用的功能和自定义选项。

## 常见问题

### 我如何在运行 Home Assistant 的同时仍然保持对操作系统的控制？

我们提供 Home Assistant 的虚拟机镜像。这些镜像可用于 VMWare、VirtualBox 和 Proxmox 等，也可用于支持运行虚拟机的 NAS 系统，就像大多数现代 NAS 系统那样。使用这些提供的镜像将为你带来完整且受支持的 Home Assistant 体验。

[你可以在这里找到虚拟机镜像。](https://www.home-assistant.io/hassio/installation/)

### 我运行在不支持虚拟机的平台上，但我仍然想保持对操作系统的控制。

为此，我们建议在 Docker 中运行 Home Assistant Core。你将失去通过 UI 进行轻松更新、系统管理以及预配置应用（附加组件）的能力。不过，你仍然可以运行 Home Assistant 家庭自动化平台完整的核心。

所有以 Home Assistant 附加组件形式提供的应用，也都可以作为第三方 Docker 容器使用。你需要自行配置它们以与 Home Assistant Core 协同工作。

### 我知道自己 在做什么。我还能使用通用 Linux 安装程序吗？

可以，归档的仓库仍然在那里。你也可以 fork 它并做出修改。但当出现问题时，没有官方资源可以求助。

### 我目前正在运行 Home Assistant Supervised。接下来该怎么办？

一切都会照常运行。Bug 不会再被修复，你应该考虑迁移到其他方式之一。如果你要迁移到虚拟机，可以在 Supervisor 面板中创建快照，然后在新安装中恢复它。

[编辑：5月9日 16:19] 删除了"开源与社区"中的一段文字，因其有暗示之嫌。
