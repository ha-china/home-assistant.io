---
description: 将 Azure DevOps 与 Home Assistant 集成的说明。
ha_release: 0.114
ha_domain: azure_devops
---

**Azure DevOps** {% term integration %}（集成）允许您在 Home Assistant 中控制和监控您的 Azure DevOps 实例。

{% include integrations/config_flow.md %}

## 传感器

此集成为 Azure DevOps 提供一个传感器：

- 最新构建 - 最新构建的构建编号。
- 最新构建 ID - 最新构建的 ID。
- 最新构建原因 - 触发构建的原因。
- 最新构建结果 - 构建结果。
- 最新构建源分支 - 源 git 分支。
- 最新构建源版本 - 这是版本，即如果设置了标签则为标签，否则为提交。
- 最新构建状态 - 构建状态。
- 最新构建排队时间 - 最新构建排队了多长时间。
- 最新构建开始时间 - 最新构建实际开始的时间。
- 最新构建完成时间 - 最新构建完成的时间。
- 最新构建 URL - 指向最新构建的 URL。
- 工作项数量 - 项目中每种工作项类型和状态的工作项数量。
