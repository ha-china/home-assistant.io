---
description: 在 Home Assistant 中设置 Discogs 传感器的说明。
ha_release: 0.61
ha_domain: discogs
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Discogs** {% term integration %} 集成允许您查看 [Discogs](https://www.discogs.com) 收藏中当前唱片数量。

## 前提条件

您需要一个来自 Discogs 账户的个人访问令牌。您可以在个人资料的 [开发者设置](https://www.discogs.com/settings/developers) 中生成一个。

{% include integrations/config_flow.md %}

{% configuration_basic %}
Token:
  description: 您在 Discogs 开发者设置中的个人访问令牌。
{% endconfiguration_basic %}

## 传感器

此集成会创建以下传感器：

- **Collection（收藏）**：您收藏中的唱片数量。
- **Wantlist（想要列表）**：您想要列表中的唱片数量。
- **Random record（随机唱片）**：从您的收藏中随机选择的一张唱片，包括艺术家、标题、厂牌、目录编号、格式、封面图片和发行年份等详细信息。每次更新时都会随机挑选一张新唱片。

每个传感器都会将您的 Discogs 用户名作为 `identity` 状态属性公开。

## 数据更新

**Discogs** 集成每 10 分钟{% term polling polls %}一次 Discogs API。

## YAML 配置

不推荐再通过 YAML 配置 Discogs。如果您的 {% term "`configuration.yaml`" %} 文件中已有 `discogs` 条目，Home Assistant 会使用其 `token` 和 `name` 值自动将其导入为配置条目。导入过程中不会使用 `monitored_conditions`，并且导入始终会创建上述列出的全部三个传感器。`name` 值将成为导入的配置条目的标题，而不是实体名称前缀。此集成的 YAML 支持将在未来的 Home Assistant 版本中移除，因此在导入后，请从您的 `configuration.yaml` 文件中删除 `discogs` 配置块。

## 移除集成

此集成遵循标准的集成移除流程，无需额外步骤。

{% include integrations/remove_device_service.md %}
