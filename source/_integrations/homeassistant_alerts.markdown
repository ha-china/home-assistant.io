---
description: Home Assistant Alerts 会通知您 Home Assistant 团队发布的、影响您系统的警报。
ha_release: 2022.8
ha_domain: homeassistant_alerts
---

**Home Assistant Alerts** {% term integration %} 集成将
[Home Assistant Alerts](https://alerts.home-assistant.io) 网站集成到
您的 Home Assistant 实例中。

此集成会获取 Home Assistant 团队发布的警报，如果发现影响您系统的警报，
会在 [Home Assistant 修复](/home-assistant/integrations/repairs/)
仪表盘中显示。

## 配置

此集成默认启用，除非您从 {% term "`configuration.yaml`" %} 文件中禁用或移除了
[`default_config:`](/home-assistant/integrations/default_config/) 行。
如果是这种情况，以下示例展示了如何手动启用此集成：

```yaml
# Example configuration.yaml entry
homeassistant_alerts:
```
