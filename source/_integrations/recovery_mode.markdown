---
description: 当配置无法加载时，Home Assistant 如何以恢复模式启动。
ha_release: 0.105
ha_domain: recovery_mode
related:
  - docs: /docs/troubleshooting_general/
    title: 常规故障排除
  - docs: /docs/configuration/troubleshooting/#debug-logs-and-diagnostics
    title: 调试日志和诊断
---

**恢复模式（Recovery mode）**{% term integration %}是一个内部集成，在极少数情况下，当某些意外情况导致 Home Assistant 无法正常启动时，它会自动激活。它是一道安全网。Home Assistant 的设计使其能够在无需恢复模式的情况下处理更新、配置更改和日常运行，因此在实际使用中，您几乎不太可能见到它。

当需要时，恢复模式会为您提供一个精简但可正常工作的 Home Assistant，让您可以排查并修复问题，而无需直接编辑磁盘上的文件。

您无需安装或配置此集成。Home Assistant 会在需要时自动为您启动它。

{% important %}
恢复模式不会删除、重置或修改您的配置、{% term entities %}或历史记录。您的数据是安全的。恢复模式仅以最小的一组{% term integrations %}启动，以便您可以访问 UI 并修复出现的问题。
{% endimportant %}

## Home Assistant 何时以恢复模式启动

恢复模式很少被用到。只有当某些意外情况导致无法正常启动时，Home Assistant 才会回退到恢复模式，例如：

- {% term "`configuration.yaml`" %} 文件因 YAML 语法错误而无法解析。
- 手动编辑的配置文件包含已失效的选项。
- 一个或多个核心{% term integrations %}（如前端）由于意外的环境问题而无法加载。
- 配置存储损坏，例如在突然断电之后。

当恢复模式处于活动状态时，Home Assistant 仅加载一组最小的系统{% term integrations %}（如前端、备份和云），并跳过所有用户配置的{% term integrations %}。当您登录时，会在仪表盘上看到一条 **Recovery Mode**（恢复模式）通知。

## 处于恢复模式时该怎么做

1. 打开 {% my logs title="**Settings** > **System** > **Logs" %}，查找导致问题的错误。日志条目通常会指向 {% term "`configuration.yaml`" %} 中的确切行，或指出加载失败的{% term integration %}。
2. 修复报告的问题。这通常意味着：
   - 修正 {% term "`configuration.yaml`" %} 中的 YAML 语法错误。
   - 删除或更新已更改的配置选项。如果问题是在更新后出现的，请查看最近版本的[不向后兼容的更改](/home-assistant/blog/categories/core/)。
   - 恢复问题出现之前的[备份](/home-assistant/integrations/backup/)。
3. 从 {% my general title="**Settings** > **System**" %} 中选择 **Restart Home Assistant** 重启 Home Assistant，或者重启您的主机。
4. 如果 Home Assistant 正常启动，则问题已解决。如果恢复模式再次激活，则说明根本问题仍然存在。请再次查看日志以获取当前的错误。

{% tip %}
如果您不确定如何修复该错误，可以复制相关的日志行，并在 [Home Assistant 社区论坛](https://community.home-assistant.io/)中搜索。许多恢复模式错误，尤其是更新后出现的错误，已被其他用户报告并解决。
{% endtip %}

## 常见原因

当恢复模式确实发生时，以下是最常见的原因：

- **YAML 语法错误**：{% term "`configuration.yaml`" %} 或任何被包含的 YAML 文件中存在错误的缩进、缺少冒号或引号不匹配。
- **缺少被包含的文件**：{% term "`configuration.yaml`" %} 中的 `!include` 引用指向一个已不存在的文件。
- **更新后的不向后兼容更改**：某个手动配置的选项在某个版本中被更改或移除。请查看您升级到版本的发行说明中的[不向后兼容的更改](/home-assistant/blog/categories/core/)部分。
- **配置存储损坏**：可能在写入过程中突然断电后发生。

## 已知的限制

- 在恢复模式下，您的{% term integrations %}、{% term devices %}、{% term automations %}和{% term "scripts" %}均未激活。恢复模式仅用于修复问题，而不是用于继续运行 Home Assistant。
- 一旦 Home Assistant 再次正常启动，恢复模式通知就会消失。
