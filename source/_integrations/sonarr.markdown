---
description: 将 Sonarr 与 Home Assistant 集成的说明。
ha_release: 0.34
ha_domain: sonarr
---

**Sonarr** {% term integration %} 集成会从指定的 [Sonarr](https://sonarr.tv/) 实例中获取数据。

{% include integrations/config_flow.md %}

{% configuration_basic %}
URL:
  description: 你的 Sonarr 实例的 URL，包括端口号和基础路径（如适用），例如 `http://localhost:8989` 或 `http://192.168.1.100:8989/sonarr`。
API Key:
  description: 你的 Sonarr API 密钥。要找到它，请打开 Sonarr 网页界面并前往 **Settings**（设置）> **General**（常规）。API 密钥列在 **Security**（安全）部分下。
{% endconfiguration_basic %}

## 日历

系统会创建一个 {% term calendar %} 实体，显示即将播出的剧集。每个事件的标题包含剧集名称、季数和集数以及单集标题，例如 `Bob's Burgers - S04E11 - Easy Com-mercial, Easy Go-mercial`。事件的时间根据单集的播出时间和剧集的时长来确定。

## 传感器

Sonarr 集成将添加以下传感器：

- **Upcoming（即将播出）**：即将播出的剧集数量。
- **Commands（命令）**：正在运行的命令数量。（[默认禁用](/home-assistant/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity)）
- **Disk space（磁盘空间）**：可用磁盘空间（以 GB 为单位）。（默认禁用）
- **Queue（队列）**：下载队列中的剧集数量。（默认禁用）
- **Shows（剧集）**：Sonarr 中的剧集数量。（默认禁用）
- **Wanted（缺失）**：仍缺失的剧集数量。（默认禁用）

这些传感器提供汇总计数。有关每个项目的详细信息（例如剧集详情或下载进度），请使用下文所述的相应 {% term actions %} 动作。

{% include integrations/actions.md %}
