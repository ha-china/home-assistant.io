---
title: "连接检查"
description: "关于为什么禁用 Network Manager 的连接检查会将安装标记为不受支持的更多信息。"
---

## 问题

Home Assistant 需要知道何时拥有稳定的网络连接，以便禁用依赖该连接的功能。
如果没有此检查，由于连接超时，您将面临更多的错误和性能问题。

## 解决方案

在主机 shell 中，首先执行以下命令：

```sh
busctl get-property org.freedesktop.NetworkManager /org/freedesktop/NetworkManager org.freedesktop.NetworkManager ConnectivityCheckAvailable
```

### 输出为 `b true`

您只需通过执行以下命令重新启用连接检查：

```sh
busctl set-property org.freedesktop.NetworkManager /org/freedesktop/NetworkManager org.freedesktop.NetworkManager ConnectivityCheckEnabled b true
```

由于所有检查都是按定时器调度的，该消息可能需要一段时间才会消失。您可以通过执行以下命令强制立即重新检查：

```sh
ha host reload
ha resolution healthcheck
```

### 输出为 `b false`

您需要在 Network Manager 的配置中设置连接 uri。您可以通过将以下内容添加到 `/etc/NetworkManager/NetworkManager.conf` 来实现：

```txt
[connectivity]
uri=http://checkonline.home-assistant.io/online.txt
interval=600
```

之后，您需要通过重启主机或执行以下命令来重启 NetworkManager：

```sh
systemctl restart NetworkManager
```

如上所述，检查是由定时器调度的，因此除非强制立即重新检查，否则该消息可能不会立即消失。如果过了一段时间或在强制重新检查后您仍然看到该消息，请从本解决方案的顶部重新开始。既然该检查现在可用，您可能需要单独启用它。
