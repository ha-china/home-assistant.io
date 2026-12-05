---
title: "取消静音账户"
action: mastodon.unmute_account
domain: mastodon
description: "取消静音一个 Mastodon 账户。"
related_actions:
  - mastodon.mute_account
  - mastodon.get_account
  - mastodon.post
  - mastodon.update_profile
---

**Mastodon: 取消静音账户**动作会取消静音你之前静音的账户，使其帖子重新出现在你的时间线中。

这在自动化结束时非常实用，例如在静音账户一段时间后，当你度假归来时取消静音一个新闻账户。

{% include actions/ui_header.md %}

要从自动化或脚本中取消静音账户：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Mastodon: 取消静音账户**。
6. 选择要使用的 **Mastodon 实例**，并输入要取消静音的 **账户名称**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Mastodon instance:
  description: 要在其上取消静音此账户的 Mastodon 实例。
  required: true
Account name:
  description: 要取消静音的 Mastodon 账户用户名，格式为 `@user@instance`。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `mastodon.unmute_account`。一个基本示例如下：

{% example %}
action: |
  action: mastodon.unmute_account
  data:
    config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
    account_name: "@account@instance.online"
{% endexample %}

要查找 `config_entry_id`，请前往 {% my tools_actions title="**设置** > **工具** > **动作**" %}，选择此动作，选择你的 Mastodon 实例，然后切换到 YAML 模式。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要使用的 Mastodon 配置条目的 ID。
  required: true
  type: string
account_name:
  description: >
    要取消静音的 Mastodon 账户用户名，格式为 `@user@instance`。
  required: true
  type: string
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
