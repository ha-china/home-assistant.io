---
title: "获取账户"
action: mastodon.get_account
domain: mastodon
response: required
description: "获取 Mastodon 账户的信息。"
related_actions:
  - mastodon.post
  - mastodon.mute_account
  - mastodon.unmute_account
  - mastodon.update_profile
---

**Mastodon: Get account** 动作会查找一个 Mastodon 账户并返回其详细信息，例如显示名称、关注者数量和帖子数量。

当您想对所关注账户的变化做出反应时，这个动作非常实用，例如在仪表盘上显示关注者数量，或在账户发布新帖子时触发自动化。它只返回与您的实例联合（federated）的账户。

{% include actions/ui_header.md %}

要在自动化或脚本中获取账户信息：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Mastodon: Get account**。
6. 选择要使用的 **Mastodon 实例**，并输入要查找的 **账户名称**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Mastodon instance:
  description: 用于查找账户的 Mastodon 实例。
  required: true
Account name:
  description: Mastodon 账户用户名，格式为 `@user@instance`。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `mastodon.get_account`。请将结果存储在响应变量中，以便在后续步骤中使用：

{% example %}
action: |
  action: mastodon.get_account
  data:
    config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
    account_name: "@account@instance.online"
  response_variable: account_details
{% endexample %}

要找到 `config_entry_id`，请前往 {% my tools_actions title="**设置** > **工具** > **动作**" %}，选择此动作，选择您的 Mastodon 实例，然后切换到 YAML 模式。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要使用的 Mastodon 配置条目的 ID。
  required: true
  type: string
account_name:
  description: >
    Mastodon 账户用户名，格式为 `@user@instance`。
  required: true
  type: string
{% endoptions_yaml %}

## 响应数据

{% include actions/response.md %}

响应包含一个带有账户详细信息的 `account` 映射。有用的字段包括：

- `display_name`: 个人资料上显示的显示名称。
- `username`: 账户用户名。
- `followers_count`: 关注此账户的账户数量。
- `following_count`: 此账户关注的账户数量。
- `statuses_count`: 该账户发布的帖子总数。
- `last_status_at`: 最后一篇帖子的发布日期。
- `note`: 账户简介。
- `url`: 账户个人资料的公开 URL。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
