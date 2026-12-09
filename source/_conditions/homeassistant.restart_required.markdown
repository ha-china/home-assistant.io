---
title: "需要重启"
condition: homeassistant.restart_required
domain: homeassistant
description: "测试 Home Assistant 是否需要重启才能应用已安装的更新或已更改的设置。"
related_conditions:
  - homeassistant.host_reboot_required
---

当 Home Assistant 需要重启时，**需要重启**条件通过，例如在安装自定义集成的更新后，或更改了仅在重启后生效的设置。

使用它可让例行任务仅在有待重启时运行，例如在需要时才在夜间重启。若要改为在有待重启时暂缓某项例行任务，可将此条件包装在**非**条件中。

{% include conditions/ui_header.md %}

要在自动化中使用此条件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化，或选择**创建自动化** > **创建新自动化**。
3. 在 **And if** 部分中，选择**添加条件**。
4. 在搜索框中，搜索并选择**需要重启**。
5. 选择**保存**。

{% include conditions/yaml_header.md %}

在 YAML 中，将此条件称为 `homeassistant.restart_required`。它没有选项：

{% example %}
condition: |
  condition: homeassistant.restart_required
{% endexample %}

当有待重启时，此条件通过。

## 须知

- 在 Home Assistant 重启之前，重启将保持待处理状态。没有其他方式可清除此状态。
- 若要在重启变为待处理时立即执行操作，请使用[需要重启](/home-assistant/triggers/homeassistant.restart_required/)触发器。

{% include conditions/try_it.md %}

{% include conditions/more_examples.md %}

### 自动化：需要时在夜间重启

每晚 4:00 重启 Home Assistant，但仅在有待重启时执行。

- **触发器**：时间
  - **时间**：4:00:00 AM
- **条件**：需要重启
- **动作**：重启 Home Assistant

{% details "夜间重启的 YAML 示例" %}

{% example %}
automation: |
  alias: "Restart at night when needed"
  triggers:
    - trigger: time
      at: "04:00:00"
  conditions:
    - condition: homeassistant.restart_required
  actions:
    - action: homeassistant.restart
{% endexample %}

{% enddetails %}

{% include conditions/stuck.md %}

{% include conditions/related.md %}
