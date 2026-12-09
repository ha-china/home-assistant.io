---
title: "需要重启"
trigger: homeassistant.restart_required
domain: homeassistant
description: "当 Home Assistant 需要重启以应用已安装的更新或更改的设置时触发。"
related_triggers:
  - homeassistant.host_reboot_required
---

当 Home Assistant 开始需要重启时，**需要重启**触发器就会触发，例如在您安装了自定义集成的更新之后，或更改了仅在重启后才会生效的设置之后。

使用它可以在不打开 Home Assistant 的情况下获知这一情况，例如向您的手机发送通知，以便您在合适的时间进行重启。

{% include triggers/ui_header.md %}

要在自动化中使用此触发器：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在**当…时**部分，选择**添加触发器**。
4. 在搜索框中搜索并选择**需要重启**。
5. 选择**保存**。

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `homeassistant.restart_required`。它没有任何选项：

{% example %}
trigger: |
  trigger: homeassistant.restart_required
{% endexample %}

在模板中，`trigger.sources` 保存了触发器触发时请求重启的集成。

## 触发器变量

当触发器响应时，`trigger` 变量包含以下数据：

- `trigger.sources`：请求重启的集成列表，按其域名以字母顺序排列。

有关所有触发器都包含的数据，请参阅[模板中的触发器数据](/home-assistant/docs/automation/trigger-data/#properties-of-all-triggers)。

## 谨记

- 触发器只触发一次，即第一个集成请求重启时。之后其他集成再请求重启不会再次触发，因为重启已经处于待处理状态。
- 重启会一直保持待处理状态，直到 Home Assistant 重启。没有其他操作可以清除它。
- 如果在自动化开启时重启已经处于待处理状态，触发器不会为此触发。要检查是否有待处理的重启，请使用[需要重启](/home-assistant/conditions/homeassistant.restart_required/)条件。
- 如果主机需要重启（reboot），请使用[主机重启请求](/home-assistant/triggers/homeassistant.host_reboot_required/)触发器。重启主机也会重启 Home Assistant。

{% include triggers/try_it.md %}

对于此触发器，没有可以更改的目标实体。要测试它，请安装一个需要重启的更新，或者在构建自动化的其余部分时，临时切换到一个您可以控制的触发器。

{% include triggers/more_examples.md %}

### 自动化：需要重启时通知

当 Home Assistant 需要重启时，发送一条包含请求重启的集成的通知。

- **触发器**：需要重启
- **动作**：发送通知消息
  - **目标**：My Device (`notify.my_device`)

{% details "YAML example for a restart notification" %}

{% example %}
automation: |
  alias: "Notify when a restart is needed"
  triggers:
    - trigger: homeassistant.restart_required
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "Home Assistant needs a restart for: {{ trigger.sources | join(', ') }}"
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
