---
title: "设置绝对位置"
action: motion_blinds.set_absolute_position
domain: motion_blinds
description: "将 Motionblinds 窗帘移动到精确位置。"
---

**Motionblinds：设置绝对位置** 动作可将 Motionblinds 窗帘移动到精确位置，对于支持倾斜功能的窗帘，还可以同时设置倾斜角度。

当你希望自动化将窗帘移动到精确位置时，这很有用，尤其是对于上开下开（Top Down Bottom Up，TDBU）窗帘，其位置是相对于窗户本身设置的。

{% include actions/targets.md domain="cover" %}

{% include actions/ui_header.md %}

要从自动化或脚本中设置绝对位置：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果你正在设置新的自动化，请在 **当** 部分添加触发器。脚本不需要触发器，它们在其他对象调用时运行。
4. 在 **则执行** 部分，选择 **添加动作**。
5. 在搜索框中搜索并选择 **Motionblinds：设置绝对位置**。
6. 选择 Motionblinds 窗帘，然后输入 **绝对位置** 及其他选项。
7. 选择 **保存**。

### UI 中的选项

{% options_ui %}
Absolute position:
  description: 要移动到的位置，范围为 0 到 100。
  required: true
Tilt position:
  description: 要移动到的倾斜位置，范围为 0 到 100。仅适用于支持倾斜功能的窗帘。
  required: false
Width:
  description: 覆盖的宽度，范围为 0 到 100。仅适用于 TDBU Combined 实体。
  required: false
{% endoptions_ui %}

{% include actions/yaml_header.md %}

在 YAML 中，将此动作称为 `motion_blinds.set_absolute_position`。一个基本示例如下所示：

{% example %}
action: |
  action: motion_blinds.set_absolute_position
  target:
    entity_id: cover.blind
  data:
    absolute_position: 70
{% endexample %}

这会将所选窗帘移动到位置 `70`。

### YAML 中的选项

{% options_yaml %}
absolute_position:
  description: >
    要移动到的位置，范围为 0 到 100。
  required: true
  type: integer
tilt_position:
  description: >
    要移动到的倾斜位置，范围为 0 到 100。仅适用于支持倾斜功能的
    窗帘。
  required: false
  type: integer
width:
  description: >
    覆盖的宽度，范围为 0 到 100。仅适用于 TDBU Combined
    实体。
  required: false
  type: integer
{% endoptions_yaml %}

## 须知

- 对于简单窗帘，此动作与 [`cover.set_cover_position`](/home-assistant/actions/cover.set_cover_position/) 动作相同。
- 对于 TDBU 窗帘，绝对位置是相对于窗户的，因此 `0` 是窗户底部，`100` 是顶部。[`cover.set_cover_position`](/home-assistant/actions/cover.set_cover_position/) 动作则使用相对于窗帘允许移动空间的缩放位置。
- 对于支持倾斜功能的窗帘，窗帘会先移动到新位置，然后调整其倾斜角度。依次使用单独的 [`cover.set_cover_position`](/home-assistant/actions/cover.set_cover_position/) 和 [`cover.set_cover_tilt_position`](/home-assistant/actions/cover.set_cover_tilt_position/) 动作会使窗帘在到达预期位置之前停下并倾斜。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：在傍晚将窗帘设置为隐私位置

此自动化每天傍晚将上开下开窗帘移动到隐私位置，遮住窗户下半部分，同时让顶部保持敞开以透光。

- 触发器：太阳落下
- 动作：设置窗帘的绝对位置
  - 目标：卧室窗帘
  - 绝对位置：`40`

{% details "显示示例 YAML" %}

{% example %}
automation: |
  alias: "傍晚隐私位置"
  triggers:
    - trigger: sun.sunset
  actions:
    - action: motion_blinds.set_absolute_position
      target:
        entity_id: cover.bedroom_blind
      data:
        absolute_position: 40
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
