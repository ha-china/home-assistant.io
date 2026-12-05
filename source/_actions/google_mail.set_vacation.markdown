---
title: "设置休假自动回复"
action: google_mail.set_vacation
domain: google_mail
description: "为 Google Mail 账户设置休假自动回复。"
---

使用此动作（action）为您的 Google Mail 账户设置休假自动回复。您可以设置自动回复的主题和内容，选择开始和结束时间，并限制哪些人可以收到回复。

这在自动化（automation）中非常实用，例如在休假日历事件开始时开启外出自动回复，并在您返回后将其关闭。

{% include actions/ui_header.md %}

要在自动化或脚本（script）中设置休假自动回复：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器（trigger）。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 选择您想要控制的对象。在 **By target** 下（参见[目标（Targets）](#targets)），选择您的 Google Mail 账户。
6. 在该目标显示的动作中，在 **Google Mail** 下，选择 **Set vacation**。
7. 打开 **Enabled** 并输入 **Message**。您还可以选择设置 **Title**、**Start** 和 **End** 日期以及其他选项。
8. 选择 **Save**。

### 界面中的选项

{% options_ui %}
Enabled:
  description: 打开此项以开始休假自动回复，或关闭以结束。
  required: true
Message:
  description: 自动回复邮件的正文。
  required: true
Title:
  description: 自动回复邮件的主题。
  required: false
Plain text:
  description: 选择以纯文本还是 HTML 格式发送消息。
  required: false
Restrict to contacts:
  description: 将自动回复限制为仅发送给您的联系人。
  required: false
Restrict to domain:
  description: 将自动回复限制为仅发送给您的域。这仅影响 Google Workspace 账户。
  required: false
Start:
  description: 休假的第一天。
  required: false
End:
  description: 休假的最后一天。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `google_mail.set_vacation`。一个基本示例如下：

{% example %}
action: |
  action: google_mail.set_vacation
  target:
    entity_id: sensor.example_gmail_com_vacation_end_date
  data:
    enabled: true
    title: "On vacation"
    message: "I am on vacation and will reply when I am back."
{% endexample %}

这将以给定的主题和内容开启休假自动回复。

### YAML 中的选项

{% options_yaml %}
enabled:
  description: >
    打开此项以开始休假自动回复，或关闭以结束。
  required: true
  type: boolean
  default: true
message:
  description: >
    自动回复邮件的正文。
  required: true
  type: string
title:
  description: >
    自动回复邮件的主题。
  required: false
  type: string
plain_text:
  description: >
    选择以纯文本还是 HTML 格式发送消息。
  required: false
  type: boolean
  default: true
restrict_contacts:
  description: >
    将自动回复限制为仅发送给您的联系人。
  required: false
  type: boolean
  default: false
restrict_domain:
  description: >
    将自动回复限制为仅发送给您的域。这仅影响
    Google Workspace 账户。
  required: false
  type: boolean
  default: false
start:
  description: >
    休假的第一天。
  required: false
  type: string
end:
  description: >
    休假的最后一天。
  required: false
  type: string
{% endoptions_yaml %}

{% include actions/targets.md entity_type="Google Mail entity" example="sensor.example_gmail_com_vacation_end_date" %}

## 须知

- 要结束休假自动回复，请再次调用此动作并将 **Enabled** 关闭。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
