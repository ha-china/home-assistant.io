---
title: "重启策略"
description: "有关为什么更改容器的 docker 重启策略会导致系统被标记为不受支持的更多信息。"
---

## 问题

Supervisor 需要在系统重启后按正确的顺序启动它所管理的用于附加组件（add-on）、插件和 Home Assistant 的容器。更改它为这些容器设置的重启策略可能会导致它们以错误的顺序启动并产生错误。

## 解决方法

如果 observer 的重启策略被更改了，请在宿主机 shell 中使用以下命令修复：

```sh
docker update hassio_observer --restart always
```

对于其他所有容器，可以使用以下命令修复重启策略：

```sh
docker update <container_name> --restart no
```

Supervisor 日志中应该包含重启策略不正确的容器名称列表。
