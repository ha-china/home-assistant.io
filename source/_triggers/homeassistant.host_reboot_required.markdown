---
title: "需要重启主机"
trigger: homeassistant.host_reboot_required
domain: homeassistant
description: "当主机需要重启以应用已安装的更新或更改的设置时触发。"
related_triggers:
  - homeassistant.restart_required
---

当 Home Assistant 运行所在的系统需要重启时，**需要重启主机**（Host reboot required）触发器就会触发，例如在 Home Assistant OS 更新之后。此触发器仅在 Home Assistant OS 上可用。

使用它可以在不打开 Home Assistant 的情况下了解这一情况，例如向手机发送通知，以便您在合适的时间重启。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 在搜索框中搜索并选择 **Host reboot required**。
5. 选择 **Save**。

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `homeassistant.host_reboot_required`。它没有任何选项：

{% example %}
trigger: |
  trigger: homeassistant.host_reboot_required
{% endexample %}

## 背景知识

- 此触发器仅在 Home Assistant OS 上触发。在其他安装类型上，Home Assistant 不管理主机，因此永远不需要重启。
- 重启会一直保持待处理状态，直到主机重启为止，即使在此期间您重启了 Home Assistant 也是如此。
- 如果在自动化开启时重启已经处于待处理状态，触发器不会为此触发。要检查是否有待处理的重启，请使用[需要重启主机](/home-assistant/conditions/homeassistant.host_reboot_required/)条件。
- 重启也会重启 Home Assistant，因此待处理的重启也会处理待处理的[重启](/home-assistant/triggers/homeassistant.restart_required/)。

{% include triggers/try_it.md %}

此触发器没有可以更改的目标实体。要测试它，请等待下一次需要重启的更新，或者在构建自动化的其余部分时，暂时切换到您可以控制的触发器。

{% include triggers/more_examples.md %}

### 自动化：需要重启时通知

当主机需要重启时，发送一条通知。

- **触发器**：Host reboot required
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "YAML example for a reboot notification" %}

{% example %}
automation: |
  alias: "Notify when a reboot is needed"
  triggers:
    - trigger: homeassistant.host_reboot_required
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The Home Assistant host needs a reboot."
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
