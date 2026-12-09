---
title: "Home Assistant Operating System 和 Home Assistant Container 有什么区别？"
description: "Home Assistant Operating System 是推荐的一体化安装方式。Home Assistant Container 适合已经在自己的 Linux 系统上运行 Docker 并希望自行管理的人。"
ha_category: Installation
---

Home Assistant 提供两种安装方式：{% term "Home Assistant Operating System" %} 和 {% term "Home Assistant Container" %}。两者运行相同的 Home Assistant 软件，因此选择主要取决于您想自行管理多少底层系统。

[Home Assistant Operating System](/home-assistant/installation/#about-installation-types) 是为几乎所有人推荐的安装方式。它是一体化解决方案，包含操作系统、Home Assistant 本身以及一个管理用户界面。它支持 {% term apps %}，会为您处理所有升级，并为 [Home Assistant Green](/home-assistant/green/) 等官方硬件提供支持。

[Home Assistant Container](/home-assistant/installation/linux/#install-home-assistant-container) 将 Home Assistant 作为 Docker 容器运行在您自己提供和维护的 Linux 系统上。它面向已经在运行 Docker 并希望将 Home Assistant 集成到现有环境中的人。Home Assistant Container 不支持应用（apps），更新和主机操作系统由您自行负责。

在较旧的文章中，您可能仍会看到对 "Home Assistant Core" 或 "Home Assistant Supervised" 的引用。这些是早期不再提供或不再支持的安装方式。如今推荐的路径是 Home Assistant Operating System。

了解更多：

- [关于安装类型](/home-assistant/installation/#about-installation-types)
- [Home Assistant Green](/home-assistant/green/)
