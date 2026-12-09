---
description: 将 Pterodactyl 服务器集成到 Home Assistant 的说明。
ha_release: 2025.4
ha_domain: pterodactyl
---

[Pterodactyl](https://www.pterodactyl.io) 是一个游戏服务器管理面板，旨在简化游戏服务器的管理。它提供了用户友好的界面，允许用户通过单个仪表盘管理多个游戏服务器，支持 Minecraft 等热门游戏。其主要功能包括直观的基于 Web 的控制面板、自动化服务器安装、实时服务器监控、计划备份等。每个游戏服务器都运行在隔离的 Docker 容器中，确保安全性和稳定性。

Pterodactyl {% term integration %}（集成）允许您从 Home Assistant 监控和控制 Pterodactyl 服务器上的游戏服务器。

## 使用场景

- 检查您的游戏服务器是否正在运行。
- 跟踪 CPU、内存和磁盘等资源使用情况随时间的变化。
- 启动、停止或重启您的游戏服务器。

## 前提条件

要访问您的 Pterodactyl 服务器，需要一个账户 API 密钥。请按照以下步骤创建一个新的密钥：

1. 访问您的 **Pterodactyl Panel** 并使用您的用户账户登录。
2. 在主仪表盘中，选择右上角的您的**用户名**或**个人资料图标**，然后选择 **API Credentials**。
3. 输入一个**描述**以标识该密钥（例如，`Home Assistant`）。
4. 可选：指定**允许的 IP** 以限制该密钥的使用范围（留空表示允许所有 IP）。
5. 选择 **Create**。面板将生成并显示您的新账户 API 密钥。
6. 立即复制**账户 API 密钥**并妥善保存。离开该页面后您将无法再次查看它。

{% important %}
Pterodactyl 有两种不同类型的 API 密钥：账户（Account）密钥和应用程序（Application）密钥。不支持应用程序 API 密钥，需要使用如上所述的账户 API 密钥。
{% endimportant %}

{% include integrations/config_flow.md %}

在设置过程中，系统会提示您输入服务器的 **URL** 和**账户 API 密钥**。

{% configuration_basic %}
URL:
    description: "您的 Pterodactyl 服务器的 URL，包括协议（`http://` 或 `https://`）以及可选的端口号。例如：`http://192.168.0.123:8080`"
Account API key:
    description: "用于访问您的 Pterodactyl 服务器的账户 API 密钥（参见前提条件）。"
{% endconfiguration_basic %}

## 支持的功能

此集成为您的 Pterodactyl 服务器上的每个游戏服务器提供以下实体（entity）。

### 二进制传感器

- 状态：`Running` 或 `Not running`
- 已暂停：`On` 或 `Off`

### 按钮

- 启动服务器
- 停止服务器
- 重启服务器

还提供以下按钮，但[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)：

- 强制停止服务器

{% warning %}
使用**强制停止**将立即终止服务器，并可能导致游戏服务器文件损坏。
{% endwarning %}

{% note %}
当服务器被暂停时，所有按钮均不可用。
{% endnote %}

### 传感器

- CPU 利用率
- 内存使用量
- 磁盘使用量
- 运行时间

还提供以下传感器，但默认禁用：

- CPU 限制
- 内存限制
- 磁盘限制
- 网络入站
- 网络出站

## 数据更新

此集成每 60 秒{% term polling polls %}（轮询）一次您的 Pterodactyl 服务器上的每个游戏服务器。如果对某个游戏服务器的请求失败，所有游戏服务器的实体都将变为不可用，直到刷新成功。

## 移除集成

此集成遵循标准的集成移除流程，无需额外的步骤。

{% include integrations/remove_device_service.md %}
