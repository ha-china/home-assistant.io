---
description: 有关如何将 OpenWrt 路由器集成到 Home Assistant 的说明。
ha_release: pre 0.7
ha_domain: luci
---

**OpenWrt (luci)** {% term integration %} 会追踪连接到运行 [OpenWrt](https://openwrt.org/) 并带有 [LuCI](https://openwrt.org/docs/techref/luci) Web 界面的路由器上的设备。Home Assistant 会在本地轮询路由器，因此你可以根据手机或其他设备的存在来判断谁在家，并据此触发自动化（automation）。

## 支持的设备

此集成适用于运行 OpenWrt、安装了 LuCI Web 界面及其 RPC 软件包的路由器。它已在各种支持 OpenWrt 的硬件上使用过。

## 前提条件

在添加此集成之前，请先准备好你的路由器：

- 在你的 OpenWrt 路由器上安装 LuCI RPC 软件包。通过 SSH 连接到路由器并运行：

  ```bash
  apk update
  apk add luci-mod-rpc
  ```

  在使用较旧软件包管理器的 OpenWrt 版本上，请改用 `opkg update` 和 `opkg install luci-mod-rpc`。

- 准备好路由器 `root` 账户的密码。LuCI RPC 软件包仅支持 `root` 账户。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Host:
    description: "路由器的主机名或 IP 地址，例如 `192.168.1.1`。"
Username:
    description: "登录路由器的用户名。请使用 `root`，这是唯一能与 LuCI RPC 软件包配合使用的账户。"
Password:
    description: "该账户的密码。"
SSL:
    description: "通过 HTTPS 连接到路由器。默认启用。如果你的路由器仅通过 HTTP 提供 LuCI 界面，请关闭此选项。"
Verify SSL certificate:
    description: "验证路由器的 SSL 证书。默认禁用，因为大多数路由器使用自签名证书。仅当你的路由器提供的证书能被 Home Assistant 验证时才启用此选项。"
{% endconfiguration_basic %}

如果之后路由器的凭据发生更改，Home Assistant 会要求你输入新的用户名和密码以便重新连接。你无需删除并重新添加此集成。

## 支持的功能

对于它在路由器上发现的每台设备，此集成都会创建一个 {% term "device tracker" %} 实体（entity），用于显示该设备是在家还是离开。每个实体还会显示设备的 IP 地址、主机名和 MAC 地址。

当路由器停止报告某台设备时，该实体会在下一次轮询时变为离开状态，并保留其最后已知的 IP 地址和主机名。

为防止短暂断开连接触发自动化，请使用 [**State changed**](/home-assistant/triggers/state/) 触发器（trigger），将 **To** 设置为 **Away**，并设置 **For at least** 持续时间。只有当设备保持离开状态达到该持续时间时，自动化才会运行。这只会延迟自动化，而不会延迟设备追踪器的状态（state）变化。

要选择追踪哪些设备以及它们的显示方式，请参阅[设备追踪器集成页面](/home-assistant/integrations/device_tracker/)。

## 数据更新

此集成每 30 秒{% term polling polls %}一次路由器。

## 故障排除

### 部分设备追踪器缺失或不再更新

#### 症状："Remove leftover known devices for OpenWrt (luci)"

Home Assistant 显示标题为 **Remove leftover known devices for OpenWrt (luci)** 的修复问题，并且此集成创建的部分设备追踪器缺失或已停止更新。

#### 描述

此集成的早期版本将其追踪的设备存储在 `known_devices.yaml` 文件中。此集成现在会创建自己的实体，但该文件中遗留的条目使用了相同的实体 ID。因此，Home Assistant 启动时会丢弃这些新实体。

#### 解决方法

1. 在你的 Home Assistant 配置目录（与 {% term "`configuration.yaml`" %} 文件相同的位置）中打开 `known_devices.yaml` 文件。
2. 删除修复问题中列出的条目。
3. 重启 Home Assistant。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
