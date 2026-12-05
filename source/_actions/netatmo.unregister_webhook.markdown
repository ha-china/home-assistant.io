---
title: "取消注册 webhook"
action: netatmo.unregister_webhook
domain: netatmo
description: "手动从 Netatmo 后端取消注册 Netatmo webhook。"
related_actions:
  - netatmo.register_webhook
---

使用此动作可手动从 Netatmo 后端取消注册 Netatmo webhook。这将使 Netatmo 停止向 Home Assistant 推送即时事件，直到您重新注册 webhook。

{% include actions/ui_header.md %}

要从自动化或脚本中取消注册 webhook：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或者选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Netatmo: Unregister webhook**。
6. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

此动作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `netatmo.unregister_webhook`。一个基本示例如下：

{% example %}
action: |
  action: netatmo.unregister_webhook
{% endexample %}

这将从 Netatmo 后端取消注册 webhook。

## 了解更多

- 在 webhook 取消注册期间，依赖即时事件的设备响应会变慢，因为它们的更新改为通过常规轮询获取。
- 再次使用 **Register webhook** 动作即可恢复即时事件。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
