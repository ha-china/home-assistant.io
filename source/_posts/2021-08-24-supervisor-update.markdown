---
title: "Supervisor update"
description: "Upcoming changes to the Supervisor"
date: 2021-08-24 00:00:00
date_formatted: "August 24, 2021"
comments: true
author: Joakim Sørensen
author_twitter: ludeeus
categories:
   - Announcements
   - Supervisor
---
## 将快照重命名为备份

"快照"是我们从 Supervisor 诞生之初就一直在使用的术语，
但对于不了解它的人来说，这个名称并不直观。
在接下来的几周内，我们将在所有软件和文档中开始使用"备份"。

其功能没有任何变化，这仅仅是一次重命名，以便更容易理解。

## Supervised 安装

{% note %}
拥有 Supervisor 并不意味着它就是 supervised 安装，Home Assistant Operating System 也拥有 Supervisor，以下信息不适用于 Home Assistant Operating System。
{% endnote %}

虽然我们尽量不破坏 supervised 安装，但确实有一些需要更改的地方。
这些调整需要您手动应用到您的安装中。如果不进行这些调整，您的日志中将开始出现警告，并且您的安装最终将被标记为不受支持。

如果您有兴趣让 supervised 安装所需的更改更易于维护，请查看[开发者网站上的博客][dev_blog]。

作为进行这些调整的替代方案，您可以将您的安装迁移到 [Home Assistant Operating System][installation_docs]。

## Bullseye

两周前，Debian 11（Bullseye）发布了。即将发布的 Supervisor 版本将把该版本识别为受支持的操作系统。这意味着如果您正在运行 Home Assistant Supervised，就可以开始升级了。

对上一个版本（Debian 10（Buster））的支持现已被弃用，并将在 4 个月宽限期后的第一个 Supervisor 版本中被移除。
这意味着您需要在接下来的 4 个月内更新到 Debian 11。

### 环境变量

您需要添加几个环境变量，才能让 Supervisor 与更新版本的 Supervisor 正常配合工作。
这些变量必须添加到 Supervisor 容器的运行命令中，在大多数安装中，这是由服务文件调用的一个脚本。

- `SUPERVISOR_SHARE` - Supervisor 数据文件所在目录的路径，通常为 `/usr/share/hassio`。
- `SUPERVISOR_NAME` - Supervisor 容器的名称，通常为 `hassio_supervisor`
- `SUPERVISOR_MACHINE` - 您使用的机器。有关机器类型的列表，请[查看这里][machine_types]

### OS Agent

最近，我们创建了一个 [OS Agent][os_agent]。OS Agent 可以实现主机操作系统与 Supervisor 之间更好的通信，从而启用新功能。
您可以在其 [GitHub 仓库][os_agent]中找到 OS Agent 的安装说明。

如果您有兴趣，我们还刚刚发布了一篇[开发者网站上的博客][dev_blog]。

[os_agent]: https://github.com/home-assistant/os-agent
[dev_blog]: https://developers.home-assistant.io/blog/2021/08/24/supervisor_update/
[installation_docs]: /installation/
[machine_types]: https://github.com/home-assistant/supervised-installer#supported-machine-types
