---
description: 如何在 Home Assistant 中集成 CPU 速度的说明。
ha_release: pre 0.7
ha_domain: cpuspeed
---

**CPU 速度** {% term integration %} 允许您监控当前的 CPU 速度。

{% include integrations/config_flow.md %}

## 已知问题与限制

并非所有 CPU 都受支持。例如，某些 [ARM CPU](https://github.com/workhorsy/py-cpuinfo/#cpu-support) 已知无法与此集成配合使用。
