---
description: 有关如何将 Firefly III 与 Home Assistant 集成的说明。
ha_release: '2025.11'
ha_domain: firefly_iii
---

**Firefly III** {% term integration %} 集成用作 [Firefly III API](https://api-docs.firefly-iii.org/) 的接口。
Firefly III 是一款免费的开源个人财务管理工具。它包含完整的交易管理系统、预算、分类和报告。你可以通过 Firefly III 提供的多种方式轻松导入交易。它甚至包含一个规则引擎，可帮助自动化并整理你的记账。

## 前提条件

在 Home Assistant 中配置 Firefly III 之前，你需要准备以下几项：

- 已安装 Firefly III，并拥有一个具有管理员权限的用户
- 一个访问令牌（access token）。

按照以下步骤创建 Firefly III 个人访问令牌（Personal Access Token）：

1. 登录你的 Firefly III 实例。
2. 要创建访问令牌，请按照 [Firefly III 文档](https://docs.firefly-iii.org/how-to/firefly-iii/features/api/#personal-access-tokens)中的步骤操作。
3. 复制生成的访问令牌并将其保存在安全的地方，后续步骤中会用到它。

{% include integrations/config_flow.md %}

## 支持的功能

目前 Home Assistant 支持以下设备类型：

- 传感器（sensor） - 用于监控账户、分类及其余额。

## 数据更新

该集成每 5 分钟{% term polling polls %}一次 Firefly III 服务器。

## 移除集成

此集成遵循标准的集成移除流程。

{% include integrations/remove_device_service.md %}

移除集成后，建议删除 Firefly III 访问令牌。
