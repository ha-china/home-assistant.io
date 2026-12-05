---
title: 重置配件
action: homekit.reset_accessory
domain: homekit
description: "重置某个 HomeKit 配件。"
related_actions:
  - homekit.reload
  - homekit.unpair
---

**HomeKit Bridge: Reset accessory** 动作会重置一个或多个配置可能已发生变化的 HomeKit 配件。该配件的行为就像首次被设置一样，因此之后你需要恢复其名称、分组、房间、场景和自动化设置。

这在将媒体播放器的设备类别更改为 `tv`、关联电池传感器，或 Home Assistant 为现有实体新增了对 HomeKit 新功能的支持时非常有用。

{% include actions/ui_header.md %}

要从自动化或脚本中重置配件：

1. 转到 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开一个现有的自动化或脚本，或选择 **创建** 来开始新建一个。
3. 如果你正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **HomeKit Bridge: Reset accessory**。
6. 选择要重置的 **实体**。
7. 选择 **保存**。

### 界面中的选项

{% options_ui %}
Entity:
  description: 要重置的一个或多个实体。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作引用为 `homekit.reset_accessory`：

{% example %}
action: |
  action: homekit.reset_accessory
  data:
    entity_id: media_player.living_room_tv
{% endexample %}

这会重置给定实体的 HomeKit 配件。

### YAML 中的选项

{% options_yaml %}
entity_id:
  description: >
    要重置的配件的一个实体 ID，或实体 ID 列表。
  required: true
  type: string
{% endoptions_yaml %}

## 须知

- 重置后，配件的行为就像首次被设置一样。你需要恢复其名称、分组、房间、场景和自动化设置。
- 在较旧版本的 Home Assistant 中，你可以通过筛选器从 HomeKit 中移除实体，然后再将其添加回来，从而重置配件。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
