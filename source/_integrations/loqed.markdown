---
description: 有关如何集成 LOQED Touch 智能锁的说明
ha_release: 2023.7
ha_domain: loqed
---

将您的 [LOQED Touch 智能锁](https://www.loqed.com)与 Home Assistant 集成。锁具会立即将锁状态变化通知 Home Assistant，您也可以自行更改锁的状态。

## 功能

此集成支持：

- 实时发送锁的状态变化（打开、解锁、上锁）
- 更改锁的状态（打开、解锁、上锁）。
  - 仅当您的锁在门外侧装有固定旋钮时，才能使用“打开”锁状态。如果没有（即门外侧是可以按下的把手），此命令将表现为发送了解锁命令。

## 前提条件

在 [LOQED 个人访问令牌网站](https://integrations.loqed.com/personal-access-tokens)上，请按照以下步骤操作：

{% details "Generate access token" %}

1. 使用您的 LOQED App 电子邮件地址登录（您需要是管理员）。
2. 选择 **Create**。
3. 为您的个人访问令牌命名（之后不会再用到，但建议使用类似“Home Assistant”的名称，以便识别它是被 Home Assistant 使用的）。
4. 选择 **Save**。
5. 将访问令牌保存在便于复制/粘贴的地方，因为您在后续步骤中会用到它（且它只会显示一次）。注意：您可以使用此令牌设置多把锁。
   {% enddetails %}

{% include integrations/config_flow.md %}

{% configuration_basic %}
API token:
  description: "您在上一步中创建的 LOQED 个人访问令牌。您可以将同一令牌用于多把锁。"
Lock:
  description: "要添加的锁。仅当您的 LOQED 账户中包含多把锁时，才会在手动设置时询问此项。只有一把锁时，会自动选择。"
{% endconfiguration_basic %}

当您的 Home Assistant 与锁处于同一网络时，Home Assistant 应会自动检测到您的锁。在这种情况下，配置集成时只需提供 API 令牌。

如果由于某些原因未自动检测到锁，您也可以手动设置。在这种情况下，您需要提供上一步中的 API 令牌。如果您的 LOQED 账户中包含多把锁，则需要从列表中选择要添加的锁。

## 动作

有关锁可用的动作，请参阅默认的[锁集成页面](/home-assistant/integrations/lock/)。

## 移除集成

此集成遵循标准的集成移除流程。移除它也会移除 Home Assistant 在您的锁上注册的 webhook。

{% include integrations/remove_device_service.md %}

移除集成后，您还可以删除为其创建的个人访问令牌。如果您在 Home Assistant 中将同一令牌用于其他锁，请保留它，直到您已移除所有使用该令牌的锁。

在 [LOQED 个人访问令牌网站](https://integrations.loqed.com/personal-access-tokens)上，按照以下步骤操作：

1. 使用您的 LOQED App 电子邮件地址登录（您需要是管理员）。
2. 在创建此集成时使用的个人访问令牌旁边选择 **delete**。
