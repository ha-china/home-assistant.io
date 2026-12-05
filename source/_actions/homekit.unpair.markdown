---
title: 取消配对配件或桥接器
action: homekit.unpair
domain: homekit
description: "强制移除配件的所有配对，以便重新配对。"
related_actions:
  - homekit.reload
  - homekit.reset_accessory
---

**HomeKit Bridge: 取消配对配件或桥接器** 动作会强制移除配件的所有配对，以便你能够重新配对。当配件不再响应，且你希望避免删除并重新添加集成条目时，请使用此动作。

有时，由于配对失败，已配对设备的公钥会丢失，这可能导致一个或多个设备将该配件显示为不可用。取消配对并重新配对可确保集成拥有每个已配对客户端的公钥。

{% include actions/ui_header.md %}

要从自动化或脚本中取消配对配件：

1. 转到 {% my automations title="**Settings** > **Automations & scenes**" %}。
2. 打开现有自动化或脚本，或选择 **创建** 以开始一个新的。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 在搜索框中，搜索并选择 **HomeKit Bridge: 取消配对配件或桥接器**。
6. 选择要取消配对的 **设备**。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Device:
  description: 要取消配对的设备。
  required: true
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `homekit.unpair`：

{% example %}
action: |
  action: homekit.unpair
  data:
    device_id: a1b2c3d4e5f6a1b2c3d4e5f6a1b2c3d4
{% endexample %}

这会移除所选设备的所有配对，以便你能够重新配对。

### YAML 中的选项

{% options_yaml %}
device_id:
  description: >
    要取消配对的配件或桥接器的设备 ID。
  required: true
  type: string
{% endoptions_yaml %}

## 注意事项

- 取消配对后，配件的行为就像首次设置一样。你需要恢复其名称、分组、房间、场景和自动化设置。
- 当你从 UI 设置 HomeKit 时，此动作可避免有时耗时的删除并重新创建集成条目的过程。

{% include actions/try_it.md %}

{% include actions/stuck.md %}

{% include actions/related.md %}
