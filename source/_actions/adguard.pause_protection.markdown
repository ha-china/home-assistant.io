---
title: "暂停保护"
action: adguard.pause_protection
domain: adguard
description: "在 AdGuard Home 中暂停保护一段指定的时间，之后 AdGuard Home 会重新启用保护。"
related_actions:
  - adguard.refresh
  - adguard.add_url
  - adguard.remove_url
  - adguard.enable_url
  - adguard.disable_url
---

**AdGuard Home: 暂停保护**动作会在设定的时间内关闭 AdGuard Home 保护。时间一到，AdGuard Home 会自动重新开启保护。

当某个网站或应用无法正常工作是因为 AdGuard Home 拦截了它所需的内容时，这个功能就很有用。例如，结账页面、电子邮件中的登录链接，或流媒体应用可能需要几分钟不被拦截的时间。暂停保护意味着您无需记住之后要重新开启。如果想在无时间限制的情况下关闭或开启保护，请改用**保护**开关。

{% include actions/ui_header.md %}

要在自动化或脚本中暂停保护：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择**创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在**当**部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在**然后执行**部分，选择**添加动作**。
5. 在搜索框中搜索并选择 **AdGuard Home: 暂停保护**。
6. 输入保护应保持暂停的**持续时间**。
7. 选择**保存**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。只有拥有管理员权限的用户才能运行此动作。

### 用户界面中的选项

{% options_ui %}
Duration:
  description: 暂停保护的时长。持续时间必须至少为 1 秒。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `adguard.pause_protection`。一个基本示例如下：

{% example %}
action: |
  action: adguard.pause_protection
  data:
    duration: "00:30:00"
{% endexample %}

这会将 AdGuard Home 保护暂停 30 分钟。

### YAML 中的选项

{% options_yaml %}
duration:
  description: >
    暂停保护的时长。持续时间必须至少为 1 秒。
    有关所有可接受格式的列表，请参阅
    [自动化和脚本中的持续时间](/home-assistant/docs/automation/durations/)。
  required: true
  type: [string, integer, map]
{% endoptions_yaml %}

## 了解更多

- 只有管理员才能运行此动作。
- 如果您在 Home Assistant 中设置了多个 AdGuard Home 实例，此动作会暂停所有实例上的保护。
- 在保护暂停期间，**保护**开关显示为关闭状态。当 AdGuard Home 恢复保护时，开关会在大约 10 秒内重新开启。
- 要在持续时间结束前恢复保护，请开启**保护**开关。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：通过仪表盘按钮暂停保护

当网站无法正常加载时，让家中的每个人都能快速暂停拦截 10 分钟。此示例使用按钮{% term helper %}，您需要单独创建它，然后可以将其添加到您的仪表盘中。

- **触发器**：状态改变
  - **实体**：暂停广告拦截按钮
- **动作**：AdGuard Home: 暂停保护
  - **持续时间**：00:10:00

{% details "通过按钮暂停保护的 YAML 示例" %}

{% example %}
automation: |
  alias: "Pause AdGuard Home protection from a button"
  triggers:
    - trigger: state
      entity_id: input_button.pause_ad_blocking
  actions:
    - action: adguard.pause_protection
      data:
        duration:
          minutes: 10
{% endexample %}

{% enddetails %}

### 自动化：暂停保护并发送通知

在保护暂停时，向您的手机发送通知，让您知道拦截已关闭以及何时恢复。此示例使用相同的用户创建的按钮辅助元素（helper）。

- **触发器**：状态改变
  - **实体**：暂停广告拦截按钮
- **动作**：AdGuard Home: 暂停保护
  - **持续时间**：00:15:00
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "暂停保护并发送通知的 YAML 示例" %}

{% example %}
automation: |
  alias: "Pause AdGuard Home protection and notify"
  triggers:
    - trigger: state
      entity_id: input_button.pause_ad_blocking
  actions:
    - action: adguard.pause_protection
      data:
        duration:
          minutes: 15
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: >
          AdGuard Home protection is paused for 15 minutes.
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
