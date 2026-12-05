---
description: 将 FiveM 服务器集成到 Home Assistant 的说明。
ha_release: 2022.3
ha_domain: fivem
---

FiveM 允许玩家与其他玩家在线游玩 [Rockstar Games](https://www.rockstargames.com) 的游戏 [Grand Theft Auto V](https://www.rockstargames.com/V)。FiveM 增加了对自定义资源的支持。FiveM 集成让您可以在 Home Assistant 中从 FiveM 服务器获取信息。

{% include integrations/config_flow.md %}

## 二进制传感器

该集成为来自 FiveM 服务器的以下信息提供二进制传感器：

- 连接状态

## 传感器

该集成为来自 FiveM 服务器的以下信息提供传感器：

- 在线玩家数量（玩家名称可在状态属性中查看）
- 最大玩家数量
- 资源数量（资源名称可在状态属性中查看）
