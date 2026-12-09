---
description: System Health 集成将报告系统信息，并允许您运行系统诊断。
ha_release: 0.87
ha_domain: system_health
---

**System Health**（系统健康）{% term integration %} 提供了一个 API，用于提供系统及其组件的信息。它还允许您运行诊断工具来排查问题。

这些数据可以在 {% my repairs title="**设置** > **系统** > **修复**" %} 中查看。从右上角的三个点 {% icon "mdi:dots-vertical" %} 菜单中，选择 **系统信息**。

{% my system_health badge %}

数据包括有关您的系统架构、操作系统及版本、Home Assistant 安装类型和版本、Python 版本、前端版本、您拥有的[仪表盘](/home-assistant/dashboards/dashboards/)和[视图](/home-assistant/dashboards/views/)数量等更多信息。

此集成默认启用，除非您已从配置中禁用或移除了 [`default_config:`](/home-assistant/integrations/default_config/) 行。如果是这种情况，以下示例展示了如何手动启用此集成：

```yaml
# Example configuration.yaml entry
system_health:
```
