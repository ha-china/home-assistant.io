---
title: "特权模式"
description: "有关未以特权模式运行导致安装被标记为不健康的更多信息。"
---

## 问题所在

Supervisor 需要对主机上 Docker 运行时的特权访问，才能执行所有必需的任务。

## 解决方法

如果您运行的是较旧版本的 Home Assistant OS，请在 {% my configuration title="Configuration" %} 面板中进行更新。

如果这不是 Home Assistant OS，则您的操作系统可能已过时。请尝试检查并安装更新，然后重启系统。如果仍然无效，您可能需要重新运行我们的[便捷安装脚本](https://github.com/home-assistant/supervised-installer)。
