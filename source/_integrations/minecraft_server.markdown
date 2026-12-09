---
description: 有关如何将 Minecraft 服务器集成到 Home Assistant 的说明。
ha_release: 0.106
ha_domain: minecraft_server
---

[Minecraft](https://www.minecraft.net/en-us) 是由 Mojang Studios 开发的一款沙盒视频游戏。Minecraft 服务器允许玩家通过互联网或局域网与其他玩家一起游戏。**Minecraft Server** 集成可让您在 Home Assistant 中从 Minecraft 服务器获取信息。它支持 **Legacy Java Edition**、**Java Edition** 和 **Bedrock Edition** 服务器。

## 使用场景

- 监控 Minecraft 服务器是否在线并正常响应。
- 跟踪玩家数量和服务器容量。
- 查看服务器运行的版本。
- 当服务器离线或玩家加入、离开时触发自动化。

## 前提条件

- Minecraft Java Edition 服务器必须是 beta 版本 1.8+ 或正式版本 1.0+。
- 正式版本 1.16+ 的 Minecraft Java Edition 服务器必须在服务器配置文件（`server.properties`）中将配置参数 `enable-status` 设置为 `true`。

{% include integrations/config_flow.md %}

在设置过程中，系统会提示您选择**服务器版本类型**并输入**服务器地址**。

### 服务器版本类型

**服务器版本类型**决定了从服务器获取状态信息时使用哪种协议。请从以下选项中选择一个：

- **Legacy Java Edition**：Java Edition beta 1.8 至正式版本 1.6.4
- **Java Edition**：Java Edition 正式版本 1.7+
- **Bedrock Edition**：所有 Bedrock Edition 版本

{% note %}
默认为 **Java Edition**。
{% endnote %}

### 服务器地址

**服务器地址**由主机名和端口组成，其中端口是可选的。对于 SRV 记录，端口会自动提取。对于其他情况，如果省略端口，则使用默认端口（Java Edition 为 25565，Bedrock Edition 为 19132）。以下是一些服务器地址示例：

- **SRV 记录**：`hypixel.net`
- **主机名**：`mc.hypixel.net:25565` 或 `mc.hypixel.net`
- **IP 地址**：`192.168.0.123:19132` 或 `192.168.0.123`

{% note %}
默认为 `localhost:25565`。
{% endnote %}

## 支持的功能

此集成提供以下实体。

### 二进制传感器

- **连接状态**

### 传感器

- **延迟**
- **版本**
- **协议版本**
- **在线玩家数量**
  - 如果可用，会在状态属性中包含玩家名称列表。请参阅[已知限制](#known-limitations)。
- **最大玩家数量**
- **世界消息 / 每日消息（MOTD）**

对于 Bedrock Edition 服务器，还提供以下传感器：

- **版本类型**
  - Minecraft Pocket Edition（MCPE）或 Minecraft Education Edition（MCEE）
- **游戏模式**
- **地图名称**

## 自动化示例

创建自动化的最简单方法是导入现成的蓝图，然后在 UI 中进行调整。以下示例涵盖了 Minecraft 服务器的常见警报和状态更新。

如果您想构建自定义自动化：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 选择**创建自动化**。
3. 选择一个触发器，例如**状态**或**数值状态**。
4. 选择相关的 Minecraft 服务器**实体**。
5. 添加您想要运行的任何**条件**和**动作**。

您也可以从蓝图开始，在导入后对其进行自定义。

### 离线警报

当您的 Minecraft 服务器在所选时长内保持离线时执行动作。
包含一个可编辑的默认动作，可以在 UI 中自定义或删除。

{% blueprint_example blueprint="minecraft_server/minecraft_server_offline_alert.yaml" %}

### 延迟警报

当 Minecraft 服务器的延迟在所选时长内超过所选阈值时执行动作。
包含一个可编辑的默认动作，可以在 UI 中自定义或删除。

{% blueprint_example blueprint="minecraft_server/minecraft_server_latency_alert.yaml" %}

### 玩家数量变化

当您的 Minecraft 服务器上在线玩家数量发生变化时执行动作。
包含一个可编辑的默认动作，可以在 UI 中自定义或删除。

{% blueprint_example blueprint="minecraft_server/minecraft_server_player_count_changed.yaml" %}

## 数据更新

此集成每 60 秒{% term polling "polling 轮询" %}一次已配置的 Minecraft 服务器，以刷新其状态信息。如果无法访问服务器，相关实体将变为不可用，连接状态传感器将关闭。

## 已知限制

- 玩家名称仅在正式版本 1.7.2+ 的 Java Edition 服务器上可用。

- 视服务器而定，玩家名称列表可能无法完整显示。某些服务器和插件会限制或完全隐藏此列表，甚至用虚假的玩家名称替换，以便在其中显示一些自定义消息。

- Bedrock Edition 服务器不支持 SRV 记录查询。

## 故障排除

### 服务器无法访问

#### 症状：“无法连接到服务器”或连接传感器保持关闭

在设置集成时，连接检查失败，或连接传感器保持关闭。

#### 描述

这通常意味着 Minecraft 服务器完全没有响应状态请求，或未按预期响应。

#### 解决方法

1. 确认所配置的主机名或 IP 地址以及端口是否正确。
2. 如果您使用主机名或 SRV 记录，请确认 DNS 解析正确。
3. 如果服务器位于另一个网络中，请检查防火墙和端口转发规则。
4. 对于正式版本 1.16+ 的 Java Edition 服务器，请确认在服务器配置文件（`server.properties`）中配置参数 `enable-status` 已设置为 `true`。

## 移除集成

此集成遵循标准的集成移除流程，无需执行额外步骤。

{% include integrations/remove_device_service.md %}
