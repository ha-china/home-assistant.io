---
description: 将 Radarr 传感器与 Home Assistant 集成的说明
ha_release: 0.47
ha_domain: radarr
---

**Radarr** {% term integration %} 会从指定的 [Radarr](https://radarr.video/) 实例拉取数据。
您的 API 密钥可以在 Radarr Web UI 的 Settings > General 中找到。

{% include integrations/config_flow.md %}

## 集成实体

### 二进制传感器（binary sensor）

- **Health**：显示 Radarr 实例是否健康。如果 Radarr 无法与任何已启用的下载客户端通信，或者没有可用于 RSS 订阅或搜索的索引器，则判定存在问题。

### 日历

还会创建一个 {% term calendar %} 实体，用于指示发布日期和发布类型，例如影院（Cinemas）、数字（Digital）或实体（Physical）。

会创建一个日历实体，用于指示发布日期和发布类型，例如影院（Cinemas）、数字（Digital）或实体（Physical）。

### 传感器

- **Disk space**：显示 Radarr 可用的磁盘空间（以 GB 为单位）。会为 Radarr 中配置的每个存储路径创建一个单独的传感器（例如：`sensor.radarr_disk_space_movies`）。
- **Movies**：显示 Radarr 数据库中的电影数量。（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）
- **Queue**：下载队列中的电影数量。（默认禁用）
- **Start time**：Radarr 上次重启的时间。（默认禁用）

{% include integrations/actions.md %}
