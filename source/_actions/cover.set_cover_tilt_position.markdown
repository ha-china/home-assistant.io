---
title: "设置卷帘倾斜位置"
action: cover.set_cover_tilt_position
domain: cover
description: "将卷帘倾斜到特定位置。"
related_actions:
  - cover.open_cover_tilt
  - cover.close_cover_tilt
  - cover.stop_cover_tilt
  - cover.toggle_cover_tilt
---

使用此动作将卷帘（cover）倾斜到特定位置，例如将百叶窗的叶片调整到一半的角度。

{% include actions/ui_header.md %}

要在自动化或脚本中设置卷帘倾斜位置：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要倾斜的卷帘。
6. 在该目标显示的动作中，选择 **设置卷帘倾斜位置**。
7. 设置您想要应用的 **倾斜位置**。
8. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Tilt position:
  description: 目标倾斜位置，以百分比表示，范围为 0 到 100。在大多数卷帘上，叶片在 0 时关闭，在 100 时打开。
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，此动作引用为 `cover.set_cover_tilt_position`。一个基本示例如下：

{% example %}
action: |
  action: cover.set_cover_tilt_position
  target:
    entity_id: cover.living_room_blind
  data:
    tilt_position: 50
{% endexample %}

这会将 `cover.living_room_blind` 倾斜到一半的位置。

### YAML 中的选项

{% options_yaml %}
tilt_position:
  description: 目标倾斜位置，以百分比表示，范围为 0 到 100。在大多数卷帘上，叶片在 0 时关闭，在 100 时打开。
  required: true
  type: integer
{% endoptions_yaml %}

{% include actions/targets.md %}

## 了解更多

- 此动作仅适用于支持设置倾斜位置的卷帘实体（entity）。
- 在某些卷帘上，叶片在中间位置（例如 50）时打开，而在 0 和 100 时都关闭。详情请参阅[倾斜位置](/home-assistant/integrations/cover/#tilt-positions)。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：早晨将百叶窗倾斜到一半

在设定的时间将卷帘倾斜到特定位置。

- **触发器**：时间：07:15
- **动作**：设置卷帘倾斜位置
  - **目标**：客厅百叶窗
  - **倾斜位置**：50

{% details "Show example YAML" %}

{% example %}
automation: |
  - alias: "Set the living room blind tilt to halfway in the morning"
    triggers:
      - trigger: time
        at: "07:15:00"
    actions:
      - action: cover.set_cover_tilt_position
        target:
          entity_id: cover.living_room_blind
        data:
          tilt_position: 50
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
