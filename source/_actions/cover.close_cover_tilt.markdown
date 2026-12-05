---
title: "关闭卷帘倾斜"
action: cover.close_cover_tilt
domain: cover
description: "将卷帘倾斜关闭。"
related_actions:
  - cover.open_cover_tilt
  - cover.stop_cover_tilt
  - cover.toggle_cover_tilt
  - cover.set_cover_tilt_position
---

使用此动作将卷帘（cover）倾斜关闭，例如调整百叶窗帘叶片的角度以遮挡光线。

{% include actions/ui_header.md %}

要在自动化或脚本中关闭卷帘倾斜：

1. 前往 {% my automations title="**设置** > **自动化与场景**" %}。
2. 打开现有的自动化或脚本，或选择 **创建自动化** > **创建新自动化**。
3. 如果您正在设置新的自动化，请在 **当** 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。
4. 在 **然后执行** 部分，选择 **添加动作**。
5. 选择您想要控制的对象。在 **按目标** 下（参见[目标](#targets)），选择您想要倾斜关闭的卷帘。
6. 在该目标显示的动作中，选择 **关闭卷帘倾斜**。
7. 选择 **保存**。

### 用户界面中的选项

除了目标之外，此动作没有其他附加选项。

{% include actions/yaml_header.md %}

在 YAML 中，此动作写作 `cover.close_cover_tilt`。一个基本示例如下：

{% example %}
action: |
  action: cover.close_cover_tilt
  target:
    entity_id: cover.living_room_blind
{% endexample %}

这会将 `cover.living_room_blind` 倾斜关闭。

### YAML 中的选项

除了目标之外，此动作没有其他附加 YAML 选项。

{% include actions/targets.md %}

## 小贴士

- 此动作仅适用于支持倾斜功能的卷帘实体（entity）。

{% include actions/try_it.md %}

{% include actions/more_examples.md %}

### 自动化：日落时将窗帘倾斜关闭

在日落时将卷帘倾斜关闭，例如用于遮挡傍晚的低角度阳光。

- **触发器**：日落
- **动作**：关闭卷帘倾斜
  - **目标**：客厅窗帘

{% details "显示示例 YAML" %}

{% example %}
automation: |
  - alias: "Tilt the living room blind closed at sunset"
    triggers:
      - trigger: sun.sunset
    actions:
      - action: cover.close_cover_tilt
        target:
          entity_id: cover.living_room_blind
{% endexample %}

{% enddetails %}

{% include actions/stuck.md %}

{% include actions/related.md %}
