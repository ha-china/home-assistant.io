---
title: "Docker 配置"
description: "有关 Docker 配置为何导致安装被标记为不受支持的更多信息。"
---

## 问题所在

Supervisor 对 Docker 守护进程（daemon）的配置方式有一定的要求，以保持运行 Supervisor 的主机的稳定性和性能。

Docker 守护进程的日志驱动需要设置为 `journald`，存储驱动需要设置为 `overlay2`。

我们的硬件处理仅支持 cgroup 版本 1。

## 解决方法

如果您运行的是较旧版本的 Home Assistant OS，请在 {% my configuration title="Configuration" %} 面板中将其更新到最新版本。

如果您运行的是 Home Assistant Supervised，则需要修改主机上的 Docker 守护进程配置。该配置位于 `/etc/docker/daemon.json`。如果该文件不存在，您可以创建它，并确保它至少包含以下内容：

```json
{
    "log-driver": "journald",
    "storage-driver": "overlay2"
}
```

当 Docker 配置文件被修改并保存后，您需要重启主机上的 Docker 服务。

要修复 cgroup 层级的问题，请调整 `/etc/default/grub`，在 `GRUB_CMDLINE_LINUX_DEFAULT` 中添加 `systemd.unified_cgroup_hierarchy=false`，然后运行 `sudo update-grub`。完成此更改后，您需要完全重启主机。

您也可以直接重新运行我们的[便捷安装脚本](https://github.com/home-assistant/supervised-installer)。
