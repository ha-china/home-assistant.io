---
title: "屏蔽账号"
action: mastodon.mute_account
domain: mastodon
description: "屏蔽一个 Mastodon 账号。"
related_actions:
  - mastodon.unmute_account
  - mastodon.get_account
  - mastodon.post
  - mastodon.update_profile
---

**Mastodon: Mute account** 动作会屏蔽（mute）你关注的一个账号，使其帖子不再出现在你的时间线中。

当你想暂时让时间线安静下来时，这个功能非常实用，例如在度假期间屏蔽一个更新频繁的新闻账号，回来后再取消屏蔽。你可以无限期屏蔽，也可以设置一段时长。

{% include actions/ui_header.md %}

要在自动化或脚本中屏蔽一个账号：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或者选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当…时** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Mastodon: Mute account**。
6. 选择要使用的 **Mastodon 实例**，并输入要屏蔽的 **账号名称**。可选设置 **时长** 以及是否 **隐藏通知**。
7. 选择 **保存**。

此动作不支持目标。在用户界面中，系统不会提示你选择区域、设备、实体或标签。

### 用户界面中的选项

{% options_ui %}
Mastodon instance:
  description: 要在其上屏蔽此账号的 Mastodon 实例。
  required: true
Account name:
  description: 要屏蔽的 Mastodon 账号用户名，格式为 `@user@instance`。
  required: true
Duration:
  description: 屏蔽该账号的时长。如果省略，则无限期屏蔽。
  required: false
Hide notifications:
  description: 在该账号被屏蔽期间隐藏来自它的通知。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `mastodon.mute_account`。一个基本示例如下：

{% example %}
action: |
  action: mastodon.mute_account
  data:
    config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
    account_name: "@account@instance.online"
{% endexample %}

要找到 `config_entry_id`，请前往 {% my tools_actions title="**设置** > **工具** > **动作**" %}，选择此动作，选择你的 Mastodon 实例，然后切换到 YAML 模式。

### YAML 中的选项

{% options_yaml %}
config_entry_id:
  description: >
    要使用的 Mastodon 配置条目的 ID。
  required: true
  type: string
account_name:
  description: >
    要屏蔽的 Mastodon 账号用户名，格式为 `@user@instance`。
  required: true
  type: string
duration:
  description: >
    屏蔽该账号的时长。如果省略，则无限期屏蔽。
  required: false
  type: time
hide_notifications:
  description: >
    在该账号被屏蔽期间隐藏来自它的通知。
  required: false
  type: boolean
  default: true
{% endoptions_yaml %}

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在你外出时屏蔽一个账号

此自动化会查找你日历中的事件，并在事件进行期间屏蔽指定账号，事件结束后再取消屏蔽。

- **触发器**：日历事件开始或结束
- **动作**：Mastodon: Mute account，或 Mastodon: Unmute account

{% details "YAML example for muting an account during a calendar event" %}

{% example %}
automation: |
  alias: "Mute a Mastodon account during an event"
  triggers:
    - trigger: calendar.event_started
      target:
        entity_id: calendar.holiday
      id: "start"
    - trigger: calendar.event_ended
      target:
        entity_id: calendar.holiday
      id: "end"
  actions:
    - choose:
        - conditions:
            - condition: trigger
              id: "start"
          sequence:
            - action: mastodon.mute_account
              data:
                config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
                account_name: "@commute-news@mytown.online"
        - conditions:
            - condition: trigger
              id: "end"
          sequence:
            - action: mastodon.unmute_account
              data:
                config_entry_id: 6b4be47a1fa7c3764f14cf756dc9899d
                account_name: "@commute-news@mytown.online"
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
