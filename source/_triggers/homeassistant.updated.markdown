---
title: "Home Assistant 已更新"
trigger: homeassistant.updated
domain: homeassistant
description: "在 Home Assistant 以与之前不同的版本启动后触发一次。"
related_triggers:
  - homeassistant
  - homeassistant.restart_required
---

**Home Assistant 已更新**触发器会在 Home Assistant 以与之前不同的版本启动后触发一次，而不仅仅是在更新之后。它在正常重启时不会触发。

可以使用它在更新后执行某些操作，例如，发送一条包含更新前后版本的通知，或者重新加载需要新版本的内容。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开一个现有的自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Home Assistant updated**。
5. 选择 **Save**。

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `homeassistant.updated`。它没有任何选项：

{% example %}
trigger: |
  trigger: homeassistant.updated
{% endexample %}

## 触发器变量

当触发器响应时，`trigger` 变量包含以下数据：

- `trigger.from_version`：Home Assistant 之前运行的版本。
- `trigger.to_version`：Home Assistant 现在运行的版本。

关于所有触发器都包含的数据，请参阅[模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#properties-of-all-triggers)。

## 了解更多

- 该触发器在 Home Assistant 完成启动后触发，每次版本变更仅触发一次。
- 降级（例如，在恢复较旧的备份之后）也算作版本变更。
- 自动化必须在 Home Assistant 启动时处于开启状态。如果你在之后才创建或开启自动化，触发器要到下一次更新时才会触发。
- 要在 Home Assistant 每次启动时（而不仅仅是在更新后）运行自动化，请使用带有 **Start** 的 [Home Assistant](/home-assistant/triggers/homeassistant/) 触发器。

{% include triggers/try_it.md %}

此触发器没有可更改的目标实体。要测试它，请在下一次 Home Assistant 版本变更之前保存并开启自动化。正常重启不会触发它，并且 **Run actions** 不会提供通知示例中使用的版本变量。

{% include triggers/more_examples.md %}

### 自动化：更新后发送通知

- **触发器**：Home Assistant updated
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)
  - **消息**：`Home Assistant updated from {{ trigger.from_version }} to {{ trigger.to_version }}.`

{% details "YAML example for an update notification" %}

{% example %}
automation: |
  alias: "Notify after a Home Assistant update"
  triggers:
    - trigger: homeassistant.updated
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Home Assistant updated from {{ trigger.from_version }} to {{ trigger.to_version }}."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
