---
title: "注册 webhook"
action: netatmo.register_webhook
domain: netatmo
description: "手动向 Netatmo 后端注册 Netatmo webhook。"
related_actions:
  - netatmo.unregister_webhook
---

使用此动作手动向 Netatmo 后端注册 Netatmo webhook。该 webhook 可让 Netatmo 向 Home Assistant 推送即时事件。Home Assistant 通常会自动为您注册，因此只有在连接出现问题时才需要使用此动作来恢复。

{% include actions/ui_header.md %}

要从自动化或脚本中注册 webhook：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有的自动化或脚本，或选择 **Create automation** > **Create new automation**。
3. 如果您正在创建新的自动化，请在 **When** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **Then do** 部分，选择 **Add action**。
5. 在搜索框中搜索并选择 **Netatmo: Register webhook**。
6. 选择 **Save**。

此动作不支持目标。在用户界面中，系统不会提示您选择区域、设备、实体或标签。

### 用户界面中的选项

此动作在用户界面中没有其他选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `netatmo.register_webhook`。一个基本示例如下：

{% example %}
action: |
  action: netatmo.register_webhook
{% endexample %}

这会向 Netatmo 后端注册 webhook。

## 注意事项

- Home Assistant 会自动注册 webhook。仅当出现连接问题（例如事件停止到达）时，才使用此动作进行恢复。
- 该 webhook 需要您的 Home Assistant 实例能够从互联网访问。更多详情，请参阅 [Netatmo 集成文档](/home-assistant/integrations/netatmo/)。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
