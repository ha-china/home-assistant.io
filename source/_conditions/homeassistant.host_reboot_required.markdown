---
title: "主机需要重启"
condition: homeassistant.host_reboot_required
domain: homeassistant
description: "测试主机是否需要重启才能应用已安装的更新或已更改的设置。"
related_conditions:
  - homeassistant.restart_required
---

**主机需要重启**条件在 Home Assistant 所运行的系统需要重启时通过，例如在 Home Assistant OS 更新之后。此条件仅在 Home Assistant OS 上可用。

使用它可以在有待重启时运行某个例行操作，例如在适合你的时刻发送提醒。若要在有待重启时暂缓某个例行操作，请将此条件包裹在 **Not** 条件中。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化，或选择 **创建自动化** > **创建新自动化**。
3. 在 **And if** 部分，选择 **添加条件**。
4. 在搜索框中搜索并选择 **主机需要重启**。
5. 选择 **保存**。

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `homeassistant.host_reboot_required`。它没有任何选项：

{% example %}
condition: |
  condition: homeassistant.host_reboot_required
{% endexample %}

在有待重启时，此条件会通过。

## 须知

- 此条件仅在 Home Assistant OS 上通过。在其他安装类型上，Home Assistant 不管理主机，因此主机从不需要重启。
- 重启将一直处于待处理状态，直到主机重启为止，即使你在此期间重启了 Home Assistant。
- 若要在重启变为待处理的那一刻采取行动，请使用[主机需要重启](/home-assistant/triggers/homeassistant.host_reboot_required/)触发器。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：每周重启提醒

每周日早上发送一条提醒，但仅在主机需要重启时发送。

- **触发器**：时间
  - **时间**：上午 10:00:00
  - **星期**：星期日
- **条件**：主机需要重启
- **动作**：发送通知消息
  - **目标**：我的设备（`notify.my_device`）

{% details "每周重启提醒的 YAML 示例" %}

{% example %}
automation: |
  alias: "Weekly reboot reminder"
  triggers:
    - trigger: time
      at: "10:00:00"
      weekday: sun
  conditions:
    - condition: homeassistant.host_reboot_required
  actions:
    - action: notify.send_message
      target:
        entity_id: notify.my_device
      data:
        message: "The Home Assistant host still needs a reboot."
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
