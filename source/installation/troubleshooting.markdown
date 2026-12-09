---
title: "安装问题故障排除"
description: "常见的安装问题及其解决方法。"
---

在安装和引导设置 Home Assistant 的过程中，您可能会遇到问题。本页面旨在帮助您解决最常见的问题。

## 无法在浏览器中访问 Home Assistant

### 症状

尝试在浏览器中访问 Home Assistant 时，浏览器显示“This site can't be reached”（无法访问此网站）的消息。

### 描述

这意味着浏览器无法在网络中找到您的 Home Assistant 安装。

### 解决方法

要解决此问题，请尝试以下步骤：

1. 确保您的 Home Assistant 设备已通电（LED 指示灯亮起）。
2. 确保您的 Home Assistant 安装已连接到互联网：
   - 确保以太网电缆已插入 Home Assistant 和您的路由器或交换机。
   - 确保您的网络可以访问互联网。
     - 首次启动时，将进行时间同步。请确保您的网络允许 NTP。
     - 首次启动时，Home Assistant 会完成安装。它需要访问以下 URL：
       - version.home-assistant.io：获取新版本信息。
       - github.com：更新 Home Assistant 应用商店的元数据。
       - ghcr.io：GitHub 容器镜像仓库，用于获取新的 Home Assistant 更新。
3. 确保您打开浏览器访问 Home Assistant 的系统与 Home Assistant 连接在同一网络中。
   - 例如，如果运行浏览器的系统使用的是 Wi-Fi，请确保它连接的是与 Home Assistant 相同的 Wi-Fi。
4. 确保您输入的地址正确无误。
   - 对于 Home Assistant Operating System，典型的 URL 是 [http://homeassistant.local/](http://homeassistant.local/)。
   - 如果 Home Assistant 未在该地址打开，请尝试 [http://homeassistant.local:8123/](http://homeassistant.local:8123/)。如果其他服务（例如反向代理）已占用端口 `80`，则可能会发生这种情况。
   - 如果您运行的是较旧版本的 Windows，或者网络配置较为严格，请尝试改用 [http://homeassistant/](http://homeassistant/) 或 [http://homeassistant:8123/](http://homeassistant:8123/)。
   - 对于 Home Assistant Container，请使用安装指南中显示的地址，通常为 `http://<host>:8123`。
5. 系统可能仍在启动中。请等待几分钟，然后刷新页面。
   - 刷新方式可能因浏览器而异。请查找刷新 {% icon "mdi:refresh" %} 图标，或按 CTRL+R 或 CTRL+SHIFT+R。
6. 检查路由器的 Web 界面，查看分配给您的 Home Assistant 安装的 IP 地址。
   - 直接在浏览器中输入该 IP 地址。对于 Home Assistant Operating System，请先尝试 `http://x.x.x.x`，如有需要再尝试 `http://x.x.x.x:8123`。对于 Home Assistant Container，请使用 `http://x.x.x.x:8123`。
7. 如果您仍然无法访问 Home Assistant，请将键盘和显示器连接到运行 Home Assistant 的设备上，以访问控制台并查看 Home Assistant 卡在了哪里。
   - 如果您使用的是 Home Assistant Green，请按照以下步骤[访问控制台](https://support.nabucasa.com/hc/articles/25153288092829)。
   - 如果您使用的是 Home Assistant Yellow，请按照以下步骤[从 Windows 访问控制台](https://support.nabucasa.com/hc/articles/25454894609693)，或[从 Linux 或 macOS 访问控制台](https://support.nabucasa.com/hc/articles/25454972435357)。
8. [向我们的社区寻求帮助](/home-assistant/help/)。

## “安装 Home Assistant 时出错”

### 症状

您正在进行引导设置流程，但收到 **Error installing Home Assistant**（安装 Home Assistant 时出错）的消息。

![引导设置期间安装 Home Assistant 时出错](/home-assistant/images/getting-started/error_installing_ha.png)

### 解决方法

1. 确保您的网络可以访问互联网。
     - 首次启动时，将进行时间同步。请确保您的网络允许 NTP。
     - 首次启动时，Home Assistant 会完成安装。它需要访问以下 URL：
       - version.home-assistant.io：获取新版本信息。
       - github.com：更新 Home Assistant 应用商店的元数据。
       - ghcr.io：GitHub 容器镜像仓库，用于获取新的 Home Assistant 更新。
2. 更改网络环境后，请等待几分钟。Home Assistant 会尝试重新连接。
3. [向我们的社区寻求帮助](/home-assistant/help/)。

## 卡在“正在准备 Home Assistant”

### 症状

您正在进行引导设置流程，但该过程似乎卡在了 **Preparing Home Assistant**（正在准备 Home Assistant）这一步。

### 解决方法

1. 选择 **Show details**（显示详细信息）以查看日志文件。
   - 日志文件可能会提供有关当前状态的更多信息。
2. 确保您的网络可以访问互联网。
     - 首次启动时，将进行时间同步。请确保您的网络允许 NTP。
     - 首次启动时，Home Assistant 会完成安装。它需要访问以下 URL：
       - version.home-assistant.io：获取新版本信息。
       - github.com：更新 Home Assistant 应用商店的元数据。
       - ghcr.io：GitHub 容器镜像仓库，用于获取新的 Home Assistant 更新。
3. 更改网络环境后，请等待几分钟。Home Assistant 会尝试重新连接。
4. [向我们的社区寻求帮助](/home-assistant/help/)。
