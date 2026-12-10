---
title: "应用与集成"
description: "集成将 Home Assistant 连接到您的设备和服务。自定义集成是由社区创建的集成。应用是与 Home Assistant 一起运行的独立应用程序，例如文件编辑器。了解它们之间的区别。"
---

集成和应用都能为 Home Assistant 增加功能，但它们的工作方式不同。集成将 Home Assistant 连接到您的设备和服务。自定义集成是由社区创建的集成。应用是在同一系统上与 Home Assistant 一起运行的独立应用程序。

## 集成

{% term integration %}（集成）运行在 Home Assistant 内部。它将 Home Assistant 连接到某个设备或服务，例如您的灯具、扫地机器人或天气服务。集成可以添加设备和实体（entity），供您在仪表盘和自动化中使用。

You add integrations under {% my integrations title="**Settings** > **Devices & services**" %}.
Integrations are available on all installation types.
For documentation on the integrations that come with Home Assistant, refer to the [list of integrations](/integrations/).
For documentation on the entity and system integrations, which provide building blocks and core features, refer to [Entity and system integrations](/docs/configuration/entity-and-system-integrations/).

## 自定义集成

{% term "custom integration" %}（自定义集成）是由社区成员创建的集成。它的工作方式与 Home Assistant 自带的集成相同：运行在 Home Assistant 内部，并允许您添加设备和实体。自定义集成为 Home Assistant 未包含的设备和服务提供支持。

您可以从 Marketplace 安装自定义集成。Home Assistant 项目不制作、测试或支持这些集成。有关详细信息（包括相关风险），请参阅 [Marketplace 集成](/home-assistant/integrations/marketplace/)。

## 应用

应用是一个独立的应用程序。它与 Home Assistant 并行运行，拥有自己的设置和自己的日志。例如，File editor 应用让您可以在浏览器中编辑配置文件，而 Samba share 应用让您可以从计算机访问您的 Home Assistant 文件夹。

应用仅在 {% term "Home Assistant Operating System" %} 上可用。您可以在 {% my supervisor_store title="**Settings** > **Apps** > **Install app**" %} 下的应用商店中安装应用。应用商店包含官方应用，您也可以添加来自社区的应用仓库。您可以在 {% my supervisor title="**Settings** > **Apps**" %} 下管理已安装的应用。具体步骤请参阅[安装和管理应用](/home-assistant/common-tasks/os/apps/)。

每个应用都会占用您系统上的磁盘空间、内存和处理器时间，因此请只安装您需要的应用。

有些集成需要与应用配合使用。集成的文档会告诉您是否需要某个应用。

如果您使用 {% term "Home Assistant Container" %}，则无法安装应用。许多应用基于您也可以自行运行的软件，例如在与 Home Assistant 并行的独立容器中运行。如果某个集成需要该软件，请查看该集成的文档以了解如何连接。要比较各种安装类型，请参阅[关于安装类型](/home-assistant/installation/#about-installation-types)。
