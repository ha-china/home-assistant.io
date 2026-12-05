---
title: "Docker 版本"
description: "关于 Docker 版本为何将安装标记为不受支持的更多信息。"
---

## 问题所在

Supervisor 所需的版本取决于其正常运行所需的功能特性。

当前支持的最低 Docker 版本为：`24.0.0`。

然而，功能特性会随着时间推移而变化和改进。因此，所需的最低版本可能会发生变化。当发生这种情况时，我们会在发布需要您升级 Docker 的版本之前提前告知。

## 解决方法

如果您运行的是较旧版本的 Home Assistant OS，
请{% my updates title="更新" %}它。

如果这不是 Home Assistant OS，您需要在主机上手动更新 Docker。有关操作说明，请查阅官方
[Docker 文档](https://docs.docker.com/engine/install/debian/)。
