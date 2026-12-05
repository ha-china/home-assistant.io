---
description: 关于如何设置 Everything but the Kitchen Sink 集成的说明
ha_release: 2023.2
ha_domain: kitchen_sink
related:
  - docs: /docs/configuration/
    title: 配置文件
---

**Kitchen Sink** {% term integration %} 集成包含各种杂项功能的演示。

它设置了一个演示环境，包含那些晦涩难懂或代表错误行为的功能，因此不希望出现在 `demo` 集成中。

要在 Home Assistant 中启用 `kitchen_sink` {% term integration %} 集成，请将以下部分添加到您的 {% term "`configuration.yaml`" %} 文件中。
{% include integrations/restart_ha_after_config_inclusion.md %}

```yaml
# Example configuration.yaml entry

kitchen_sink:
```
