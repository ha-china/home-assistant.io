---
title: "下拉选择已更改"
trigger: select.selection_changed
domain: select
description: "当一个或多个下拉菜单的所选选项发生更改时触发。"
---

当下拉菜单（dropdown）{% term entity %} 的所选选项发生更改时，**下拉选择已更改**触发器就会触发。当有人切换模式、场景、预设或任何其他您设置为下拉菜单的选项时，可以使用它来做出响应。此触发器既适用于集成提供的 **Select** 实体，也适用于您自己创建的 **下拉辅助元素**（"input_select"）。

此触发器在所选选项从一个有效选项更改为另一个有效选项时触发。若要仅在下拉菜单被设置为特定选项时运行，请将其与 [下拉选项被选中](/home-assistant/conditions/select.is_option_selected/) 条件结合使用。

{% include triggers/ui_header.md %}

要在自动化中使用 **下拉选择已更改**：

1. 前往 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化，或选择 **Create automation** > **Create new automation**。
3. 在 **When** 部分，选择 **Add trigger**。
4. 选择您要监控的对象。在 **By target** 下（参见 [Targets](#targets)），选择您要关注的下拉菜单实体。您也可以选择区域、设备或标签。
5. 从该目标显示的触发器中，选择 **Dropdown selection changed**。
6. 选择 **Save**。

{% include triggers/yaml_header.md %}

在 YAML 中，此触发器写作 `select.selection_changed`。一个基本示例如下：

{% example %}
trigger: |
  trigger: select.selection_changed
  target:
    entity_id: select.washing_machine_program
{% endexample %}

每当洗衣机程序下拉菜单的所选选项发生更改时，此触发器都会触发。

{% include triggers/targets.md entity_type="dropdown entity or dropdown helper" example="select.washing_machine_program" %}

## 良好实践

- 至少拥有一个要监控的下拉菜单实体，可以是集成提供的 select 实体，也可以是下拉辅助元素（`input_select`）。
- 此触发器不会根据所选的选项进行过滤。若要仅在特定选项上运行，请添加 [下拉选项被选中](/home-assistant/conditions/select.is_option_selected/) 条件，或使用带有 `to` 选项的 [状态更改触发器](/home-assistant/docs/automation/trigger/#state-trigger)。
- 此触发器仅在两个有效选项之间切换时触发。当下拉菜单变为 `unknown` 或 `unavailable` 时，或从 `unknown` 或 `unavailable` 变为有效选项时，它不会触发。若要对这些情况做出响应，请使用 [状态更改触发器](/home-assistant/docs/automation/trigger/#state-trigger)。

{% include triggers/try_it.md %}

{% include triggers/more_examples.md %}

### 自动化：播报回音壁的音效模式

一些媒体播放器将其音效模式公开为 select 实体，例如 `select.living_room_soundbar_sound_mode`，其选项包括 **Music**、**Movie** 和 **Night**。当音效模式发生更改时，在客厅扬声器上播报新模式，让每个人都知道回音壁的设置。

- **Trigger**: Dropdown selection changed
  - **Target**: Living room soundbar sound mode
- **Action**: Speak
  - **Target**: Living room speaker

{% details "YAML example for announcing the sound mode" %}

{% example %}
automation: |
  alias: "Announce soundbar sound mode"
  triggers:
    - trigger: select.selection_changed
      target:
        entity_id: select.living_room_soundbar_sound_mode
  actions:
    - action: tts.speak
      target:
        entity_id: tts.home_assistant_cloud
      data:
        media_player_entity_id: media_player.living_room
        message: >-
          Soundbar sound mode set to
          {{ states('select.living_room_soundbar_sound_mode') }}.
{% endexample %}

{% enddetails %}

{% include triggers/stuck.md %}

{% include triggers/related.md %}
